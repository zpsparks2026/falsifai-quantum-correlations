# Critical quantum-information robustness via weighted conditional cross entropy

Zach Sparks — falsIF.ai; GPT-6.2 assisted. 13 December 2026 UTC. Author-side exact conventional computation. Fresh native execution, independent admission, full kernel certification, external human verification, catalogue acceptance and Governor release are not claimed.

## Claim and inherited model

For the fixed 13-input, binary-output spatial quantum box q(00,01,10,11 | i,j) = (delta_ij, 3-delta_ij, 3-delta_ij, 11+delta_ij)/17, maximum context TV <= 1/12800 implies pure Schmidt entropy > 16/5 bits, or mixed bipartite quantum mutual information > 16/5 bits, under precisely the measurement, state and closure scope of the earlier proof. This is not a mixed-state entanglement claim. This improves the previously posted sufficient radius 1/13200 by 33/32, and the original 1/17000 by 85/64. It is not an optimum or a separate record count.

This supplement inherits the exact scalar certificates and physical-to-15-label transfer from the [coupled-budget supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/069e0fbe17272e6a32a0ead67dd5b2e206463545/harmonic-mean-bounds/fixed-box-threshold/critical-information-coupled-budget), including its linked earlier proofs and citations. All previous definitions and assumptions remain unchanged. In particular use the same e=TV upper bound; K=155/169, E=237K, C=288K, BAD=252K, O=22K; r=max(|<R1>|,|<R2>|)/sqrt(e), A the matched-core block difference norm scaled by sqrt(e), b the unmatched-core analogue, hbad the non-core-core erroneous probability, u the unmatched-core erroneous probability. The inherited bounds are

    A²+b² <= EE=min(E,256K-r²),
    hbad/e <= BB=min(BAD,253K-r²),
    hbad/e+A²+b² <= CC=min(C,294K-r²),
    u/e <= (sqrt(156)+b)².

The total mismatch is u+hbad. Nothing here strengthens the dimension radius or resolves the separate exact 1/12000 dimension candidate.

## Outer lower bounds

The coupled maximum residual also bounds the magnitudes of both individual expectations, not merely the upper outer masses. On a parameter cell with r<=rh, the inherited individual outer lower formula is therefore valid with rh sqrt(e) in place of sqrt(Oe). The joint residual expectation has magnitude at most min(sqrt(Oe),2rh sqrt(e)), by the inherited joint inequality and the triangle inequality. The joint lower bound can make this replacement as well. The script uses the resulting lower and upper outer-mass envelopes for the same marginal majorization as in the coupled-budget proof.

## New conditional entropy estimate

Let X,Y denote the 15-label readouts. The 13 core labels are distinguished from the two outer labels. For a fixed row X=x choose a strictly positive reference law Q(y|x), normalized from weights 1 on the matched diagonal, z=1/160 on the 12 wrong core-core possibilities of a core row, and w=1/1536 on every other wrong label. Thus the normalizers for a core and outer row are Nc=1+12z+2w and No=1+14w. Let P be the probability of a core row. Nonnegativity of the classical conditional relative entropy gives

    H(Y|X) <= P log2 Nc + (1-P) log2 No
                + u log2(1/z) + hbad log2(1/w).

This is exact even for zero-probability rows (they contribute zero). Since Nc>No and the two matched outer diagonal masses are included in the outer marginal, P<=1-Lout[2]. The first two terms are bounded above by (1-Lout[2])log2 Nc + Lout[2]log2 No. The same result holds with X and Y swapped; no symmetric physical realization is assumed. The cost constants c,d are positive rational upper brackets on log2(1/z), log2(1/w) respectively, with d>c.

The two simultaneous upper bounds on the remaining cost, divided by e, are

    c(sqrt(156)+b)²+d BB,
    156c+d(CC-A²)+2c sqrt(156)b-(d-c)b².

The second follows by substituting hbad/e <= CC-A²-b², not by spending the full shared error budget independently twice. On each cell use lower endpoint lo<=A; hence b²<=EE-lo². The first expression increases in b>=0. The second, after replacing A² by lo², increases for 0<=b<=sqrt(E), because c sqrt(156)>(d-c)sqrt(E); the verifier proves this inequality with outward root brackets. Evaluate each at b=sqrt(EE-lo²), rounding the positive root terms upward but using the exact square in the negative quadratic term. Take the smaller of the resulting bounds. The conditional cross-entropy upper bound may be intersected with the original Fano upper bound. Both are valid for the same distribution.

The previously verified marginal majorization implies H(Y)>=H(v), with v the sorted concave-hull differences of the conservative prefix bounds. The conditional inequality thus gives I(X:Y)=H(Y)-H(Y|X)>16/5 on every cell. The inherited Holevo/data-processing transfer gives exactly the claimed pure and mixed information conclusions, including their prior scope.

## Exact replay

Run inherited scalar verifiers first as specified in the linked proof, then run `python cross_entropy.py 12800` without -O. The script uses rational arithmetic, certified square-root brackets, and the inherited rigorous integer log enclosure with 18 terms, 109 units total outward error at scale 10^15. The latter follows from the inherited recurrence error bound (<2 integer units in each power, <1 per floored quotient, doubled sum <108, tail <1). The closed interval covering uses width 1/5 in r and 1/50 in A, with exact tests that the final cells cover the feasible range. At e=1/12800, 16,969 cells and 882,503 assertions produce conservative lower information floor 3200842/1000000 bits, worst cell (18,313). A control without the new conditional cross-entropy bound, on a coarser covering, gives 3180851/1000000, which is failure to certify on that covering, not a physical counterexample. Total local assertions including control: 951,840.

SHA-256 cross_entropy.py: 14dfcbb33d70dc7cb6951d6600d8be4ad32d3173d7bd2fd4b0ca06cdf6a143c1
Git blob: 322ed976066dd024c10bd5f759bba9e1213d3090

## Evidence boundaries

Numerical scout selected the rational reference law; it is not used as proof. Weighted scalar-constant scouting was not needed for this result. The inherited mathematical transfer and exact scalar inequalities are relied on, not claimed freshly native-certified. No new native job, spending, independent review, catalogue submission or absolute priority claim. Fresh targeted catalogue searches found no matching Gazi/Feng contribution; the catalogue human review requirement remains. This is a batched improvement of the already-public same-scope result, not an additional distinct record.
