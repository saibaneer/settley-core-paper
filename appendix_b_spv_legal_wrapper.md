# Appendix B: SPV Legal Wrapper & Compliance Architecture

## B.1 Jurisdiction-Specific Legal Structure

To bridge the gap between immutable on-chain tokenization and mutable, jurisdiction-bound property law, Settley employs a dual-layer legal wrapper. The structure is optimized for the initial Kenyan Proof of Concept (PoC) while providing a scalable blueprint for institutional expansion via offshore common-law jurisdictions.

### B.1.1 Kenya PoC Structure (Primary)
- **Entity Type**: Kenyan Private Limited Company (Ltd), registered under the Companies Act, 2015, acting as the ring-fenced Special Purpose Vehicle (SPV).
- **Asset Holding**: The SPV holds the legal title to the specific real estate asset, registered at the Ardhi Sasa (Ministry of Lands) registry.
- **Trustee/Nominee Mechanics**: Kenyan company law does not natively recognize decentralized, pseudonymous token holders as direct shareholders. To resolve this, Settley utilizes a licensed, independent local custodian or trust company as the **Nominee Shareholder**. The nominee holds 100% of the legal shares of the SPV, bound by a legally enforceable **Declaration of Trust** that stipulates the shares are held solely for the benefit of the verified, on-chain token holders, pro-rata to their token balance.

### B.1.2 Cayman/Delaware SPV Structure (Institutional Scaling)
For future tranches targeting US/UK institutional capital or requiring tax-neutral cross-border flows, the wrapper transitions to:
- **Entity Type**: Cayman Islands Segregated Portfolio Company (SPC) or Delaware Limited Liability Company (LLC).
- **Mechanics**: The SPC/LLC acts as the direct holding vehicle. A formal **Tokenholder Agreement** is executed, explicitly defining the on-chain token (a credential-gated security token whose transfers are governed by compliance Soulbound Tokens) as the definitive evidence of beneficial ownership and membership interest in the SPV. This structure provides familiar common-law protections, easier enforceability of smart contract logic in court, and streamlined capital repatriation.

---

## B.2 Beneficial Ownership Registry & Insolvency Remoteness

### B.2.1 The On-Chain Registry as Legal Truth
The smart contract ledger serves as the dynamic, real-time Register of Members. The legal wrapper explicitly incorporates the blockchain state by reference:
> *"The Beneficial Owner of the SPV shares at any given time shall be the natural person or legal entity holding the corresponding Tokens, as recorded on the [Specific Blockchain] at the latest block height, subject to the compliance allowlist."*

This creates a legally binding sync between the cryptographic state and the corporate register, updated automatically via oracle or compliance-admin triggers.

### B.2.2 Insolvency Remoteness (Bankruptcy Remote Design)
To protect investor assets from the operational risks of the Settley protocol or the property manager, each SPV is engineered to be strictly **bankruptcy-remote**:
1. **Restricted Purpose**: The SPV’s constitutional documents (Articles of Association / Operating Agreement) legally restrict its activities *solely* to acquiring, holding, and managing the designated real estate asset and distributing yields. It is legally prohibited from incurring external debt or engaging in unrelated business.
2. **Non-Petition Clauses**: All counterparties (including the protocol operator, property managers, and fiat ramp providers) sign agreements containing strict non-petition clauses, legally barring them from initiating winding-up or bankruptcy proceedings against the SPV.
3. **Independent Director Requirement**: Each SPV must appoint at least one independent director (unaffiliated with Settley) whose sole fiduciary duty is to ensure the SPV maintains its bankruptcy-remote status and does not commingle assets.

---

## B.3 Forced Buyback Mechanics for Non-Compliant Holders

To maintain critical securities offering exemptions and adhere to global sanctions regimes, the SPV must retain the absolute right to sever ties with non-compliant token holders. 

### B.3.1 Smart Contract Enforcement
The token contract implements a restricted `forceTransfer` (or `burnAndMintToEscrow`) function. This function is guarded by a multi-signature wallet (e.g., 3-of-5) controlled by the **Compliance Admin** role, requiring consensus among independent legal counsel, the trustee, and Settley executives to execute.

