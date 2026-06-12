# LP Supply-Side Changes — Before / After

**Source file:** `settley_core_paper.tex`  
**Original backup:** `settley_core_paper_v2.1_orig.tex`  
**Change date:** June 2026 (Version 2.1 → 2.1+LP)

---

## 1. NEW SUBSECTION ADDED (lines 221–253)

Inserted between the **"Property Liquidity Tiers"** subsection and the **"Vault State Machine"** subsection, inside `\section{Liquidity Vault Economics}` (`\label{sec:vault}`).

### New content (full text):

```latex
\subsection{LP Supply: Who Funds the Reserve and Why}
\label{sec:lpsupply}

The sections above model the exit side of the vault: pricing, discounts, tiers, and failure
states. This subsection addresses the supply side---who commits the reserve capital and what
return justifies that commitment.

\paragraph{Curator-as-allocator framing.}
Modern on-chain credit markets have demonstrated a workable pattern for deploying capital
against illiquid or heterogeneous collateral: isolated, per-collateral markets with third-party
curators allocating vault deposits market-by-market. Morpho Blue's architecture, for example,
allows specialist allocators such as Gauntlet and Steakhouse to underwrite one named market
rather than accepting pooled, undifferentiated exposure~\cite{morpho}. \sysname's
property-specific vault design maps cleanly onto this model: a curator underwrites one named
asset rather than a diversified pool. Tokenized single assets let the curator re-assemble
diversification at the allocation layer---selecting five or ten individual properties rather
than buying a single pooled block---so portfolio construction becomes a curation problem and
the curator effectively plays the role of a REIT manager one property at a time. This framing
also answers the idiosyncratic-risk objection: exposure is concentrated per market but
diversified per curated allocation, and the curator's mandate is to screen which individual
assets deserve commitment.

\paragraph{Three underwriting hurdles.}
Asset value is necessary but not sufficient. A rational LP or curator evaluates at minimum
three additional criteria:

\begin{enumerate}
    \item \textbf{Carry versus on-chain benchmark.}
    On-chain stablecoin benchmarks---T-bill wrappers, savings-rate pools, money-market
    stablecoins---currently yield roughly 4--5\% on deployed capital. The net rental yield
    delivered to token holders, modeled at approximately 4.0\% after the waterfall deductions
    in Section~\ref{sec:cashflow}, does not by itself clear that hurdle. The LP return must
    therefore be presented as a \emph{stack}: (a) an \textbf{availability fee} on
    committed-but-undrawn reserve capacity, paid from protocol fees and/or property-level
    charges; (b) the \textbf{discount-capture spread} on acquired token exposure at exit; and
    (c) the \textbf{rental yield} attached to token inventory the LP has acquired. The
    availability fee is the component currently absent from the paper's economic model.
    Formally, the illustrative LP return is:
    \[
    r_{\mathrm{LP},i} \;=\; f_{\mathrm{avail},i} + d_{\mathrm{base},i} \cdot u_i
                           + y_i \cdot q_i
    \]
    where $f_{\mathrm{avail},i}$ is the per-annum availability fee on committed-but-undrawn
    capacity (illustrative modeling parameter: 1--2\% p.a.), $d_{\mathrm{base},i} \cdot u_i$
    is the blended spread earned on acquired tokens weighted by utilization, and $y_i \cdot
    q_i$ is the rental yield accruing on the acquired token inventory. The availability fee is
    a \textbf{disclosed modeling parameter, not a promised return}; its actual level, payer
    (protocol treasury, property-level fee, or a combination), and sustainability at
    pilot-scale AUT are subjects for Phase 2 validation. The fee is a necessary economic
    concept even if its precise level is unvalidated.

    \item \textbf{Exit liquidity of the LP position itself.}
    On-chain vault allocators in established credit markets expect defined withdrawal
    mechanics. A \sysname LP position may be 12--24 months illiquid in the stressed or
    wind-down state: the LP has acquired token inventory that can only be liquidated through a
    compliant secondary transfer or the legal wind-down path described in
    Section~\ref{sec:winddown}. This duration and illiquidity profile is consistent with the
    \textbf{Senior tranche} (Class A): capped yield, last-loss position, and disclosed
    redemption terms---an instrument designed for on-chain vault allocators such as credit
    funds with permitted RWA mandates, tokenized-asset desks, or yield-oriented family offices
    that can tolerate a defined duration. The \textbf{Junior tranche} (Class B), with
    first-loss exposure and an uncapped but uncertain return profile, targets crypto-native
    credit funds and specialist RWA underwriters that can price impaired exposure and hold
    through a potential wind-down cycle. Tranche structure is therefore not merely a
    yield-optimization mechanism; it is the mechanism that makes the LP supply problem
    tractable by matching instrument design to capital-source risk tolerance.

    \item \textbf{Enforceability as the real underwriting question.}
    A curator's decision ultimately reduces to the recovery path: can the LP actually recover
    capital if the property underperforms? Headline appraisal values are a necessary input but
    not the determinative factor. The curator must satisfy itself on Kenya title quality and
    registry enforceability (the ArdhiSasa land-registry system and underlying title chain),
    the governing entity's enforceable claim on and through the SPV (Wyoming DAO LLC operating
    agreement and Kenya Companies Act SPV structure), and the wind-down sequence and timelines
    disclosed in Section~\ref{sec:winddown}. These are not code-layer questions; they are
    legal-opinion questions, and their answers determine whether \sysname's LP supply problem
    has a realistic solution.
\end{enumerate}

\paragraph{Precedent: permissioned RWA collateral in on-chain credit.}
Permissioned RWA collateral already operates inside on-chain credit markets at meaningful
scale. Apollo Global Management's tokenized credit fund ACRED is used as collateral in a
permissioned Morpho market via Securitize's sToken compliance wrapper, enabling qualified
investors to borrow against the position under KYC-gated access controls~\cite{apolomorpho}.
Fasanara Capital's mF-ONE note operates similarly, combining an on-chain instrument with a
permissioned deposit structure~\cite{fasanara}. The compliance pattern in both cases is:
permissioned isolated markets plus KYC-gated depositor vaults plus a qualified-investor check
at the protocol layer. This is directly consistent with \sysname's credential-gated transfer
layer. It is important to state plainly that this framing shrinks the addressable ``DeFi
capital'' to permissioned, KYC-gated instances. Permissionless vault depositors cannot
participate in a structure that requires securities exemptions, suitability checks, and
enforced transfer restrictions; the paper does not rely on that assumption.

\paragraph{Residual LP-supply risk.}
The LP supply mechanism carries its own unvalidated assumptions. LP appetite at any positive
availability-fee level is unconfirmed as of the time of writing. Availability-fee levels that
would clear the on-chain benchmark may exceed what property economics can support at
pilot-scale AUT---as the P\&L analysis in Appendix~C shows, the protocol itself is
structurally subsidized at sub-\$27M AUT even before adding an availability fee. A specific
property may attract no LP capital at all, leaving it classified as Tier C or No Backstop and
relying entirely on the wind-down path already disclosed in the tier table above. These risks
are part of the honest picture that the protocol is designed to surface, not to hide.
```

