# Appendix A: Smart Contract Architecture & State Machines

This appendix specifies the on-chain components referenced in the core paper: access-control roles, the credential-gated token interface, the liquidity-vault interface, the NAV oracle interface, the 9-state SPV lifecycle, and the protocol invariants. Interfaces are given in Solidity-style pseudocode; the design is chain-agnostic and admits an equivalent Rust/Anchor implementation.

## A.1 Access-Control Roles

| Role | Holder | Powers |
|---|---|---|
| `DEFAULT_ADMIN` | Distributed multi-sig (3-of-5) | Role assignment, contract upgrade authorization (timelocked). |
| `NAV_ORACLE` | Settley + licensed appraiser multi-sig | Push quarterly NAV; submit emergency impairment. |
| `COMPLIANCE_ADMIN` | Legal counsel + trustee + Settley (3-of-5) | Issue/revoke compliance SBTs; trigger `forceTransfer`. |
| `VAULT_MANAGER` | Vault governance | Set discount/utilization parameters within bounds; pause redemptions. |
| `LIFECYCLE` | Automated keeper | Trigger distributions on schedule. |

No single key holds unilateral control over funds, NAV, or compliance.

## A.2 Compliance Credential (Soulbound Token) Interface

Compliance is enforced by **non-transferable SBTs** rather than a contract-local allowlist (ERC-3643 style). Each verified wallet holds a credential SBT; the security token reads it at transfer time.

```solidity
interface IComplianceSBT {
    struct Credential {
        uint8   kycTier;        // 0 = none, 1 = basic, 2 = enhanced
        bool    accredited;     // accredited/sophisticated investor flag
        bytes2  jurisdiction;   // ISO-3166 country code
        uint64  expiry;         // credential expiry timestamp
        bool    sanctioned;     // set true on sanctions hit -> blocks all transfers
    }
    function credentialOf(address holder) external view returns (Credential memory);
    function isValid(address holder) external view returns (bool); // !expired && !sanctioned && kycTier>=1
    function issue(address to, Credential calldata c) external;     // COMPLIANCE_ADMIN
    function revoke(address holder) external;                       // COMPLIANCE_ADMIN
}
```

The credential is soulbound (ERC-5192 minimal non-transferable semantics). Revocation disables a holder's ability to transact **without touching the token contract**.

## A.3 Security Token Interface (credential-gated)

```solidity
interface ISettleyToken /* is IERC20 */ {
    function navOracle() external view returns (address);
    function compliance() external view returns (IComplianceSBT);

    // Gated transfer: reverts unless BOTH parties hold valid credentials.
    function transfer(address to, uint256 amount) external returns (bool);

    // Compliance-driven involuntary transfer (see Appendix B forced-buyback).
    function forceTransfer(address from, address to, uint256 amount) external; // COMPLIANCE_ADMIN
}

// Transfer pre-check (invariant I-1):
//   require(compliance.isValid(msg.sender) && compliance.isValid(to));
```

## A.4 NAV Oracle Interface

```solidity
interface INavOracle {
    function nav() external view returns (uint256);          // current NAV per token
    function lastUpdate() external view returns (uint64);    // timestamp
    function isStale() external view returns (bool);         // now - lastUpdate > 90 days

    function pushNav(uint256 newNav) external;               // NAV_ORACLE; bounded ±5%/quarter
    function emergencyImpairment(uint256 newNav, bytes calldata proof) external; // bypasses ±5%, requires governance + disclosure
    // If now - lastUpdate > 95 days, fallbackHaircut() auto-applies -15% on read.
}
```

## A.5 Liquidity Vault Interface

```solidity
interface ILiquidityVault {
    function reserve() external view returns (uint256);          // stablecoin balance
    function tokenizedNav() external view returns (uint256);
    function utilization() external view returns (uint256);      // rolling 30d payouts / reserve (bps)
    function state() external view returns (VaultState);

    function quoteExit(address holder, uint256 amount) external view returns (uint256 payout, uint256 discountBps);
    function exit(uint256 amount) external returns (uint256 payout);   // reverts if state == Paused/WindDown
    function depositLP(uint256 amount, Tranche t) external;           // Senior | Junior
    function withdrawLP(uint256 amount, Tranche t) external;          // subject to lock & priority
}

enum VaultState { Normal, Stressed, CircuitBreaker, Paused, WindDown }
enum Tranche    { Senior, Junior }
```

Discount: `discountBps = d_base + d_util(utilization) + d_stale(navOracle.isStale())`, with the 12-month holding-period waiver reducing `d_base` toward 0.

## A.6 The 9-State SPV Lifecycle

```
        ┌──────────────┐
        │ 1. FORMATION │  SPV incorporated, title verified, wrapper hash on-chain
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 2. TOKENISED │  tokens minted, credentials issued, vault seeded
        └──────┬───────┘
               ▼
        ┌──────────────┐   quarterly    ┌──────────────────┐
        │ 3. OPERATING │◄──────────────►│ 4. NAV_UPDATE    │
        │ (distrib.)   │                │ (±5% bounded)    │
        └──┬────────┬──┘                └────────┬─────────┘
           │        │                            │ >95d no submit
           │        ▼                            ▼
           │  ┌──────────────┐           ┌──────────────────┐
           │  │ 5. EXIT      │           │ 6. APPRAISER_    │
           │  │ (vault buy)  │           │    FALLBACK (-15%)│
           │  └──────┬───────┘           └──────────────────┘
           │         │ utilization >60%
           │         ▼
           │  ┌──────────────┐
           │  │ 7. CIRCUIT_  │  72h pause; P2P continues; LP replenish window
           │  │    BREAKER   │
           │  └──────┬───────┘
           │         │ reserve exhausted, no replenish
           │         ▼
           │  ┌──────────────┐
           └─►│ 8. WIND_DOWN │  secondary trading paused, legal wind-down clause
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │ 9. FINAL_    │  property sold (12–24mo), pro-rata distribution
              │  DISTRIBUTION│  net of creditor priority & costs
              └──────────────┘

Emergency impairment (state 4 → governance workflow) can be entered from
OPERATING at any time on a material event (title dispute, casualty, default).
```

## A.7 Protocol Invariants

- **I-1 (Compliance):** No token balance may move to or from a wallet lacking a valid, unrevoked credential (except `forceTransfer` by `COMPLIANCE_ADMIN`).
- **I-2 (Solvency):** `vault.reserve() ≥ 0` at all times; `exit()` reverts rather than paying from a negative balance.
- **I-3 (Reserve floor signalling):** When `reserve < 15% × tokenizedNav`, the vault must be in `Stressed` or stricter; it cannot report `Normal`.
- **I-4 (NAV bound):** `pushNav` reverts if `|newNav − nav| > 5%` unless routed through `emergencyImpairment` with governance approval.
- **I-5 (Loss priority):** Vault losses reduce the Junior tranche to zero before any reduction of the Senior tranche.
- **I-6 (Conservation):** Sum of token holder balances equals total minted supply minus burned; distributions never exceed received net rent.
- **I-7 (No unilateral control):** Every privileged mutation (NAV, compliance, parameters, upgrade) requires multi-sig per Appendix A.1.

## A.8 Auditability & Events

Every privileged action emits an event (`NavPushed`, `ImpairmentDeclared`, `CredentialIssued`, `CredentialRevoked`, `ForcedTransfer`, `StateChanged`, `Distribution`) to provide an immutable audit trail for the regulator (CMA), trustee, and investors.

*End of Appendix A*
