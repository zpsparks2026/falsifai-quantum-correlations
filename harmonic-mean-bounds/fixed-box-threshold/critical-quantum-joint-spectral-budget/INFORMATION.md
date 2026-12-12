# Joint spectral budget: improved information radius

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted. Conventional proof and exact author-side rational interval verification; independent human and native validation pending.

For the same critical 13-input table and fixed-state, fixed-measurement-family spatial binary POVM scope as this package's dimension theorem and PR26, at max-context TV distance epsilon<=1/18300, the entropy of entanglement of any pure realization and the quantum mutual information of any mixed realization (as applicable) exceed 16/5 bits. This strictly improves the previous identical-scope 1/21500 radius by 21500/18300>1.17. No mixed-state entanglement, optimal radius, or catalogue record is claimed.

## Transfer and continuous error allocation

Use (J), the local soft readout, and the original-space compression proved in README.md and frozen PR26. Let e=1/18300, A=sqrt(sum_i a_i²) be the normalized norm of all diagonal core errors, and b the normalized norm of unmatched core errors. Then A²+b²<=238 and the actual mismatch probability m obeys both

    m/e <= 202+(sqrt(156)+b)²,
    m/e <= 449+2sqrt(156)b-A².

These bounds refer to the same actual state, not independent choices of its errors. For fixed A both right-hand sides increase with b>=0, so b may be bounded by sqrt(238-A²). This yields a one-dimensional continuous error allocation without double-counting the coarse error.

For a subset of k core labels, the norm of the associated matched direct block vector is at least sqrt(k(1/17-e)), because each of those k original matched probabilities is at least 1/17-e. Its error norm is at most A sqrt(e). Thus the subset's matched mass is at least L_k=max(0,sqrt(k(1/17-e))-A sqrt(e))². Each of the two outer matched masses is at least U=max(0,2/17-(49/10)sqrt(e)-9e). These bounds apply to both local marginal distributions by summing matched probabilities.

## Exact interval certificate and information transfer

Cover 0<=A<=sqrt(238) by 1543 intervals [lo,hi] of width 1/100 (the last may extend beyond the actual domain). On any intersection, the verifier replaces A by hi in L_k, uses outward rational root enclosures (denominator 10^9), and obtains lower bounds on all subsets. It uses b<=sqrt(238-lo²) and -A²<=-lo² for an upper bound delta on m, namely e times the minimum of the two right-hand sides above with those replacements. Because both bounds increase in b, this is valid throughout the interval.

For 1<=j<=14, the sum of the j largest probabilities of either marginal is at most

    1-min(1, min_{max(0,15-j-13)<=r<=min(2,15-j)} (L_(15-j-r)+r U)),

using the lower bound for the complement with r outer labels. Set the prefix endpoints to 0 and 1. The verifier constructs the upper concave hull of these bounds; its slopes form a probability vector v. Exact checks verify that it has 15 nonnegative sorted entries summing to one, and dominates every prefix. Consequently by majorization and Schur concavity each marginal entropy is at least H(v).

For the compressed auxiliary measurement outcomes X,Y, Fano's inequality gives H(X|Y)<=h_2(m)+m log2(14)<=h_2(delta)+delta log2(14), since the latter function increases up to 14/15 and the verifier establishes delta<14/15. Thus I(X:Y)>=H(v)-h_2(delta)-delta log2(14). Every logarithm is enclosed exactly by power-of-two reduction to [1,2] and the first 18 terms of the positive atanh series with tail <=2 z^37/[37(1-z²)] for z=(y-1)/(y+1); all rounding is outward at denominator 10^12. The verifier's minimum rational lower bound over all intervals exceeds 16/5; its downward floor to six decimal places is 3.201525 bits. This is continuous interval coverage, not a grid evaluation of individual quantum states.

Holevo's bound for the ensemble on one original Schmidt carrier induced by the other party's compressed POVM gives pure-state entanglement entropy >= I(X:Y). Quantum data processing gives original mixed-state bipartite quantum mutual information >= I(X:Y). The purifier is never measured. These standard information inequalities complete the physical transfer, as in PR26.

## Reproduction and status

Run python3 verify_entropy.py, standard-library Fraction only (actual Python 3.13.5). 96345 exact assertions passed, including the 1543-interval proof and a 309-interval negative control at radius 1/18000, where this particular conservative certificate gives a lower floor 3.191873 rather than proving >3.2. That is a failed certificate, not a physical counterexample. Coarser width 1/20 also certifies radius 1/18400. Source SHA256 4b73afb88cf538b71c4be9381f0ff71fb4ecf1176e2725bcd6449db9da81d5ab, output SHA256 723f6263eb4a812ff313e8a28e5e5eb4cb886615070fe224c84e93ce7057bd48. The source adapts the PR26 majorization/logarithm verifier; the new joint error inequality is proved in this package. Same original Gazi and Chaturvedi–Pawłowski attribution and access limitations as README.md; same-scope comparator is PR26. Human review and native certification pending; no Governor release or catalogue submission/acceptance. The dimension theorem and constructive upper bound remain separate.
