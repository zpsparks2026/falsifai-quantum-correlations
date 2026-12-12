# All five Gazi analytic support roots resist arbitrary repeated-copy signed harmonic preprocessing

Zach Sparks — falsIF.ai — December 11, 2026 (Central). GPT-6.2-assisted author-side conventional proof and exact arithmetic. No native matched receipt, independent human verification, full kernel certificate, Governor release, new robustness endpoint, priority or catalogue claim.

## Theorem and scope

For the three optimized Gazi support tables (9-input white noise, 9-input maximum-context TV, 10-input maximum-context TV), at their smaller positive analytic harmonic roots, the harmonic inequality holds for **every** weighted pairing of original inputs, permitting arbitrary independent outcome flips on each occurrence of either input, including conflicting flips of the same original label. Combined with the fixed-14 cases proved in [PR16](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/16) (immutable head c766f57bcf198278e0baa5a584b0bd55296ea19d), this closes the entire five-root repeated-copy refinement family. It does not assert quantum membership of the root tables, arbitrary stochastic preprocessing with constant outputs, higher-degree witnesses or optimal noise thresholds. In particular these are NOT new numerical record endpoints; prior stronger signed-residual bounds remain intact.

Use the notation and exact harmonic residual from PR16, joint pairing note and repeated-copy addendum. For clarity, the tables have common zero marginal m, diagonal 00 mass d, off-diagonal 00 mass e. The base triples (n,d0,m0) are (9,81/721,97/721) and (10,100/964,136/964). White-noise path d=d0+(1/4-d0)v,e=v/4,m=m0+(1/2-m0)v; TV support path d=d0,e=v,m=m0+v/2. The analytic root solves (e+(d-e)/n)(1-2m+2d)-d²=0. The root brackets, in units 10^-8, are [364685,364686], [82815,82816], [141532,141533]. Root existence, uniqueness up to the upper bracket, table constraints and the algebraic identity below are checked exactly.

Let a=2m-1, c=1-4m+4d, b=1-4m+4e, g=c-b. At the root C=(1+c)(1-c+2b+2g/n)=4a². A sign-expanded pair distribution is a probability measure on atoms (i,epsilon,j,eta) with epsilon,eta in {-1,+1}. Let x_i,y_i be the signed row and column marginal vectors. Let p,q,r,s denote respectively same-sign diagonal, opposite-sign diagonal, same-sign offdiagonal, opposite-sign offdiagonal masses, A=p+r,B=q+s, H=c(p-q)+b(r-s), P=|sum(x)+sum(y)|/2, Q=(sum(x)-sum(y))/2, Z=x dot y. Then 0<=P<=A, |Q|<=B, and

    F=16(RW-D²)=(1+H)(1-H+2b(P²-Q²)+2gZ)-C P².

Here D is the matched 00 probability, W the matched agreement, R the independent pair 00 mean. The signed-copy reduction is exact even for conflicting signs, as established in PR16. Since 0<=b<=c<=1, replacing Q² by B² and Z by any valid lower envelope gives a lower bound.

## New deterministic envelopes

For the same-sign pairs, let x+,y+ denote the nonnegative row/column marginals of ++ atoms, and x-,y- those of -- atoms. Global reversal of both sides leaves the residual and Z unchanged, so choose orientation such that the minus mass M=(A-P)/2, plus mass A-M. Write T=2M=A-P, p+ and p- for their diagonal masses, r+ and r- for their offdiagonal masses. Let d_i+ be the ++ diagonal masses. The AA signed overlap is x+·y+ + x-·y- - x+·y- - x-·y+. Cross overlap between the A and B parts and within B is at least -J, where J=qr+sA+(B²+q²)/2 (the PR16 repeated-copy E5 argument, using the [sharp unsigned overlap upper bound](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/14)). This remains true at A=0 or B=0.

**E8 (diagonal maximum completion).** Each positive marginal component is at most max_i d_i+ + r+. Hence the negative AA cross sum is at most 2M(max_i d_i+ + r+). Positive AA overlap is at least sum_i(d_i+)²; omit the nonnegative minus-minus overlap. Pick an index attaining the maximum, complete the square, and apply Cauchy:
sum_i(d_i+)² - 2M max_i d_i+ >= (p+ - M)²/n - M².
Since p+>=p-M, the square is at least (p-T)_+². This in turn is at least p²-2pT, even when p<T. Using r+<=r yields the lower envelope

    E8: Z >= (p²-2pT)/n - T²/4 - rT - J.

**E9 (total cross cap).** Each of the two negative AA cross overlaps is at most M(A-M), since its nonnegative vector entries sum to the respective masses. Positive overlap is nonnegative. Thus

    E9: Z >= -2M(A-M)-J = -(A²-P²)/2-J.

