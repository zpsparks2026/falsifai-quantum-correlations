# Addendum: all deterministic local output maps at the five Gazi harmonic support roots

Zach Sparks — falsIF.ai — December 11, 2026 (Central). GPT-6.2-assisted author-side proof and exact computations. No new numerical endpoint, quantum membership, novelty claim, independently admitted native execution, kernel certification or Governor release.

## Theorem

At each of the five exact harmonic support roots in the main note and PR16, the harmonic inequality survives arbitrary probability-weighted input re-pairing and arbitrary local binary deterministic output maps on every occurrence: identity, complement, constant outcome 0 and constant outcome 1. It also survives independent local stochastic binary output maps on each occurrence by convex expansion into these deterministic maps. The result does not claim closure under shared-randomness mixtures of whole processed tables, arbitrary wirings of multiple boxes, quantum membership of the root tables, or any exact robustness optimum.

In what follows a map named "zero" means the 00-effect is zero (outcome 0 impossible), and "one" means that effect is one. On an arbitrary normalized pair distribution let a,b be the 00-effect marginals, D the matched 00 probability, W=1-a-b+2D the matched agreement probability, and R the independently paired 00 mean. Write F=RW-D². The previous repeated-copy proof covers the base with no constant maps.

## 1. Universal double-constant padding

Adjoin one pair having both local effects constant i,j in {0,1}; give the old normalized distribution mass x and the new pair mass y, x+y=1. The homogenized residual is x³F+x²y K, where

    K00=R-D²,
    K10=W b-D²,
    K01=W a-D²,
    K11=R+W(a+b)-D²-2D.

These exact identities are checked symbolically in constant_exact.py. If F>=0, then K00>=0 since R>=0 and W<=1. K10,K01>=0 since 0<=D<=W,a,b. For K11 use the identity W K11=(1-W)(W-D)²+F. If W>0 this proves K11>=0; if W=0 then D=0 and K11=R>=0. Hence double-constant padding preserves the harmonic inequality for any nonsignaling table satisfying it. All such pairs can therefore be added last, one at a time.

## 2. Single-constant padding reduction

Consider adding one pair with Alice's variable effect A_new and Bob's constant zero effect, to an arbitrary old pair distribution with no double-constant pairs. The old distribution can contain other single-constant pairs. Let alpha be the new Alice marginal and L the independently paired probability of both zero outcomes when Alice uses A_new and Bob is drawn from the old distribution. Positivity gives 0<=alpha<=1 and L>=0. Direct expansion yields

    F_new = x³ F_old + x² y K + x y² (1-alpha)L,
    K=(1-alpha)R+WL-D².

This identity holds exactly on x+y=1; its homogeneous form is checked in replay_constant_cover.py. Thus K>=0 for every old distribution without double-constant pairs is sufficient, irrespective of F_old. A constant one on Bob is reduced to zero by globally flipping both parties: R becomes R+1-a-b, D becomes D+1-a-b, W is unchanged, and F is invariant because W=1-a-b+2D. Alice constant is reduced to Bob constant by transposition, as the support tables are symmetric. The variable effect A_new can be the original effect or its complement; permutation symmetry permits taking original label zero in each case.

## 3. Exact copositive certificate for K

For the root table let m,d,e be common marginal, diagonal and offdiagonal 00 masses, as defined in the main note. Each local map u=(c,t,i) has marginal M_u=c+t m; its joint 00 mass with v=(h,s,j) is

    J_uv=c h+(t h+c s)m+t s (d if i=j else e).

The 2n+2 maps are (0,1,i), (1,-1,i), (0,0,0), (1,0,0). Enumerate all ordered pairs of these maps excluding the four double-constant pairs. For old atom k=(u_k,v_k) put D_k=J_{u_k v_k}, W_k=1-M_{u_k}-M_{v_k}+2D_k, L_k=J_{A_new,v_k}. For any nonnegative atom weights lambda, K is the homogeneous quadratic form lambda^T Kmat lambda with entries

    Kmat_kl=(1-alpha)(J_{u_k v_l}+J_{u_l v_k})/2
             +(W_k L_l+W_l L_k)/2-D_k D_l.

No optimization or finite sampling of lambda is needed. The entries are degree-at-most-two polynomials in the noise parameter. Use the rational root brackets checked in constant_exact.py and the preceding notes. Evaluate each entry at the two endpoints and their midpoint, with all probability values represented as integers over a common exact denominator N (the lcm of the sample probability denominators). The symmetric entry numerator at scale 2N² is V=(N-alpha_scaled)(J_scaled cross sum)+W_scaled,k L_scaled,l+W_scaled,l L_scaled,k-2D_scaled,k D_scaled,l. The three degree-two Bernstein coefficients at scale 4N² are 2V_low, 4V_mid-V_low-V_high, 2V_high. Their minimum gives a rigorous entrywise lower bound on Kmat over the entire bracket, including its exact root. The verifier checks every diagonal and unordered offdiagonal entry.