---

## 2. CONSISTENCY EDIT — Vault Operational Sequence (line 182)

**Section:** Liquidity Vault Economics, numbered operational sequence, item 5.

**OLD:**
```
\item LP returns come from the spread on acquired tokens, the underlying rental yield attached
to those tokens, and possible capital appreciation if the property performs.
```

**NEW:**
```
\item LP returns comprise three stacked components: an availability fee on committed-but-undrawn
reserve capacity (illustrative parameter: 1--2\% p.a., a modeling assumption discussed in
Section~\ref{sec:lpsupply}), the spread on acquired tokens at exit, and the underlying rental
yield attached to tokens the LP has acquired. Possible capital appreciation if the property
performs is a further upside.
```

---

## 3. CONSISTENCY EDIT — Participants Table, LP Row (line 137)

**Section:** System Participants and Legal Structure, Table 2.

**OLD:**
```
Liquidity Providers (LPs) & Institutional/accredited capital committing to a specific
property's conditional redemption reserve; earn compensation for knowingly acquiring that
property's token exposure at a discount. \\
```

**NEW:**
```
Liquidity Providers (LPs) & Institutional/accredited capital committing to a specific
property's conditional redemption reserve; earn compensation through a stack of: an
availability fee on committed-but-undrawn capacity (illustrative: 1--2\% p.a.), the
illiquidity spread on acquired token exposure at exit, and the rental yield on inventory held.
LP demand at positive fee levels is unvalidated; see Section~\ref{sec:lpsupply}. \\
```

