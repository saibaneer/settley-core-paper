# Settley Brand Deck Design

## Goal

Create a sharper Stellar x CV Labs deck that feels closer to Settley's current brand system: clean, institutional, restrained, and practical. The deck should look less like an academic/investor memo and more like a product infrastructure pitch for a real-world finance accelerator.

## Palette

| Token | Hex | Use |
|---|---|---|
| Primary dark | `#272343`, `#211D38` | CTA fills, title slates, end cards, architectural core blocks |
| Primary text | `#1C1917` | Headlines and body on light backgrounds |
| Secondary text | `#44403C`, `#57534E` | Supporting copy, captions, metadata |
| Muted text | `#A8A29E` | Disabled, low-emphasis labels, timeline markers |
| Border | `#D6D3D1` | Frames, dividers, UI lines |
| Surface | `#F4F4F4`, `#F6F7F7`, `#F5F5F4` | Background washes, cards, repeated panels |
| Base light | `#FFFFFF` | Clean canvas |
| Success accent | `#84CC16` | Positive status only: shipped, exists, complete |
| Alert accent | `#E11D48` | Notification, badge, caution, constraint |

## Design Direction

The new deck uses a product-system layout instead of the previous editorial grid. Each slide should feel like an app surface or operating dashboard: clear section labels, crisp dividers, compact data blocks, and visible hierarchy.

The palette stays mostly white, stone, and deep purple. Accent colors are deliberately scarce:

- Lime means real progress or positive proof.
- Rose means constraint, risk, or missing liquidity.
- Deep purple carries primary emphasis and closing moments.

## Typography

Use a modern sans-serif stack for the whole deck. Avoid serif display type in this version. Headings should be direct, balanced, and sized for readability. Body copy should be compact enough for evaluator scanning.

Rules:

- headings use `text-wrap: balance`;
- body copy uses `text-wrap: pretty`;
- numbers use tabular numerals;
- letter spacing stays at `0` except small uppercase labels;
- no viewport-based font scaling for slide body components.

## Layout System

Slides use a 16:9 canvas with a stable header, footer, and content grid. The layout should avoid decorative cards nested inside cards. Repeated items can use cards, but full slide sections should remain unframed.

Common patterns:

- title slate;
- split claim/proof layout;
- architecture map;
- timeline;
- budget table;
- status grid;
- final dark ask slide.

## Deck Narrative

The alternate deck should lead with the fund-specific build instead of the generic investor narrative.

Recommended flow:

1. Cover: Settley as Stellar-native RWA liquidity infrastructure.
2. Problem: tokenization solved representation, not exit.
3. Thesis: liquidity must be priced, conditional, and asset-specific.
4. Product: Soroban vault attached to each asset.
5. Stellar fit: wallet, stablecoin, Soroban, EMEA corridor.
6. Architecture: registry, token, credential, NAV, vault, settlement.
7. What exists: website, repos, admin, owner portal, research.
8. Build plan: four months to mainnet/equivalent launch.
9. Budget: $150k mapped to engineering work.
10. Team: product, tokenization, engineering, operations.
11. Risks and constraints: no guaranteed liquidity, no current Stellar deployment.
12. Ask: fund the Stellar-native vault layer.

## Tone

The writing should be confident but not inflated. Important honesty points:

- Settley has not built on Stellar yet.
- Settley is not promising guaranteed liquidity.
- SCF funds are for development, integration, testing, and launch, not marketing.
- The current product evidence is product surface and architecture, not live Stellar traction.

## Interaction and Export

The HTML deck should include keyboard controls and a print/PDF stylesheet. Exported PDF should render one slide per page at 16:9 with no extra pages.

