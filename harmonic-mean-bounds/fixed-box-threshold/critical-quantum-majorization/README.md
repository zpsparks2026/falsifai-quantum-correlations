# Stronger quantum resource stability by subset majorization and orthogonal error accounting

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted conventional proof and author-side exact rational arithmetic. Scoped sufficient-bound improvement; not optimal, a world record, independent certification or Governor release.

For the fixed critical 13-input Gazi box q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17 and any spatial quantum binary POVM realization p under a single fixed state/measurement-family convention (no free external shared flag), let epsilon be max-context TV distance from q. Then:

* epsilon <= 1/79000 implies local dimension >=15 on each side and pure-state Schmidt rank >=15.
* epsilon <= 1/110000 implies pure-state entanglement entropy and arbitrary mixed-state quantum mutual information, as applicable, >16/5 bits.

Relative to the same-scope PR23 radii 1/112000 and 1/2560000 these are factors 112/79 and 256/11 respectively. This is a stronger sufficient radius, not the maximal radius. The stronger classical bounds in PR22 remain unchanged; mixed-state mutual information is not mixed-state entanglement.

## 1. Exact inherited interface

Use the complete local spectral readout from [PR23, frozen source](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/050d305d3ad184b79d977e8fa6755f5ca52a6c81/harmonic-mean-bounds/fixed-box-threshold/critical-quantum-coarse-spectral/README.md), including its rational interval certificate and dilation/compression. This is the same fixed-state model, not a new premise about the measurements. The readout produces labels 1,...,13,U,V on both sides. Write R for the joint law, K for the direct core vector map (P_i Q_j psi) and K' for its band-normalized version. The verified conventional inequalities inherited from that manuscript are:

    ||(K'-K)psi||^2 <= 700 epsilon.
    Sum of direct off-diagonal core squared norms <=156 epsilon.
    Mass of invalid coarse pairs <=1200 epsilon.
    R(U,U), R(V,V) >= 2/17 - 22 sqrt(epsilon) -257 epsilon.
    Direct core diagonal squared norms >=1/17-epsilon each.
    Total mismatch Pr(X != Y) <=2800 epsilon.

Here P_i,Q_j are the dilated projections and psi is the purified state, with the environment unmeasured. The spectral proof uses cross-party commutation, not same-party commutation. Compress the two auxiliary POVMs to the original local spaces; every readout probability is preserved. All subsequent arguments refer to this readout and hence to original local dimensions, not dilation dimensions.

## 2. Dimension with a shared error budget

For epsilon>0 and a selected core label i, let a be the norm of the (i,i) block of (K'-K)psi divided by sqrt(epsilon), and b the norm of the off-diagonal core blocks divided by sqrt(epsilon). These blocks are orthogonal in the direct sum, so a,b>=0 and a^2+b^2<=700. The matched amplitude for i is at least sqrt(1/17-epsilon)-a sqrt(epsilon). The total mismatch is at most epsilon [1200+(sqrt(156)+b)^2], including all invalid coarse pairs.

For 0<=b<=sqrt(700)<27, we have

    sqrt(1200+(sqrt(156)+b)^2) <= sqrt(1200+(13+b)^2)
                                  <=37+3b/5.

The last inequality follows by squaring: the difference is b(92/5-16b/25)>=0. Hence a+sqrt(1200+(sqrt(156)+b)^2) <=37+a+3b/5 <=37+sqrt(952)<68, by Cauchy-Schwarz. At epsilon<=1/79000, sqrt(1/(17epsilon)-1)>68. Each matched core mass therefore strictly exceeds the total mismatch. Each outer matched mass also strictly exceeds the total mismatch, by 22/281+3057/79000<2/17 and 281^2<=79000. At epsilon=0 all matched masses are positive and mismatch is zero.

For completeness, conditional on each Bob label j, the failure of Alice to return j is the off-diagonal column mass divided by Bob's marginal. Each marginal is at least its matched mass and exceeds total mismatch (at zero mismatch it is positive). Summing the 15 conditional failure probabilities gives strictly less than one, or zero if mismatch is zero. The 15 conditional Alice states are normalized positive trace-one matrices in a finite-dimensional realization. For compressed Alice POVM effects M_j, Tr(M_j sigma_j)<=Tr(M_j), because sigma_j<=I. Summing gives d_A=Sum Tr(M_j)>14. Reverse the roles to get d_B>=15. For pure finite Schmidt rank restrict to the Schmidt supports before dilation; infinite dimension/rank is immediate. Thus no ancillary dimension is counted.

## 3. Subset majorization instead of an indiscriminate TV entropy penalty

Fix e=1/110000 and consider any epsilon<=e. Put

    L_m = max(0, sqrt(m(1/17-e))-sqrt(700e))^2, m=0,...,13,
    U = max(0, 2/17-22 sqrt(e)-257e).

For any subset of m core labels the norm of its matched blocks of K psi is at least sqrt(m(1/17-e)); the norm of the restricted difference map is at most sqrt(700e). Reverse triangle inequality and nonnegativity give sum of their matched masses >=L_m. Each omitted outer label contributes matched mass >=U. In either local marginal the mass of a subset is at least its matched mass. Thus for any k=1,...,14, the sum of the k largest marginal entries is bounded by

    B_k=1-min { L_(15-k-r)+r U :
                    max(0,15-k-13)<=r<=min(2,15-k) }.

This is an exhaustive count of possible outer-label counts in the complement, not a sampling estimate. Set B_0=0 and B_15=1. The verifier constructs rational conservative replacements: square-root lower bounds for positive core terms and upper bounds for subtracted roots, with outward rounding at denominator 10^9. The resulting rational prefix bounds are >=B_k (if the complement bound is capped by one, it remains a valid lower bound). The upper concave hull of these prefix bounds gives a decreasing nonnegative 15-entry probability vector v via its slopes. The program explicitly checks sortedness, nonnegativity, normalization and all 15 prefix inequalities. Consequently v majorizes either marginal, and Schur concavity of Shannon entropy yields H(X), H(Y)>=H(v).

Fano with 15 possible labels gives H(X|Y)<=h_2(d)+d log2(14), where d=2800e; this follows by conditioning on the mismatch indicator. The error expression is increasing up to 14/15, so the use of the upper error bound is justified. The verifier encloses each logarithm by power-of-two reduction to y in [1,2], followed by ln(y)=2 sum_{j>=0} z^(2j+1)/(2j+1), z=(y-1)/(y+1). With 18 terms the residual lies between zero and 2 z^37/[37(1-z^2)]. It divides by outward-enclosed ln(2), rounds outwards at denominator 10^12 and performs all other calculations exactly. It establishes H(v)>3.472051 bits (rounded down to six decimals), Fano penalty <0.267972 bits (rounded up), and the resulting certified rational lower bound on mutual information exceeds 3.204079 bits, in particular >16/5. The alternative denominator 108000 fails this conservative lower-bound certificate; it is not a counterexample to the desired theorem or proof of optimality.

For a pure bipartite state, measurement on one side prepares an ensemble on the other whose mean is the original reduced state; Holevo bounds the classical mutual information of the two compressed measurements by that reduced state's von Neumann entropy. For a mixed state, data processing under the two local measurements bounds the same classical mutual information by the original quantum mutual information. The environment is unmeasured. These are the same information-resource transfers as PR19 and PR23. This proves the entropy result.

## 4. Reproduction and disclosure

Run node verify.cjs (BigInt, no dependencies). The program checks rational square-root enclosures, majorization prefixes, exact logarithmic tail bounds and scalar dimension inequalities, with 147 assertions including one failed-strengthening control. An initial recursive gcd implementation exhausted the JS call stack on large exact log fractions; iterative gcd and outward rational rounding resolved it. No finite sampling is substituted for the mathematical transfer. The verifier is author-side, not an independently run or native kernel certificate. It relies on the pinned PR23 interval certificate and universal proof, which are not re-run by this additional script.

Attribution: R. Gazi et al., [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1), Oct 30 2026; A. Chaturvedi and M. Pawlowski, [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), Nov 16 2026; PR1 for the fixed-box threshold and PR23 for same-scope spectral readout. Both primary HTML requests failed in this invocation, though the Gazi abstract mirror was accessible and PR1 and PR23 were read at exact commits. Prior exact literature comparison is unchanged: Gazi attainment through 13, Chaturvedi–Pawlowski exclusion from 16, additional exclusions 14 and 15 in PR1. No new novelty claim. Fresh teorth/optimizationproblems CONTRIBUTING.md and Gazi/kelvinfkr PR searches revealed no same-scope submission; the catalogue requires human verification of AI-provided material and this review is author-side GPT. No catalogue eligibility/acceptance asserted. Full independent admission, matched falsIF.ai Lean/Nanoda execution and human review remain pending. No third-party code or restricted data reproduced. Human-authorized scoped public disclosure only.
