# Settley - Stellar x CV Labs Accelerator Application Draft

## Submission Information

### Project
Settley

### Company Name
Settley LLC

### Have you formed a legal entity? If yes, in which country is it incorporated?
Yes. Settley LLC is incorporated in the United States.

### Which regions are you currently operating in or actively targeting?
Settley is targeting EMEA corridors, beginning with African real estate and diaspora capital flows. The initial market focus is Kenya and the broader Africa diaspora, with founder and team presence across the United Kingdom, Nigeria, and related cross-border finance networks. The product is designed to expand into other EMEA real-world asset markets where legal wrappers, compliance, asset servicing, and stablecoin settlement can support regulated tokenized ownership.

## Team Description

Settley is led by Temisan Gerrard, founder and majority shareholder. Temisan works as a Business Analyst at ZILO, where he helps build institutional-grade tokenization infrastructure for asset managers, transfer agents, and fund administrators. This gives him direct exposure to the operational, compliance, investor-recordkeeping, settlement, and liquidity challenges that tokenized assets must solve before they can move beyond prototypes.

Settley is therefore being built from practical experience in digital asset infrastructure, not only from theory. The team has already built property-marketplace, admin, owner-intake, deed, dashboard, and portfolio product surfaces across the public MonopolyDAO/Settley GitHub organization. These repos are not Stellar-native yet; the purpose of this application is to fund the dedicated Stellar/Soroban implementation and hire the additional engineering capacity needed to ship it within four months.

Team LinkedIn profiles:

- Temisan Gerrard: https://www.linkedin.com/in/temisangerrard/
- Gbenga T. Ajiboye: https://www.linkedin.com/in/gbenga-t-ajiboye/
- Efosa John: https://www.linkedin.com/in/efosa-john/
- Naro Omo-Osagie: https://www.linkedin.com/in/naro-omo-osagie-b2a967131/

### How many people are on your team? What expertise do you have? Have you built other companies? Include LinkedIn and GitHub if relevant.
Settley currently has a four-person founding/contributor team with product, tokenization, software engineering, frontend, and real-world asset operations coverage.

Temisan leads product, tokenization strategy, regulatory/compliance architecture, business analysis, and fundraising. His current role at ZILO gives him hands-on exposure to institutional asset tokenization, transfer-agency workflows, and the operational requirements of regulated financial infrastructure.

Gbenga leads technical implementation and has shipped new Settley product surfaces across the GitHub organization, including frontend, admin, and owner-facing applications.

Efosa and Naro support product, operations, market development, and execution across the property ownership and RWA workflow.

Public GitHub organization: https://github.com/monopoly-dao

Relevant public repos include:

- `monopoly-dapp`: property marketplace/frontend, updated May 2026.
- `settley-admin`: admin, property, user, deed, campaign/payment, and internal workflow surfaces, updated April 2026.
- `settley-owner`: owner/agent intake portal with application, offer-preview, status, and property submission workflows, updated March 2026.

### Where are most founders located?
The founding team is primarily based across the United Kingdom and Nigeria, with the initial market thesis focused on African and EMEA cross-border real-world asset ownership.

### When and how did the founders meet? Have you worked together in the past?
The founders and contributors came together through Settley and the earlier MonopolyDAO property-ownership work. The team has already collaborated on product strategy, frontend implementation, owner/admin workflows, and public product surfaces. The current application is the next phase: moving from existing property ownership interfaces and protocol research into a Stellar-native settlement and liquidity layer.

### What is the equity breakdown between each founder? If equity is not equally divided, clarify why.
Temisan Gerrard holds 70% as the original founder, funder, and product lead. The remaining founding contributors hold 10% each. The split reflects that Settley has been bootstrapped by Temisan to date, while the other team members contribute technical, operational, and market-development execution.

## Project Type
Real-world assets, tokenization, DeFi, stablecoin settlement, smart contracts, and ownership-backed liquidity infrastructure.

## Products & Services

### Describe what problem you are solving and how.
Tokenization can represent ownership, but it does not automatically create liquidity, collateral value, compliant settlement, or a credible recovery path.

Most real-world asset platforms focus on issuance: wrap an asset in an SPV, issue a token, and imply that transferability equals liquidity. In practice, most tokenized real-world assets remain illiquid because buyers are thin, valuations are episodic, transfers are compliance-gated, and recovery still depends on legal documents and asset-level enforcement.

Settley solves this by building conditional liquidity infrastructure for tokenized real-world assets. Each asset gets a programmable vault that can support three modes of liquidity:

- availability liquidity, where LPs commit balance-sheet capacity to a specific asset;
- ownership-backed lending, where eligible holders borrow against tokenized ownership subject to NAV haircuts and compliance checks;
- discounted exit liquidity, where holders can sell to the asset-specific vault at a transparent discount to verified NAV if capacity is available.

Real estate is the first proof point because it is tangible, familiar, cash-flowing, legally legible, and visibly illiquid. The long-term product is asset-specific liquidity and credit infrastructure for tokenized RWAs.

### What are you building and how is it different than what is already out there?
Settley is building a Stellar-native RWA vault and settlement layer on Soroban.

The MVP will include:

- Soroban asset-token contracts for tokenized property or property-cohort interests.
- Compliance credential logic for gating mint, transfer, redemption, and vault participation.
- A NAV oracle module for stale-but-verifiable asset valuation.
- Asset-specific liquidity vault logic for quote, exit, utilization, discount, pause, and wind-down states.
- A frontend integration with Stellar Wallets Kit/Freighter.
- Stablecoin settlement paths for subscriptions, distributions, and vault payouts.
- Admin tooling for asset setup, NAV updates, compliance status, and vault monitoring.

