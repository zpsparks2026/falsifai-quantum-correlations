# Coupled spectral budget: supplementary improvement to PR32

December 13, 2026 — Zach Sparks, falsIF.ai, GPT-6.2 assisted. Author-side conventional proof with exact computational verification. No independent human review, fresh native execution, full kernel certification, Governor release, catalogue acceptance or external priority claim.

## Theorem and scope

For the same fixed spatial binary-POVM table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, i,j=1,...,13, maximum context TV <= 1/13200 implies pure-state Schmidt entropy >16/5 bits, or mixed-state bipartite quantum mutual information >16/5 bits, respectively. One fixed state and fixed local measurement families, no free external classical flags. Mixed-state conclusion is not mixed entanglement. Inherit the original-space readout and scope from [PR31](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/12e1c5c5992107cd881b956427a7503d17aad90d/harmonic-mean-bounds/fixed-box-threshold/critical-quantum-nonsignalling-budget), [PR32](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/cab3d3acef41bb85efc67c8aef5de7d1d26593ff/harmonic-mean-bounds/fixed-box-threshold/critical-information-upper-marginals) and the [joint outer supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/4394061a55eff57eec7ace375596e48bb9f1a45a/harmonic-mean-bounds/fixed-box-threshold/critical-information-joint-outer). The sufficient radius improves by 67/66 over 1/13400 (same scope). The dimension and constructive endpoints do not change.

## Coupled polynomial inequalities

Use the notation of PR31, including scalar flags L,H,F, a=F(S)F(T), b0=ST, bad=1-a-H(S)L(T)-L(S)H(T), g, Hh, K=155/169, and R1=x-Hh-H(S)L(T), R2=y-Hh-L(S)H(T). Set
    V=(a-b0)^2(a+b0), Q=a^2+6ab0+b0^2.
On the full square [0,13]^2, the new inequalities are
    bad+R1^2 <= 253g,
    V/Q+R1^2 <= 256g,
    bad+V/Q+R1^2 <= 294g.
At Q=0 use the continuous extension V/Q=0. The identical inequalities with R2 follow by swapping S,T. As in PR31 the rational expression V/Q upper bounds (sqrt(a)-sqrt(b0))^2. In polynomial notation D=(x+y)(2-x-y), G=Dg, Hn=DHh, Rn=xD-Hn-H(S)L(T)D, verify
    253GD-bad D^2-Rn^2 >= 0,
    256GDQ-VD^2-Rn^2 Q >= 0,
    (294GD-bad D^2)Q-VD^2-Rn^2 Q >= 0.
Divide where denominators are positive, then extend to the boundary by continuity. The exact script coupled_scalar.py uses all eight covering triangular maps per inequality, exact binomial substitution into power coefficients, exact rational Bernstein conversion and integer-scaled subdivision as in PR31. The maps cover the entire square, not sampled points. Actual 11344 assertions, 11306 nonnegative coefficients, 24 roots, 38 leaves, 52 nodes, maximum depth 4. Negative controls: replacing 253 by 252 at (59/10,0), 256 by 255 at (127/10,2/5), and 294 by 293 at (63/5,23/100) respectively gives negative polynomials (evaluate poly with region indices determined by whether S,T exceed 1). These are not physical counterexamples.

## Transfer and continuous verification

Let e=1/13200, and write r=max(|<R1>|,|<R2>|)/sqrt(e), where expectation is on the dilated vector of PR31. Cauchy-Schwarz gives <Ri>^2<=<Ri^2>. Since <g> <= Ke, the old and new scalar inequalities give
    r^2 <= 22K,
    hbad/e <= BB=min(252K,253K-r^2),
    A^2+b^2 <= EE=min(237K,256K-r^2),
    hbad/e+A^2+b^2 <= CC=min(288K,294K-r^2).
Here hbad=<bad>, A is the norm of the matched difference blocks divided by sqrt(e), b the corresponding unmatched difference norm, exactly as in PR31. Each of the three coupled bounds holds for either residual, hence also for the one with larger absolute expectation; no simultaneous maximum or independent residual assumption is needed. By the matched 01 and 10 events and J>=0, each matched outer mass is at most 2/17+e+r sqrt(e). Retain all prior individual and joint lower bounds and joint upper bound from the joint outer supplement. The mismatch upper bound now becomes
    delta=e min(BB+(sqrt(156)+b)^2,156+CC+2sqrt(156)b-A^2).
All other core subset inequalities and prefix majorization, Fano, Holevo/data-processing arguments of PR32 and its joint outer supplement are unchanged. The exact verifier covers r in [0,sqrt(22K)] with 23 intervals of width 1/5 and A in [0,sqrt(EE)] with intervals of width 1/50, conservatively using lower r endpoints for BB,EE,CC and upper endpoints for outer mass. It bounds b using the lower A endpoint, and uses outward root brackets in all monotone expressions. Coverage, majorization hull conditions, Fano range, and strict information floor are asserted using rational arithmetic only. The actual 16969 cells cover a superset of the continuous feasible parameter set.

The integer fixed-point log series uses scale 10^15. For z=(y-1)/(y+1) in [0,1/3], recurrent flooring of the scaled powers z^(2j+1) loses strictly fewer than 2 integer units (initial error <1, recurrence error <1+previous/9). Flooring each quotient by 2j+1 loses <1 additional unit. Summing 18 terms and doubling loses <108 units; the omitted positive tail is <1 scaled unit, checked exactly. Thus the integer brackets [2*total,2*total+109] enclose scaled ln(y). Division by the positive ln(2) bracket is outward-rounded, preserving the required lower and upper entropy bounds.

Run without -O, first replay inherited PR31 verify_dimension.py and joint_outer.py, then:
    python coupled_scalar.py
    python coupled_info.py 13200
Actual output of the latter:
    {"cells":16969,"checks":920882,"den":13200,"information_floor_1e6":3201046,"rstep":5,"step":50,"without_coupling_control":{"cells":738,"den":13200,"information_floor_1e6":3192017,"rstep":5,"step":50,"worst_idx":[0,312]},"worst_idx":[21,309]}
Removing coupling at the same radius fails the conservative certificate; this is not a physical counterexample. The 882469 assertions before the negative control and the 11344 scalar assertions are included in the overall local replay counts (total including control 932226).
SHA256 coupled_scalar.py ddc22408cfd33e42877673a4caa244924db4140361cef434b63997520f880a5e
SHA256 coupled_info.py b66bbb6ca67c068d02efb0cf0b5f570dfd94ca128ff53183da6e25562beae9f3

## Attribution and limitations

Inherit Gazi et al. arXiv:2610.41448v1, Chaturvedi–Pawłowski arXiv:2611.21371v1, and the cited PR31/32 work. Current targeted public searches did not recover an exact external same-scope comparator; comparison is to the published earlier PR32 supplement. No external novelty claim. Human verification required by the intended catalogue has not occurred. This author-side supplementary proof is not a separate record or catalogue entry, and does not carry a fresh native validation receipt. No third-party restricted material redistributed. No protected merge or new spending.