**E10 (different diagonal classes cannot both reverse-match).** For a ++ atom (i,j) and -- atom (u,v), the negative AA cross sum per product of masses is 1_{i=v}+1_{j=u}. This is at most 2, and at most 1 if exactly one of the atoms is diagonal, because both equalities would force the same diagonal status. Consequently the negative AA cross sum is at most 2M(A-M)-p+ r- - r+ p-. Moreover, x+·y+ + x-·y- >= ((p+)²+(p-)²)/n >= p²/(2n). Since p+>=p-M and r+>=r-M, we have p+ r- + r+ p- >= M(min(p,r)-M) (also valid when the right side is negative). This gives

    E10: Z >= p²/(2n)-2M(A-M)+M(min(p,r)-M)-J.

These arguments do not assume that the same original setting has consistent signs on all occurrences. They use only nonnegative masses, finite vector arithmetic, and the already proved unsigned bound. The replay checks them on 9,000 exact integer signed couplings, including n=14 as a control, but the inequalities above supply the universal proof.

## Exhaustive polynomial cover

Use also the two earlier copy-valid bounds from PR16:
    E1 = P²/n - q² - (3/2)q(r+s) - (r+s)²/2;
    E5 = p²/(n-2) -(A²-P²)-J, when r>=2p/(n-2).

Put k=r/A, l=T/A if A>0, and choose arbitrary k,l in [0,1] at A=0. Then p=(1-k)A,r=kA,T=lA,P=(1-l)A. Let I=A+q+s (equal to 1 on the probability simplex). For any valid envelope E, the homogeneous cubic

    G_E=(I+H)(I²-HI+2b(P²-B²)+2gE)-C P² I

bounds F below at I=1. All ten possible degree-three monomials in A,q,s are nonnegative on the simplex. Their coefficients are polynomials of degrees at most (3,2,3) in (k,l,v), as verified by the exact script. If every coefficient polynomial is nonnegative on a rectangular parameter cell, then G_E>=0 there. Convex combinations of valid envelopes remain valid. E5 is used only at k>=2/n; E10 uses r in its min at k<=1/2 and p at k>=1/2. Thus initial boxes partition [0,1]² at k=2/n,1/2 with l in [0,1]. The full rational root bracket is included in every box.

For a power x^j on interval [L,U], its Bernstein coefficient i in elevated degree d is sum_{h<=min(i,j)} binom(j,h)binom(i,h)/binom(d,h) L^(j-h)(U-L)^h. Apply this in each variable (tensor product). All basis functions are nonnegative and sum to one. Exact rational tensor coefficients are calculated in verify_expanded.py. When a candidate does not certify a box, the longest side in k,l is bisected; the de Casteljau averaging scheme gives exact Bernstein coefficients on the two closed halves. Every internal node is replaced by both children and every accepted leaf checks every coefficient, including zeros. If any leaf remains uncovered at depth 18, the script raises instead of issuing a result. This is exhaustive parameter coverage, not sampling. The noise coordinate is never approximated by a midpoint. Three negative controls require the E1-only relaxation to fail at an exact point, and 100 direct tensor/subdivision equality checks supplement the exact proof.

The final exact run covers all three parameter squares:
| n | metric | accepted cells | visited cells | maximum depth | accepted Bernstein coefficients |
|---|---|---:|---:|---:|---:|
| 9 | white | 57 | 111 | 16 | 27360 |
| 9 | TV | 79 | 155 | 18 | 37920 |
| 10 | TV | 8 | 13 | 3 | 3840 |
| total | | 144 | 279 | | 69120 |

The uniform positive diagonal coupling gives equality at the root. Thus every member of the enlarged harmonic family is satisfied at each root and cannot itself strengthen the corresponding analytic lower endpoint along the specified support path. This is not a statement that the underlying tables are quantum.

## Reproduction, failure and provenance

Run Python 3 with SymPy (without -O): python verify_expanded.py > result.json; python replay_expanded.py > replay.json. Exact source blobs and raw output digests in RESULTS.md. The full generated result.json is also preserved as gzip+base64 text; unpack with Python's gzip.decompress(base64.b64decode(...)). The initial version without E1/E8 mixtures certified 9 white but failed on a small 9-TV rectangle at maximum depth; this was a failure of the proposed coefficient cover, not a counterexample to the theorem. The extra convex mixtures repair that gap. The final result includes 69,120 accepted Bernstein coefficients plus 27,001 replay assertions and 100 tensor controls, not counting the root constraints and three E1-only negative controls. No sampled assertion supplies a universal quantifier.

Attribution: Gazi et al. arXiv:2610.41448v1, Chaturvedi–Pawłowski arXiv:2611.21371v1, PR1 original harmonic argument, PR14 unsigned coupling lemma, PR16 sign-expanded reduction and fixed-14 proof. These are pinned inherited sources; current targeted catalogue searches found no Gazi/Feng quantum matching PR, not an exhaustive priority audit. No third-party data/code redistributed. Native execution has not occurred for this candidate; no independently admitted Lean/Nanoda or Governor release. The public package is an owner-authorized conventional proof with honest scope, not a claimed catalogue record.