What makes Settley different is the focus on liquidity and recovery rather than issuance alone. Settley does not claim that tokenized property is liquid just because it is represented on-chain. The protocol makes liquidity conditional, priced, capacity-constrained, and asset-specific. If vault capacity is insufficient, the system exposes that state and falls back to compliant transfer, circuit breakers, or legal wind-down rather than promising impossible exits.

### What is your unfair advantage in solving this problem?
Settley's unfair advantage is the combination of:

- practical exposure to institutional tokenization infrastructure through Temisan's work at ZILO;
- a focused research thesis on conditional liquidity for tokenized RWAs;
- existing property marketplace, owner, admin, deed, and portfolio product surfaces;
- a team that has already shipped web3 property-ownership interfaces;
- direct founder conviction and bootstrap funding to date;
- a first market where the pain is obvious: African real estate and diaspora capital flows.

Most teams approach RWA tokenization as either legal structuring or crypto issuance. Settley approaches it as operational financial infrastructure: investor records, compliance, asset servicing, NAV, liquidity, settlement, and recovery all have to work together.

### Who are your current and adjacent competitors?
Current and adjacent competitors include:

- tokenized real estate platforms such as RealT and Lofty;
- fractional property platforms and real-estate crowdfunding platforms;
- security-token issuance platforms;
- private real-estate funds and non-traded REITs;
- RWA credit and tokenization protocols;
- private credit, NAV lending, and fund-secondary structures that solve similar liquidity problems off-chain.

Settley is differentiated by its asset-specific liquidity and credit vault model. Existing platforms may issue fractional ownership or enable marketplace transfers, but they typically do not attach a transparent, programmable, capacity-constrained balance sheet to each asset with NAV-based discounts, utilization states, compliance gating, and a legally defined recovery path.

### What stage is your product at?
Settley is at pre-seed / early build stage.

The team has built and published product surfaces for the property marketplace, user dashboard, admin workflows, owner/agent intake, deed views, application status, listings, portfolio, and campaign/payment flows. The project also has a detailed protocol paper and technical architecture for conditional liquidity infrastructure.

Settley has not yet built on Stellar. This application is specifically to fund the Stellar-native implementation: Soroban contracts, Stellar wallet integration, compliance gating, stablecoin settlement, and mainnet launch.

### Project URL
https://settley.co/

### Company Twitter URL
Use the Twitter/X link shown on https://settley.co/.

### GitHub URL
https://github.com/monopoly-dao

### Technical Architecture Document
Use `application_pack/STELLAR_TECHNICAL_ARCHITECTURE.md`.

### Video URL
To be recorded using `application_pack/PITCH_VIDEO_SCRIPT.md`.

### Pitch deck
Use the current Settley pitch deck, adapted with `application_pack/DECK_ADAPTATION_NOTES.md`.

## Current Traction Evidence

Settley is bootstrapped and pre-revenue, but has meaningful product and research validation:

- Live website: https://settley.co/
- Public GitHub organization: https://github.com/monopoly-dao
- Existing Next.js property marketplace and dashboard surfaces.
- Existing admin app with properties, users, applications, deed APIs, campaign/payment flows, and internal review tools.
- Existing owner/agent portal work with intake, application tracking, offer preview, and status timeline.
- Protocol research paper: Conditional Liquidity Infrastructure for Tokenized Real World Assets.
- Pitch deck already positioning Settley as a programmable credit facility for illiquid assets.
- Founder experience in institutional tokenization infrastructure at ZILO.

The honest status is that Settley has product and architecture foundations, but requires grant funding to build the Stellar-native protocol layer, hire dedicated engineering capacity, and launch the four-month MVP.

## Business Model

Settley captures value through protocol and platform fees tied to asset tokenization, vault activity, and asset servicing:

- asset onboarding / tokenization fees;
- annual asset-servicing or management fees;
- secondary vault transaction fees;
- lending origination and servicing fees for ownership-backed credit;
- optional availability / facility-management fees from asset-specific vaults;
- enterprise or white-label infrastructure fees for asset originators that want Stellar-native tokenized liquidity rails.

SCF funds will not be used for marketing or promotion. They will fund product engineering, Soroban smart-contract development, Stellar wallet integration, technical architecture, testing, and mainnet launch.

### Revenue to date
No material revenue to date. Settley is currently bootstrapped by the founder.

### What was the last round of funding you closed?
No institutional funding round has been closed. Settley is founder-funded / bootstrapped.

### How much have you raised to date & who are some notable investors?
No external institutional capital has been raised to date.

### When are you looking to raise your next funding round?
Settley expects to raise a pre-seed round after completing the Stellar MVP, demonstrating the Soroban vault architecture, and validating initial asset-originator / investor / LP interest through the accelerator.

### How much runway do you have?
Settley is operating lean and founder-funded. The SCF/CV Labs award would provide the dedicated runway required to hire development capacity and complete the Stellar-native MVP within four months.

### Describe your current relationship with Stellar Network.
Settley has not yet built on Stellar. We are applying because Stellar is a strong fit for compliant real-world asset infrastructure: low-cost settlement, stablecoin rails, Soroban smart contracts, and an ecosystem focused on practical financial use cases.

The goal of this project is to make Settley a Stellar-native RWA liquidity protocol by building the asset-token, compliance, NAV, vault, and settlement components on Soroban and integrating Stellar wallet tooling into the existing Settley product surface.

## How did you hear about the Stellar x CV Labs Accelerator?
Through the Stellar / CV Labs ecosystem opportunity for early-stage teams building real-world finance, tokenization, DeFi, and payments products in EMEA.

