# Settley SCF Budget and Milestones

## Budget Request

Settley is requesting the full award amount: **$150,000 in XLM**.

The budget is scoped for four months of development and will be used only for product and engineering work related to the Stellar integration. It will not be used for marketing, promotion, speculative activity, or any prohibited use of funds.

## Budget Allocation

| Category | Amount | Purpose |
|---|---:|---|
| Soroban smart-contract engineering | $55,000 | Asset registry, compliance credentials, asset token, NAV oracle, liquidity vault, tests |
| Frontend and wallet integration | $30,000 | Stellar Wallets Kit/Freighter integration, user flows, admin transaction UX |
| Backend/indexing and contract event infrastructure | $20,000 | Contract event ingestion, API updates, dashboard data, transaction status |
| Product, technical architecture, and protocol specification | $15,000 | Stellar-specific architecture, delivery management, documentation |
| QA, test automation, and security preparation | $15,000 | Unit/integration tests, adversarial cases, audit-readiness, testnet lifecycle scripts |
| DevOps, deployment, and infrastructure | $10,000 | Environments, CI, monitoring, deployment, secrets management |
| Legal/compliance implementation support | $5,000 | Compliance-flow review for credential gating and restricted asset actions |
| **Total** | **$150,000** |  |

## Tranche Structure

SCF distributes awards in four tranches:

- Tranche #0: 10% on approval.
- Tranche #1: 20%.
- Tranche #2: 30%.
- Tranche #3: 40% on mainnet launch + professional user testing.

## Tranche #0 - Approval Setup

**Budget:** $15,000  
**Timing:** Upon approval  
**Use:** hiring deposits, setup, architecture finalization, environment preparation.

Deliverables:

- final Stellar technical architecture;
- confirmed engineering hires/contractors;
- development environment and repo structure;
- Soroban contract skeletons;
- integration plan for Stellar Wallets Kit/Freighter.

Completion evidence:

- public or grant-accessible repository branch;
- architecture document;
- project board / milestone plan;
- setup instructions.

## Tranche #1 - Core Testnet Contracts

**Budget:** $30,000  
**Target completion:** Month 1 / early Month 2

Deliverables:

- Soroban asset registry contract;
- compliance credential contract;
- asset token contract with gated mint/transfer;
- NAV oracle contract;
- unit tests for roles, credentials, transfer restrictions, NAV updates, and failure states;
- initial Stellar wallet connection in a development frontend.

Completion evidence:

- deployed testnet contract IDs;
- test output;
- short demo video;
- technical documentation for contract interfaces.

## Tranche #2 - Vault, Admin, and End-to-End Testnet Flow

**Budget:** $45,000  
**Target completion:** Month 3

Deliverables:

- asset-specific liquidity vault contract;
- LP deposit flow;
- holder exit quote flow;
- exit execution flow using stablecoin test asset;
- utilization-based discount and vault state transitions;
- admin console integration for asset creation, credential issuance, NAV updates, and vault monitoring;
- frontend user flow for connect wallet, view asset, view quote, and submit testnet exit.

Completion evidence:

- end-to-end testnet demo;
- contract event logs;
- frontend screenshots/video;
- tests for normal, stressed, paused, invalid credential, stale NAV, and insufficient capacity cases.

## Tranche #3 - Mainnet Launch and User Testing

**Budget:** $60,000  
**Target completion:** Month 4

Deliverables:

- production-ready Soroban deployments on Stellar mainnet or equivalent approved launch environment;
- finalized Stellar wallet integration;
- complete demo lifecycle from asset setup to credential, token, NAV, vault quote, and settlement;
- technical documentation and user-facing disclosures;
- professional user testing;
- audit handoff materials;
- post-launch maintenance plan.

Completion evidence:

- mainnet contract IDs or equivalent production launch proof;
- launch documentation;
- user testing report;
- final demo video;
- GitHub release/tag.

## Four-Month Timeline

| Month | Focus | Output |
|---|---|---|
| Month 1 | Architecture, hiring, contract foundations | Asset registry, compliance credentials, token contract skeletons |
| Month 2 | Core protocol logic | NAV oracle, gated asset token, testnet deployment |
| Month 3 | Vault and product integration | Vault quote/exit logic, admin tools, frontend wallet flows |
| Month 4 | Mainnet readiness | Mainnet/equivalent launch, user testing, docs, audit handoff |

## Success Metrics

Technical success:

- four core Soroban contracts deployed and tested;
- end-to-end testnet asset lifecycle completed;
- Stellar wallet connection works in Settley frontend;
- admin can manage asset, credential, NAV, and vault state;
- user can view and execute a compliant testnet exit flow;
- mainnet or approved production-equivalent launch completed.

Business success:

- Settley moves from chain-agnostic RWA research/product surface to Stellar-native protocol infrastructure;
- team is ready to pursue pilot asset originators, LPs, and regulated partners after the accelerator;
- pre-seed fundraising narrative is strengthened by working Stellar infrastructure.

