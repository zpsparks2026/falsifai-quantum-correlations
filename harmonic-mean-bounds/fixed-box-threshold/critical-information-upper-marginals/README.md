# Improved critical Gazi quantum information robustness via two-sided marginal majorization

December 13, 2026 — Zach Sparks, falsIF.ai, GPT-6.2 assisted. Conventional mathematical proof with exact rational arithmetic, author-side local replay. Independent human verification, native admission, and full kernel certification pending; no Governor release, catalogue acceptance, or absolute priority claim.

## Result and exact scope

For the fixed spatial binary-POVM table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, i,j=1,...,13, use the maximum total variation distance over the 169 contexts. With one fixed state and fixed measurement families, without external free classical flags, TV <= 1/13600 implies pure-state entanglement entropy >16/5 bits, or mixed-state bipartite quantum mutual information >16/5 bits, respectively. The latter is not a claim of mixed-state entanglement. For infinite-dimensional states the same measurement/data-processing argument applies with extended quantum relative entropy and entropy, including infinite values. This improves the already-public same-scope sufficient radius 1/17000 by the exact factor 5/4, without changing the dimension bound or the rank-14 constructive endpoint.

## Complete transfer of the new ingredient

Inherit the readout, its scalar certificates and mathematical transfer from PR31 at [immutable commit 12e1c5c5992107cd881b956427a7503d17aad90d](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/12e1c5c5992107cd881b956427a7503d17aad90d/harmonic-mean-bounds/fixed-box-threshold/critical-quantum-nonsignalling-budget). Sections 1–3 therein give a 15-outcome joint distribution obtained by POVMs compressed to the original spaces, matched diagonal masses d_i, total mismatch m, core difference norms a_i sqrt(e), A^2=sum a_i^2, and unmatched difference norm b sqrt(e). Here e bounds TV. Let K=155/169, E=237K, C=288K, BAD=252K, O=22K. Those sections prove A^2+b^2<=E and

m <= e min(BAD+(sqrt(156)+b)^2, 156+C+2 sqrt(156)b-A^2).

For any subset of j core labels, its original matched block vector has squared norm between j(1/17-e) and j(1/17+e) by TV. The norm of its block difference is <=A sqrt(e) by orthogonal direct-sum accounting. Both triangle and reverse triangle inequalities therefore give lower and upper bounds on the sum of the j auxiliary matched masses:

L_j=max(0,sqrt(j(1/17-e))-A sqrt(e))^2,
U_j=(sqrt(j(1/17+e))+A sqrt(e))^2 for j>0; L_0=U_0=0.

The inherited outer lower bound is L_o=max(0,2/17-sqrt(Oe)-(1+K*169/24)e). The NEW outer upper bound is U_o=2/17+e+sqrt(Oe). Indeed the mean matched 01 is <x-Hh>+<J> in PR31 notation, is within e of 2/17, and J>=0. The scalar outer inequality gives |<x-Hh-H(S)L(T)>|<=sqrt(Oe) by Cauchy–Schwarz. Thus the matched outer mass <H(S)L(T)> <=2/17+e+sqrt(Oe). Interchanging the parties gives the other outer bound. These statements do not require physical symmetrization.

For either marginal, the mass of any subset of k readout labels is the matched mass on those labels plus off-diagonal mass no greater than m (count m only once). Its complement has at least its own matched mass. Consequently every sum of the k largest marginal probabilities, 1<=k<=14, is bounded by the minimum of:

1. 1-min(1,min_r[L_(15-k-r)+r L_o]), max(0,15-k-13)<=r<=min(2,15-k).
2. m+max_r[U_(k-r)+r U_o], max(0,k-13)<=r<=min(2,k).

No simultaneous attainment of these inequalities is asserted. The first is the inherited complement bound; the second is the new upper-subset bound. For k=0,15 use exact endpoints 0,1. Construct the least concave upper hull of these prefix bounds, as in PR31, and take its 15 successive slopes v. Each interval's exact verification checks that v is nonnegative, nonincreasing, normalized and all prefixes dominate the displayed bounds. Thus v majorizes either marginal and H(X),H(Y)>=H(v) by Schur concavity. If delta upper bounds m and delta<14/15, Fano with the estimate X=Y gives

I(X:Y)>=H(v)-h2(delta)-delta log2(14).

For pure states the Holevo bound on the ensemble induced by one local POVM gives I(X:Y)<=the original Schmidt entropy. For general bipartite mixed states, quantum mutual information is defined by relative entropy and local measurement data processing gives I(X:Y)<=I_quantum. Both are statements about the original state, not the dilated readout state.

## Continuous coverage and exact replay

Take e=1/13600 and cover A in [0,sqrt(E)] with intervals [j/100,(j+1)/100], 1475 intervals. For upper subset bounds use A<=hi and outward upper square-root brackets; for lower bounds also use A<=hi, subtract an outward upper sqrt(e), and use lower brackets on the first square root. Use b<=sqrt(E-lo^2), -A^2<=-lo^2, clipping the last interval implicitly. The inherited logarithm series, positive tail bound, and rational outward rounding are implemented in verify_information_upper.py with integer fractions only. The finite loop establishes a lower bound on each entire continuous interval, not a sampled numerical test. The code asserts the majorization hull and coverage, checks delta is in the monotonic Fano range, and certifies the minimum exceeds 16/5. The computed conservative global floor is 3201193/1000000 bits (worst interval index 860).

Actual Python 3.13.5 author-side run, no -O, 107480 exact assertions:
```
{"checks": 107480, "den": 13600, "information_floor_1e6": 3201193, "intervals": 1475, "negative_control": {"den": 13000, "information_floor_1e6": 3176243, "intervals": 295, "step": 20, "worst_interval_index": 172}, "step": 100, "without_upper_control": {"den": 13600, "information_floor_1e6": 3080130, "intervals": 295, "step": 20, "worst_interval_index": 249}, "worst_interval_index": 860}
```
The first negative control fails to certify the stronger radius 1/13000 with the conservative interval method; the second removes the new upper-subset bound and fails at 1/13600. These are failures of certificates, not physical counterexamples. To reproduce, first replay PR31 verify_dimension.py to check the four continuous scalar inequalities, then run python verify_information_upper.py (standard library only). Exact local source SHA256 699d00204e1d4c2569d044ea872c13efdfa9d0972b034617279ae6377c9dcf5b; committed code blob e3b52ec125071a159c1f475db99d9555908388bc, 2877 bytes, readback matches submitted source.

## Attribution and disclosure

Inherits PR31's harmonic and nonsignalling spectral readout and its predecessors PR26, PR28, PR29; primary context Gazi et al., arXiv:2610.41448v1, and Chaturvedi–Pawłowski, arXiv:2611.21371v1, previously retrieved by the campaign. Fresh Gazi abstract and targeted catalogue searches on December 13 found no matching same-scope external resource-radius entry or Feng contribution; not an exhaustive literature audit or claim of external world record. The new contribution is the two-sided subset mass majorization bound and exact replay at 1/13600. Author-side local computation, no fresh substantive native receipt or independent validation; existing native proof observations do not establish this new information theorem. The third-party catalogue requires AI-assisted claims to be reviewed and verified by a human contributor before submission; no such attestation is yet evidenced. No catalogue submission or acceptance asserted. No third-party restricted material redistributed. No protected merge or new expenditure.