### B.3.2 Legal Backing and Execution
The investor Subscription Agreement and Terms of Service explicitly grant the SPV this right under the following conditions:
- Failure to complete or maintain KYC/AML verification.
- Appearance on any OFAC, UN, EU, or local sanctions list.
- Attempted transfer to a non-allowlisted (unverified) wallet.

**Execution Mechanic**: Upon a compliance breach, the Compliance Admin triggers the smart contract function. The non-compliant holder’s tokens are forcibly burned or transferred to a designated escrow contract. The holder is entitled to the fiat-equivalent value of their tokens at the last verified NAV, *minus* a predefined administrative penalty (e.g., 2–5%) to cover legal and unwinding costs. The fiat equivalent is held in a segregated escrow account until the holder rectifies the compliance breach or provides a valid, verified wallet address for settlement.

---

## B.4 Expanded Compliance Architecture

Settley’s compliance model is defense-in-depth, operating across five distinct layers to ensure regulatory adherence without sacrificing the efficiency of decentralized infrastructure.

### Layer 1: Fiat Chokepoint KYC/AML (Primary Moat)
Strict Customer Due Diligence (CDD) and Enhanced Due Diligence (EDD) are mandated at the licensed fiat on/off-ramp provider level *before* any capital enters the protocol. The protocol relies on the ramp provider’s regulatory license to verify source of funds, identity, and jurisdiction. No fiat enters the SPV without a corresponding, cryptographically signed attestation of successful KYC from the licensed partner.

### Layer 2: On-Chain Sanctions Screening & Wallet Analytics
- **Credential-Gating Architecture (Soulbound Tokens)**: Rather than a static allowlist, Settley uses a novel credential approach. Each verified wallet holds a non-transferable **Soulbound Token (SBT)** issued by a trusted Identity Provider after successful KYC/accreditation. The SBT encodes the holder's compliance state (KYC status, accreditation tier, jurisdiction, sanctions clearance) as verifiable on-chain attestations. The security-token contract gates every transfer, mint, and redemption by reading the counterparties' SBT credentials and reverting if a valid, unrevoked credential is absent. Credentials can be revoked (e.g., on a sanctions hit) without touching the token contract, instantly disabling the holder's ability to transact.
- **Continuous Monitoring**: Integration with enterprise wallet analytics providers (e.g., Chainalysis, Elliptic, or TRM Labs) via oracle. If a holder’s wallet is flagged for direct or indirect exposure to sanctioned entities, mixer protocols (e.g., Tornado Cash), or illicit finance, the smart contract automatically freezes the tokens, preventing any transfer until a manual compliance review is completed.

### Layer 3: Securities Offering Exemptions
The token is explicitly structured and marketed as a security. To avoid the prohibitive cost of a full public prospectus, offerings are structured under specific private placement exemptions:
- **Kenya**: Capital Markets Authority (CMA) Private Placement exemptions, targeting a capped number of sophisticated or high-net-worth investors.
- **US/UK**: Regulation D (Rule 506(c)) for accredited investors, or equivalent FCA financial promotion exemptions. The smart contract’s identity claims verify accredited investor status before minting.

### Layer 4: Custody Requirements
- **Legal Title Custody**: The physical property title is never held by the Settley development team. It is held by the independent, regulated corporate trustee/nominee, ensuring a strict separation of duties.
- **Protocol Key Custody**: Critical smart contract administrative functions (NAV oracle updates, compliance freezing, vault parameter adjustments) are managed by a multi-sig wallet. Keys are distributed geographically and organizationally (e.g., 1 key to Settley CEO, 1 to Independent Director, 1 to Legal Counsel, 1 to Trustee, 1 to Lead Developer), preventing unilateral rogue actions.

### Layer 5: Cross-Border Solicitation Limits
- **Geofencing**: The frontend decentralized application (dApp) implements strict IP geofencing and jurisdictional gating. Users accessing the interface from restricted jurisdictions (e.g., the United States, unless explicitly verified as accredited under Reg D) are blocked from interacting with the protocol.
- **Marketing Restrictions**: The protocol and its affiliates strictly adhere to local securities laws regarding financial promotions. No active "solicitation" or marketing of the tokens occurs in jurisdictions where the token has not been registered or exempted. All marketing materials carry explicit, prominent risk disclosures regarding the illiquid nature of the underlying asset and the 12–24 month physical liquidation timeline in worst-case scenarios.

---
*End of Appendix B*