Let M be the symmetric comparison matrix with each diagonal equal to its scaled lower bound and each offdiagonal the minimum of zero and its scaled lower bound. For every nonnegative lambda we have lambda^T Kmat lambda >= lambda^T M lambda/(4N²). We show M positive semidefinite, which is stronger than necessary. For each vertex incident to a strictly negative offdiagonal, the script finds a positive integer weight w_k such that

    M_kk w_k > sum_{l != k} |M_kl| w_l.

For all other vertices M is diagonal and nonnegative. On the active submatrix, multiplying both sides by w_k shows diag(w) M diag(w) is symmetric strictly diagonally dominant with positive diagonal. Its eigenvalues are strictly positive by Gershgorin, hence M is positive definite on that submatrix by invertible congruence. This proves the desired copositivity for all real nonnegative weights, not only rational weights. The algorithm fails closed after 1,000 weight-update rounds; successful certificates include all weights and minimum integer margins in the complete output.

All five plus-map matrices pass; all five minus-map matrices are already entrywise nonnegative. For fixed14 and optimized10, unit weights suffice. Optimized9 needs five rounds with maximum weight six. The exact negative entries for the plus maps are essential: the naive entrywise-nonnegative claim fails on two distinct unflipped diagonal atoms different from the new label; replay_constant_cover.py verifies all five such failures exactly. Do not discard them to manufacture a positive certificate.

| root | old atoms | plus negative edges | plus active vertices | max plus weight | entries checked per map |
|---|---:|---:|---:|---:|---:|
| 14 white | 896 | 78 | 13 | 1 | 401856 |
| 14 TV | 896 | 78 | 13 | 1 | 401856 |
| 9 white | 396 | 109 | 82 | 6 | 78606 |
| 9 TV | 396 | 109 | 82 | 6 | 78606 |
| 10 TV | 480 | 36 | 9 | 1 | 115440 |

Total symmetric matrix entries checked across both variable-map signs and all roots: 2,152,728. Each check uses the exact lower Bernstein bound, not a numerical eigenvalue. Separate direct rational replay performs 12,000 assertions on old distributions and padding identities, five negative entrywise controls and two symbolic identities. constant_exact.py additionally checks 177 exact Bernstein coefficients for strictly positive first variation at the uniform unflipped diagonal baseline against every constant-containing atom type, and five double-constant identities.

## 4. Closure

Start with the normalized subset of pairs having no constants (which obeys F>=0 by the earlier theorem). Add all single-constant pairs one at a time via the proven K>=0. If the initial subset is empty, start with any single-constant pair: its F is zero because one effect is constant and R equals D, with either D=0 or W=D. Then add all double-constant pairs via Section 1. If only double-constant pairs occur, start with any such pair, which has F=0. Every finite distribution over the finite map alphabet is covered, including arbitrary repetitions, arbitrary weights and zero masses. Every independent local stochastic binary channel is a convex mixture of the four deterministic maps (use independent choices for the two local conditional output probabilities); expand each occurrence into weighted deterministic sub-occurrences. Bilinearity of the cross-context probability and linearity of the matched pair probabilities preserve R,D,W exactly under this expansion when the local output randomness is independent on the two sides. This proves the stated stochastic-map extension.

The original uniform unflipped diagonal pairing is tight, so none of these local output maps and arbitrary weighted re-pairings can improve the five support-path harmonic lower roots. This is a redundancy theorem, not a claim that the roots themselves are attainable or that no other witness can improve the actual robustness bounds.

## Reproduction and provenance

Run python verify_constant_cover.py > constant_cover.json (standard library only); python replay_constant_cover.py > replay_constant_cover.json and python constant_exact.py > constant_exact.json (SymPy required, without -O). Complete outputs and source digests accompany this note. The exact certificate was obtained after exploratory numerical search and a failed entrywise positivity approach; the numerical search is not evidence of universal validity. No third-party source data/code redistributed. Inherited literature and proof attribution: Gazi et al., Chaturvedi–Pawłowski, original harmonic proof PR1, unsigned coupling PR14, sign-copy PR16, and preceding exact repeated-copy proof in this PR. Current catalogue checks did not establish a new record or priority. No native receipt, independent human review or full kernel execution has been obtained for these theorems.