---

## 4. CONSISTENCY EDIT — Protocol Fee Capture subsection (line 323, new bullet)

**Section:** Liquidity Vault Economics → Protocol Fee Capture.

**OLD** (three bullet items only):
```
\begin{itemize}
    \item \textbf{Minting Fee}: 1.0\% of initial SPV tokenization value.
    \item \textbf{Secondary Swap Fee}: 0.5\% on vault redemptions.
    \item \textbf{Management Fee}: 1.0\% p.a.\ on Assets Under Tokenization, deducted before
    distribution.
\end{itemize}
```

**NEW** (four bullet items, fourth added):
```
\begin{itemize}
    \item \textbf{Minting Fee}: 1.0\% of initial SPV tokenization value.
    \item \textbf{Secondary Swap Fee}: 0.5\% on vault redemptions.
    \item \textbf{Management Fee}: 1.0\% p.a.\ on Assets Under Tokenization, deducted before
    distribution.
    \item \textbf{Availability Fee Revenue} (illustrative, later-phase): A share of the
    availability fee charged to LPs on committed-but-undrawn reserve capacity flows through
    protocol treasury or directly to the property-level fee account. The split between protocol
    revenue and property-level cost is a governance and structuring parameter to be determined;
    it is modeled as a later-phase revenue line because it is contingent on validating LP
    appetite and sustainable fee levels at pilot scale (Section~\ref{sec:lpsupply}).
\end{itemize}
```

---

## 5. CONSISTENCY EDIT — Limitations section (line 368, appended sentence)

**Section:** Limitations.

**OLD** (last sentence):
```
Before any live offering, the structure requires legal opinions, regulatory engagement,
property-specific underwriting, audited smart contracts, regulated onboarding partners, and
pilot data validating investor demand, LP appetite, exit behavior, and operating costs.
```

**NEW** (same sentence plus one appended sentence):
```
Before any live offering, the structure requires legal opinions, regulatory engagement,
property-specific underwriting, audited smart contracts, regulated onboarding partners, and
pilot data validating investor demand, LP appetite, exit behavior, and operating costs. LP
demand remains the key unvalidated assumption on the supply side of the vault: availability-fee
levels sufficient to clear on-chain benchmarks, and the depth of institutional appetite for
permissioned RWA vault positions in a Kenya single-asset structure, are open empirical questions
that only pilot data can answer.
```

---

## 6. NEW BIBLIOGRAPHY ENTRIES (lines 799–804)

Added after `\bibitem{realt}`, before `\end{thebibliography}`:

```bibtex
\bibitem{morpho} Morpho Labs. \emph{Morpho Blue: Isolated Lending Markets and Curator
Architecture.} \url{https://morpho.org/} (On-chain credit protocol allowing third-party
curators such as Gauntlet and Steakhouse to allocate depositor capital market-by-market
against specific collateral, without shared pool exposure.)

\bibitem{apolomorpho} Securitize / Apollo Global Management. \emph{Apollo ACRED tokenized
credit fund on Morpho via sToken compliance wrapper} (2025). Permissioned Morpho market
allowing qualified investors to use tokenized Apollo credit-fund shares as collateral, with
KYC-gated depositor access enforced through Securitize's sToken wrapper. (See Morpho and
Securitize public announcements, 2025.)

\bibitem{fasanara} Fasanara Capital. \emph{mF-ONE on-chain note} (2025). Tokenized note
instrument combining an on-chain instrument with a permissioned, KYC-gated deposit structure
for qualified investors. (See Fasanara Capital public announcements, 2025.)
```

---

## Summary of Files Changed / Created

| File | Action |
|------|--------|
| `settley_core_paper.tex` | Modified (5 edits + 1 new subsection + 3 bibitems) |
| `settley_core_paper_v2.1_orig.tex` | Created (backup of original) |
| `LP_SECTION_DIFF.md` | Created (this file — full before/after change log) |
| `settley_core_paper.pdf` | Recompiled via `tectonic` (see compilation report) |
