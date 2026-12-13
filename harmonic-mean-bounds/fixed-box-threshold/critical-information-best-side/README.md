# Critical information robustness: choose the better marginal and count restricted core errors

Zach Sparks — falsIF.ai; GPT-6.2 assisted. 13 December 2026 UTC. Author-side exact conventional proof. No fresh native execution, independent admission, full kernel certification, Governor release, independent human verification or catalogue acceptance.

## Theorem

For the identical fixed spatial 13-input binary-POVM table q(00,01,10,11 | i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, maximum context TV <= 1/11550 implies pure-state Schmidt entropy >16/5 bits or mixed-state bipartite quantum mutual information >16/5 bits, respectively. One fixed state and fixed local measurement families, original-space readout and no external free classical flags, as in the [1/11800 predecessor](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/4b6288081a03a27440b38d20ba59b8bc1daa0296/harmonic-mean-bounds/fixed-box-threshold/critical-information-outer-only) and its linked antecedents. No mixed-state entanglement assertion. Improvement factors 236/231 over 1/11800 and 340/231 over 1/17000. This is an information-only sufficient radius, not an optimum or a dimension-radius improvement.

## 1. Additional scalar inequality on the entire square

Use the inherited PR31/32 notation: Hs=H(S), Ls=L(S), Ht=H(T), Lt=L(T), a=F(S)F(T), b0=ST, bad=1-a-Hs Lt-Ls Ht, R1=x-Hh-Hs Lt, R2=y-Hh-Ls Ht, V=(a-b0)^2(a+b0), Q=a^2+6ab0+b0^2, D=(x+y)(2-x-y), G=Dg, Hn=DHh. Put oo=Hs Ht+Ls Lt. Then
    bad+oo+V/Q+2R1^2 <=339g.
At Q=0 use the continuous zero extension of V/Q, as before. The polynomial
    (339 G D-(bad+oo)D^2)Q-V D^2-2(xD-Hn-Hs Lt D)^2 Q
is nonnegative. Eight closed triangular parametrizations of the four rectangles, exactly as in PR31 and the coupled-budget supplement, give 2918 nonnegative Bernstein coefficients without subdivision (eight roots, eight leaves). Divide by D^2 Q on the dense positive interior and extend by continuity. The swapped R2 inequality follows by interchanging S,T. The verifier also rejects constant 337 at S=T=1/10000, with D,Q positive; this is a scalar negative control, not a physical counterexample. Actual 2927 assertions. The coefficient proof is executable in SymPy with exact rational arithmetic.

## 2. Choosing one marginal for the entropy estimate

Let M_X be the total off-diagonal mass whose X endpoint is outer, and M_Y the corresponding mass whose Y endpoint is outer. In the inherited 15-label readout, every core-core off-diagonal event contributes zero to M_X+M_Y; each core-outer event contributes one; each outer-outer off-diagonal event contributes two. Thus
    M_X+M_Y = hbad+<oo>.
Here oo is precisely the two wrong outer-outer pairs because Bob's outer flags are swapped. Choose the marginal Z with smaller total outer mismatch; the choice is for the entire distribution, not a different marginal per subset. Since I(X:Y)=H(X)-H(X|Y)=H(Y)-H(Y|X), and the weighted cross-entropy/Fano upper bound holds in either direction, we may use H(Z) in the lower information bound.

Taking the expectation of the scalar inequality, using <g><=Ke, V/Q >= (sqrt(a)-sqrt(b0))^2 and the norm decomposition in PR31, and Cauchy-Schwarz <Ri^2>>=<Ri>^2, gives
    (M_X+M_Y)/e+A^2+b^2+2r^2<=339K
for r=max(|<R1>|,|<R2>|)/sqrt(e). Therefore the chosen marginal has total outer mismatch/e at most
    min(BB, CC-A^2-b^2, (339K-A^2-b^2-2r^2)/2).
This strengthens the bound on *every* outer-only subset of that single marginal, not on both marginals individually.

## 3. Restricted core mismatch count

For a subset of k labels containing r0 outer labels, write j=k-r0. In either direction of conditioning, the original unmatched core block vector restricted to j selected core endpoints has exactly 12j possible ordered pairs, each with original 00 probability <=e. Its norm is <=sqrt(12j e), and its modified-minus-original restricted difference norm is <=b sqrt(e), since restriction to selected direct-sum blocks is contractive. The other off-diagonal mass entering the subset is at most hbad. Thus for j>0 the subset's off-diagonal mass/e is bounded by both
    BB+(sqrt(12j)+b)^2,
    12j+CC+2sqrt(12j)b-A^2.
The second uses the full coupled hbad/e+A^2+b^2<=CC, so it does not spend b^2 twice. Intersect with the total mismatch upper bound. For j=0 use the chosen-marginal outer bound in Section 2 instead. Insert these bounds in the predecessor prefix formula in place of its old additive mismatch bounds; retain the same complement matched lower bounds, take the max over r0, and the concave upper hull. This bounds H(Z) below by the entropy of the hull slopes. The preceding conditional cross entropy (intersected with Fano) and original-state Holevo/data-processing transfer remain valid unchanged.

## 4. Continuous exact verification

In each closed residual/A cell of widths 1/5 and 1/30, let lo denote the lower A endpoint and Bmax=EE-lo^2. Split b^2 in two closed intervals [0,Bmax/2] and [Bmax/2,Bmax], covering the entire feasible range. Use the lower b^2 endpoint in decreasing outer budgets and upper b^2 endpoint for the increasing mismatch bounds, with outward root brackets. The weighted conditional cost is increasing in b on the full interval as in the cross-entropy supplement, so use the upper endpoint for that expression and its exact square in the negative term. The cell inequalities are conservative even if the interval extends beyond feasibility. The program verifies all root brackets, hull dominance, exact range constraints and strict floor with rational arithmetic. Inherit the integer outward logarithm proof from the cross-entropy supplement. Run inherited scalar verifiers first, then
    python best_side_scalar.py
    python best_side_info.py 11550
without -O. Actual 20374 parameter cells, 1120699 interval assertions and conservative information floor 3200371/1000000 bits, worst cell (11,91,1). Disabling the new subset bounds on a coarse cover yields 3138677/1000000 and fails to certify, not a physical counterexample. Total 1194046 interval checks including negative control; 2927 new scalar checks, total 1196973. Raw outputs included.

SHA256 best_side_scalar.py: bdf9b00c9094dd752cc151b0898a9cf76e90d44260847e7d240d6e43ca9a291c
SHA256 best_side_info.py: 0c00929b3f2ae2868550aa4a5e16edfad1834dbc2952f45de23a80eeb375f891
The source bytes were constructed from verified pinned predecessor blobs 03cd72db7ec2a956d3d9b15ce67c0c89aad76e73 and de61b999fefbefb7b567dd07d425928970c8862a.

## Attribution and limits

Inherit Gazi et al. arXiv:2610.41448v1 and Chaturvedi–Pawłowski arXiv:2611.21371v1 and the linked prior derivations. Targeted same-scope Gazi/Feng catalogue PR queries returned no matching contribution; no absolute priority or novelty claim. Numerical scouts were used only to select rational parameters; the proof is the exact covering. No new native receipt, human verification, catalogue submission, new record count, protected merge or expenditure. Batched into the existing PR32 discussion. The separate 1/12000 dimension candidate is not resolved by this information proof.
