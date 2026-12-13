# Critical information robustness: category-restricted marginal prefixes

Zach Sparks — falsIF.ai; GPT-6.2 assisted. 13 December 2026 UTC. Author-side conventional mathematical proof and exact computational certificate. No fresh native execution, independent admission, full kernel certification, Governor release, human catalogue verification, acceptance or external priority claim.

## Theorem

For the fixed 13-input spatial binary-POVM correlation q(00,01,10,11 | i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, maximum context TV <= 1/11800 implies pure-state Schmidt entropy >16/5 bits or mixed-state bipartite quantum mutual information >16/5 bits, respectively. The same one fixed state and fixed local measurement families, original-space auxiliary readout and no external free classical flag scope as in the [previous supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/668b96d3c4a0aa0a07e819d9773b439a366ae9b5/harmonic-mean-bounds/fixed-box-threshold/critical-information-cross-entropy) and its pinned antecedents apply. No mixed-state entanglement claim. This is a sufficient radius, not an optimum. It improves the previous 1/12800 by 64/59 and the original 1/17000 by 85/59. It does not improve the separate dimension radius.

## Exact strengthening of marginal prefix bound

Retain the 15-label readout, with 13 core and two outer labels. Let d_i=p(i,i), u=sum of all off-diagonal core-core probabilities, and hbad=sum of all other off-diagonal probabilities, so total mismatch is u+hbad. In particular hbad is the inherited bad coarse-pair probability: both matched outer pairs and all core-core pairs are excluded from its defining event. In either marginal, for any subset T containing k labels of which r are outer, its probability is the sum of its matched masses and the off-diagonal mass entering those labels (or leaving, for the other marginal). When k=r, every one of those off-diagonal terms belongs to hbad, because it has an outer endpoint. Consequently the additive mismatch bound in the upper subset estimate may be replaced by an upper bound on hbad for k=r. This is valid without symmetry, independence, or assumptions about which labels are the largest.

On each inherited (r-residual,A) parameter cell with lower A endpoint lo, write EE,BB,CC as in the cross-entropy supplement. From hbad/e<=BB and hbad/e+A²+b²<=CC, we have hbad<=e min(BB,CC-lo²). Intersect with the existing total mismatch upper bound delta. Denote the result by D_outer. The updated conservative top-k marginal prefix bound is

    max_{max(0,k-13)<=r<=min(2,k)}
        min(1, D(k,r)+Ucore[k-r]+Uout[r],
               1-Lcore[13-k+r]-Lout[2-r]),

where D(k,r)=D_outer for k=r, delta otherwise. Here r inside the maximum counts outer labels, not the residual parameter. All other matched subset envelopes, shared mismatch budgets and parameter cell coverage are unchanged. In particular the complement bound uses only matched mass lower bounds and does not assume that either direction of mismatch vanishes. For k=0,15 use the exact endpoints 0,1. The concave upper hull of these prefixes majorizes either marginal. Schur concavity, the inherited weighted conditional cross-entropy bound intersected with Fano, and Holevo/data processing give the asserted information lower bound. All continuous scalar inequalities and mathematical transfer are inherited from PR31 and its subsequent supplements; no new scalar premise or physical restriction is introduced.

## Exact replay

Replay the pinned predecessor scalar verifiers as specified in the linked cross-entropy supplement and its antecedents. Then run `python outer_only.py 11800` without -O. The original cross_entropy.py blob 322ed976066dd024c10bd5f759bba9e1213d3090 was reconstructed locally byte-identically before the patch. The new script changes only the subset-specific mismatch budget, adds an exact consistency check on it and runs the new endpoint and control. All rational arithmetic, outward square root/log brackets, concave hull checks and continuous cell coverage are retained. The 16,969 cells and 899,472 exact assertions give strict floor 3200039/1000000 bits at denominator 11800, worst cell (12,188). A coarse covering with the new category restriction removed gives floor 3151347/1000000, failing to certify 16/5; this is a negative certificate control, not a physical counterexample. Total assertions 970,141. Raw output is committed.

SHA256 outer_only.py: e1b4920cef2d7bf6e74dad0b5c200e6b51bbcdfe77d23acb3f56111c5730e425
Git blob: de61b999fefbefb7b567dd07d425928970c8862a
SHA256 outer_only_output.jsonl: 9aa5ff339cb38f793ead7feab05723b76e2da9552e1ee2c182c9979d00bd00a6

## Provenance and limitations

Inherit the primary context of Gazi et al. arXiv:2610.41448v1 and Chaturvedi–Pawłowski arXiv:2611.21371v1 and the previous linked proofs. Targeted current catalogue searches for Gazi and Feng quantum correlation contributions returned no matching PR; no comprehensive external priority assertion. Numerical adaptive reference and diagonal quadratic entropy scouts were not used as proof. Local exact computation only; no new native receipt or independent human review. Batched as a supplement to public PR32, not a separate numerical record count. No new paid resources or protected-branch changes.
