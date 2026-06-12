# Appendix C: Formal Economic Model & Stress Simulations

This appendix formalizes the economics asserted in the core paper and subjects them to scenario-based stress analysis. All figures are illustrative and derived transparently from the stated parameters; they are a model, not a forecast. The headline conclusion is deliberately conservative: a 15% reserve supports **routine** secondary exits, not a mass bank run — which is precisely why the paper describes vault liquidity as *conditional*.

## C.0 Reference SPV and Parameters

| Parameter | Symbol | Base value |
|---|---|---|
| Tokenized SPV NAV | `NAV` | $1,000,000 |
| Minimum liquidity reserve (stablecoin) | `R` | 15% of NAV = $150,000 |
| Senior tranche (Class A) | — | 70% of R = $105,000 |
| Junior tranche (Class B) | — | 30% of R = $45,000 |
| Base exit discount | `d_base` | 5% |
| Utilization penalty | `d_util` | +0.5% per 10% of reserve consumed (rolling 30d) |
| Staleness penalty | `d_stale` | +1% if NAV > 90 days old |

Utilization is defined as **cumulative discounted redemption payouts ÷ reserve `R`** over a rolling 30-day window. The state machine (core paper, Table 5) triggers: Normal < 30%, Stressed 30–60%, Circuit Breaker > 60%.

---

## C.1 Liquidity Stress: Simultaneous Exit Demand

Exit demand is expressed as a percentage of NAV seeking redemption in a 30-day window. Payout ≈ face value × (1 − average applied discount). The average discount rises with utilization.

| Exit demand (% NAV) | Face value | Reserve consumed | Ending state | Outcome |
|---|---|---|---|---|
| **10%** | $100,000 | ~$94,000 → **63% of R** | 🔴 Circuit Breaker | ~$90k filled at a 5–8% discount; the remainder hits the >60% breaker and is paused 72h pending LP replenishment. |
| **30%** | $300,000 | exceeds R ($150k) | 🔴 Depleted | Reserve exhausted at ~$150k (≈50% of demand filled at escalating 8–12% discounts); balance is queued or routed to P2P; governance triggers emergency NAV re-verification. |
| **60%** | $600,000 | far exceeds R | ⚫ Wind-Down | ≤25% of demand filled; SPV wind-down clause likely invoked; 12–24 month physical liquidation, proceeds distributed pro-rata net of creditor priority. |

**Honest reading:** with a 15% reserve, even a 10% NAV exit wave reaches the circuit breaker before it is fully cleared. Instant exit is reliable for *idiosyncratic* redemptions, not correlated panic. This is the disclosed limit, not a hidden one.

### Reserve-ratio sensitivity

The reserve ratio is a tunable parameter; higher reserves extend capacity at the cost of lower deployed-capital yield.

| Reserve ratio | 10% exit | 30% exit |
|---|---|---|
| 15% (base) | Circuit breaker (63% util) | Depleted |
| 25% | Stressed (38% util), fully filled | Partial fill (~83% of demand) |
| 35% | Normal (27% util), fully filled | Stressed, fully filled |

A 25–35% reserve materially improves resilience but compresses LP yield, since idle stablecoins earn only the illiquidity spread on actual redemptions. The PoC adopts 15% and discloses the trade-off rather than overstating liquidity.

---

## C.2 NAV Decline: Tranche Loss Waterfall

Losses to the vault arise when it holds token inventory acquired above eventual realizable value. Assume the vault has deployed its full reserve `R` ($150,000) into acquired token inventory at an average 6% discount to NAV (a 6% loss cushion). If NAV subsequently declines by `D`, the effective loss is `max(0, D − 6%) × R`. Losses are absorbed **junior-first**.

| NAV decline `D` | Effective vault loss | Junior (Class B, $45k) | Senior (Class A, $105k) |
|---|---|---|---|
| **0%** | $0 | Intact | Intact |
| **5%** | $0 (within 6% cushion) | Intact | Intact |
| **10%** | (10−6)% × $150k = **$6,000** | −13.3% | Intact |
| **20%** | (20−6)% × $150k = **$21,000** | −46.7% | Intact |
| **40%** | (40−6)% × $150k = **$51,000** | **Wiped (−100%)** + $6k overflow | −5.7% |

**Reading:** the 30% junior tranche absorbs NAV declines up to ~36% (6% cushion + 30% buffer) before senior capital is touched. This is the quantitative basis for the 12–15%+ junior APY versus the ~6% senior APY: the junior is selling NAV-decline insurance to the senior.

---

## C.3 Net Yield Sensitivity to Vacancy

From the gross-to-net waterfall (core paper, Table 4), fixed deductions are management (1.0%) + maintenance/insurance (1.0%) + platform/protocol (1.0%) + FX (0.5%) = 3.5%. Net distributable yield as a function of actual vacancy/arrears cost `v`:

```
Net Yield = 9.0% (gross) − 3.5% (fixed opex) − v
          = 5.5% − v
```

| Actual vacancy/arrears `v` | Net distributable yield |
|---|---|
| 0% | 5.5% |
| 1.5% (base assumption) | **4.0%** |
| 5% | 0.5% |
| 10% | −4.5% (capital erosion) |
| 20% | −14.5% (severe) |

**Reading:** net yield is highly sensitive to occupancy. It turns negative once vacancy/arrears exceeds ~5.5%. This motivates (i) the quarterly-buffered vacancy reserve, (ii) conservative underwriting toward high-occupancy submarkets, and (iii) explicit disclosure that headline 8–10% gross yields are *not* the investor's net return.

---

## C.4 Protocol P&L and Break-Even AUT

**Recurring revenue** (steady state):
- Management fee: 1.0% × AUT per annum.
- Secondary swap fee: 0.5% × annual redemption turnover. Assuming ~20% of AUT redeems annually → 0.5% × 20% × AUT = 0.1% × AUT.
- Minting fee (1.0%) is largely one-time on new issuance; excluded from recurring base.

→ Recurring revenue ≈ **1.1% × AUT**.

**Annual operating cost** (early protocol): compliance/legal, oracle/appraiser, audits, engineering, operations — modeled at a fixed **~$300,000/year**.

**Break-even AUT:**
```
1.1% × AUT = $300,000  →  AUT ≈ $27.3M
```

**Reading:** the protocol is structurally **subsidized during the PoC** (target AUM $0.5–2.5M ≪ $27M break-even). Sustainability requires scaling to ~$27M+ AUT (≈ 11–55 reference SPVs) or lowering fixed costs. This is stated explicitly so the fee schedule is not mistaken for early profitability.

---

## C.5 Limitations and Future Work

- This is **deterministic scenario analysis**, not a full Monte Carlo. A probabilistic model (correlated exit arrivals, stochastic NAV paths, FX/depeg jumps) is future work.
- Loss modeling assumes the vault's acquired inventory equals the full reserve; in practice inventory accumulates over time and may be smaller.
- Yield, vacancy, and discount parameters are illustrative PoC assumptions to be replaced with realized pilot data before any Phase 2 representation.

*End of Appendix C*
