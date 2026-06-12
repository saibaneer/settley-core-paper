# Credit-First Repositioning — June 12, 2026

Round 3 of edits. Founder decision: **credit, not exit absorption, is the vault's primary
deployment mode.** Rationale: lending is the business onchain credit curators (Morpho-style)
already understand and run; borrower-paid interest solves the LP carry hurdle exogenously
(availability fees are a cost the structure must bear, loan interest is revenue paid by a
third party with independent demand); the vault exists from day one and money shouldn't sit.
Sell-to-vault is not removed — it is demoted from "the product" to the credit facility's
liquidation machinery and the investor's exit valve.

Scope: `settley_core_paper.tex` + all three deck variants. Also includes the Base **mainnet**
correction from the same session (test properties purchasable on Base mainnet today; previous
copy said testnet).

---

## Paper changes (`settley_core_paper.tex`)

1. **Four Engines, item 4 (Liquidity Provision Protocol)** — vault now described as deploying
   in two modes, with ownership-backed credit named the primary revenue-bearing deployment and
   sell-to-vault doubling as the liquidation path for defaulted loans.

2. **Section 7 intro (Liquidity Vault Economics)** — added: committed capital is not intended
   to sit idle awaiting exits; primary deployment is credit, exit support is a capped,
   conditional capacity on the same balance sheet.

3. **Vault operational sequence, LP-returns item** — now four stacked components, led by
   borrower-paid interest (the exogenously funded component).

4. **LP Supply subsection, carry hurdle** — the return stack reordered to lead with
   borrower-paid loan interest; formula extended to
   `r_LP = ℓ·w + f_avail·(1−w) + d_base·u + y·q` (ℓ = loan rate, w = share deployed as
   loans). Added the structural point: loan interest is the only component paid by a third
   party with independent demand; the availability fee is a cost the structure bears — which
   is why credit is the primary mode.

5. **Credit subsection promoted and rewritten** — "Forward-Looking Extension: Ownership-Backed
   Credit" → **"Ownership-Backed Credit: The Primary Deployment Mode"**. New content:
   - Advance rates sized against **wind-down value** (NAV less impairment haircuts and
     liquidation costs), not headline NAV, so the lender survives a 12–24 month
     foreclosure-and-sale. Illustrative initial LTV 40–50%.
   - **First borrowers are owners/developers**, not token investors: tokenize, sell a
     fraction, borrow against retained equity; bridge/improvement/construction finance.
     Three reasons: commercial (not consumer) lending surface, borrower demand exists at
     onboarding, interest is the exogenous LP yield.
   - **Sell-to-vault = credit's liquidation machinery** and the investor exit valve; one
     balance sheet serves both, undrawn loan capacity doubles as capped exit support.
   - Deferred: rate formation, pledge perfection, consumer-credit treatment, liquidation
     auctions — counsel review before any live loan.

6. **Protocol Fee Capture** — added "Loan Origination and Servicing Fees (with the first
   credit draws)" as the earliest material recurring revenue line beyond minting, because it
   is borrower-funded.

7. **Roadmap Phase 2** — added: execute the first conservative-LTV ownership-backed credit
   draws (owner/developer borrowers) once pledge-enforceability opinions are in place.

8. **LP residual-risk paragraph** — added: borrower demand at conservative advance rates is
   unvalidated; if owners don't draw, the carry reverts to the subsidized availability-fee case.

## Deck changes (all three variants unless noted)

- **Cover lead**: "owners sell or borrow onchain" → "owners borrow or sell onchain".
- **Slide 4 (product primitive)**: h2 "a standing buyer and lender" → "a standing lender and
  buyer"; cards reordered — 01 Borrow against it (conservative NAV-based LTVs, capital works
  from day one), 02 Sell to the vault (standing buyer + liquidation path), 03 Capital earns
  from day one (borrower-paid interest first). Bottom claim: LPs "run asset-specific lending
  balance sheets — a business onchain credit already understands."
- **Slide 5, mode map** (full deck only): "Borrow against ownership" moved ahead of
  "Sell-to-vault".
- **Slide 6, LP return stack** (full deck only): "Loan interest" promoted to the Primary
  layer ("funded by demand, not subsidy"); availability fees relabeled Standby; "Future loan
  interest" wording dropped.
- **Slide 8, pricing engine** (full deck only): borrow card now first — "Advance = NAV x
  risk-adjusted LTV. The vault's primary deployment: conservative LTVs sized to wind-down
  value…"; sell card notes the discount "doubles as the liquidation path on default."
- **Business model slide**: h2 → "Two fees today; credit fees with the first pilot."; item 04
  "Loan servicing · later" → "Loan origination & servicing · with the pilot" (borrower-paid).

## Not changed

- The worked-example slide (exit math) and Appendix C stress tables — still valid; they model
  the exit valve, which still exists.
- The landing page is in a separate repo; its hero ("Lend against it. Raise without selling.")
  is now aligned with the protocol positioning as-is.
