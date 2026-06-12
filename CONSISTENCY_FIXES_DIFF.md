# Cross-Artifact Consistency Fixes — June 12, 2026

Round 2 of edits (after the LP supply-side section documented in `LP_SECTION_DIFF.md`).
Scope: `settley_core_paper.tex` + the three deck variants in `settley_pitch_deck_html/`.
All PDFs regenerated (paper via tectonic, decks via Playwright export scripts).

---

## 1. Paper — Stellar commitment strengthened (Section 5 intro)

**Before:**
> The production PoC commits to a single chain selected for stablecoin depth, compliance tooling, and ecosystem support, with Stellar/Soroban the current leading candidate.

**After:**
> The production PoC targets Stellar, with the conditional-liquidity vault, settlement, and recovery layer implemented as Soroban contracts; Stellar is selected for its stablecoin depth, anchor network for fiat on/off-ramps, native asset-level compliance controls, and low-cost settlement suited to remittance-scale transactions.

## 2. Paper — Soroban note added to Appendix A intro

**Before:**
> Interfaces are Solidity-style pseudocode; the design is chain-agnostic and admits equivalent implementations on other smart-contract runtimes.

**After:**
> Interfaces are presented as Solidity-style pseudocode for readability against the cited ERC standards; the design is chain-agnostic and admits equivalent implementations on other smart-contract runtimes. The production target is Stellar's Soroban runtime, where each interface maps to a Rust-based Soroban contract with equivalent semantics: credential checks, transfer gating, vault accounting, and NAV publication are expressible as Soroban contract invocations and persistent storage entries.

## 3. Paper — new subsection: Forward-Looking Extension: Ownership-Backed Credit

Added at the end of Section "Liquidity Vault Economics" (`\label{sec:credit}`), before the
Investor Cash-Flow Model section. Full text:

> The same primitive that supports a conditional sale can, in principle, support a conditional loan. Once a property has a funded vault, a verified NAV history, and observed exit behavior, the vault's committed capital could be drawn as secured credit against eligible token positions rather than only as a discounted purchase: an advance bounded by NAV_i × LTV_i, where the risk-adjusted loan-to-value ratio reflects collateral quality, NAV staleness, legal enforceability of the pledge, and the default path. The lender's recourse on default is the same machinery described above — sell-to-vault at the prevailing discount, compliant secondary transfer, or wind-down — applied to the pledged tokens.
>
> This credit layer is **intentionally unspecified in this paper**. It is sequenced after the sell-to-vault primitive is live and validated, because every input a responsible underwriter requires — realized exit discounts, utilization behavior, recovery timelines, and enforceability opinions — is produced by operating the vault layer first. Loan mechanics, pledge enforceability across the governing-entity and SPV structure, interest-rate formation, and liquidation rules are deferred to a future specification and form no part of the PoC scope or its go/no-go gates.

Rationale: the deck pitches "borrow against it" on four slides and the closing line rests on it;
the paper previously contained zero lending mechanics. This grounds the deck's forward claim
without overcommitting the spec.

## 4. Decks — "DeFi vaults can commit" reconciled with credential gating

`index_full.html`, slide 6 bottom claim.

**Before:**
> The LP base is onchain capital seeking sustainable, rent-backed yield: DeFi vaults and treasuries can commit to a property reserve or hold Settley tokens directly for real-world income.

**After:**
> The LP base is onchain capital seeking sustainable, rent-backed yield — committed through permissioned, KYC-gated vaults, the pattern Apollo's ACRED already uses on Morpho. Credit funds and treasuries commit to a property reserve or hold Settley tokens directly for real-world income.

## 5. Decks — "Live on Base" vs testnet made precise

Founder confirmed the prototype is on **Base mainnet** — test properties are purchasable today.
The original deck body copy ("on testnet today") was stale and undersold the traction.
Applied to all three variants (`index.html`, `index_full.html`, `index_investor.html`):

- Cover lead: "Live on Base." → "Live on Base mainnet."
- Traction slide h2: "Live on Base today." → "Live on Base mainnet today."
- Traction card badges: "Live on Base" → "Base mainnet" (both cards).
- Traction body: "Users buy fractional homes ... on testnet today" → "Users buy fractional test properties ... on Base mainnet today."
- Investor variant, building card: "Chain-agnostic; live on Base." → "Chain-agnostic; prototype live on Base mainnet."
- Paper, Section 5 intro: "deployed on Base (an EVM chain)" → "deployed on Base mainnet (an EVM chain), where fractional interests in test properties can be purchased today."

## 6. Decks — spelling convention

`index_full.html`: "On-chain deed" → "Onchain deed" (other variants already used "onchain").
The paper keeps hyphenated "on-chain" throughout, consistent with its academic register.

---

## Files touched

- `settley_core_paper.tex` (+ recompiled `settley_core_paper.pdf`)
- `settley_pitch_deck_html/index.html` (+ `settley_pitch_deck.pdf`)
- `settley_pitch_deck_html/index_full.html` (+ `settley_pitch_deck_full.pdf`)
- `settley_pitch_deck_html/index_investor.html` (+ `settley_pitch_deck_investor.pdf`)

Availability fees (inconsistency #1 in the review) were already added to the paper in the
LP supply-side round — see `LP_SECTION_DIFF.md`.
