# Joint arbitrary input pairing and setting-dependent output flips: exact harmonic redundancy at five Gazi support roots

Zach Sparks — falsIF.ai — December 11, 2026 (Central). GPT-6.2-assisted author-side conventional argument and exact rational computation. No independent human verification, matched native validation, full kernel certificate, Governor release, new robustness endpoint, catalogue record or novelty claim.

## Theorem and exact scope

For each of the five balanced, permutation-invariant binary nonsignaling support tables at the smaller positive analytic robustness root of the uniform harmonic bound (fixed 14 white and maximum-context TV, optimized 9 white and TV, optimized 10 TV), the harmonic inequality holds after **simultaneously** performing arbitrary probability-weighted pairings of the original settings and arbitrary independent outcome flips at each original setting. Thus no stronger lower bound at these roots can be obtained by this family, even jointly. The original uniform identity-paired instance is included and is tight. This says nothing about quantum membership of the support tables, different outcome flips for different copies of a repeated original setting, stochastic local preprocessing, other tables, higher-degree witnesses or the five exact robustness optima.

The table data are (n,d0,m0,metric)=(14,1/17,3/17,white/TV), (9,81/721,97/721,white/TV), (10,100/964,136/964,TV). Write d,e,m for diagonal/offdiagonal 00 probabilities and common zero marginal. For white noise v, d=d0+(1/4-d0)v, e=v/4, m=m0+(1/2-m0)v; for the TV dual support table d=d0,e=v,m=m0+v/2. The root is the smaller positive solution of (e+(d-e)/n)(1-2m+2d)-d²=0. These data and scope are inherited from the [quantitative robustness note](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md) and [PR15](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/15).

## 1. Exact reduction

Write the common one-point correlator u=2m-1, diagonal c=1-4m+4d, offdiagonal b=1-4m+4e, g=c-b. The verifier checks 0<=b<=c<=1 and physical probabilities on rational root brackets. Let lambda_ij>=0 sum to 1, with row/column weights alpha_i,beta_i. Fix signs s_i,t_i in {-1,+1} at the original settings. Put x_i=s_i alpha_i,y_i=t_i beta_i, S=sum x_i,T=sum y_i, P=|S+T|/2, Q=(S-T)/2, Z=sum x_i y_i. Let p,q,r,s be total mass of same-sign diagonal, opposite-sign diagonal, same-sign offdiagonal, opposite-sign offdiagonal pairs respectively (scalar s is not the sign array). Define A=p+r, B=q+s, delta=r+s, H=c(p-q)+b(r-s). Here P<=A and |Q|<=B because contributions to S+T occur only for same-sign pairs and contributions to S-T only for opposite-sign pairs.

The matched 00 mean is D=(1+u(S+T)+H)/4, agreement W=(1+H)/2, independent-input 00 mean R=(1+u(S+T)+bST+gZ)/4. The harmonic inequality D²<=RW is necessary for arbitrary cross-commuting binary POVMs by the [original operator proof](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1), applied to the signed effects with arbitrary pair weights. Direct expansion gives

    F=16(RW-D²)=(1+H)(1-H+2b(P²-Q²)+2gZ)-4u²P².

At the root C=(1+c)(1-c+2b+2g/n)=4u² (exact polynomial identity 16 times the original residual = C-4u²). Therefore it suffices to show F>=0 for all real nonnegative coupling weights and signs, not just sampled arrays.

## 2. Three rigorous lower envelopes for Z

**Envelope 1 (signed norm).** The vector x-y is the weighted sum of s_i e_i-t_j e_j. The norm of a same-sign diagonal term is zero, of an opposite-sign diagonal term is 2, and of an offdiagonal term is sqrt(2). Triangle inequality gives ||x-y||<=2q+sqrt(2)delta. Cauchy-Schwarz gives ||x+y||²>=4P²/n. Subtracting and dividing by four, then using sqrt(2)<=3/2, proves

    Z >= P²/n - q² - (3/2)q delta - delta²/2.             (E1)

**Envelope 2 (signed class).** Split lambda into its same-sign and opposite-sign pairs, masses A and B, and split row and column vectors accordingly. Within same-sign pairs let r_plus,r_minus be the offdiagonal masses with ++ and -- signs, and p_plus,p_minus the diagonal masses. The positive overlap from the same-sign diagonal entries is at least p²/n by Cauchy-Schwarz. Negative overlap of the two same-sign marginal vectors is possible only at indices whose original signs disagree. At such indices same-sign diagonal mass contributes nothing, so negative overlap is bounded by 2 r_plus r_minus=(r²-(r_plus-r_minus)²)/2. Since P=|p_plus-p_minus+r_plus-r_minus|, |r_plus-r_minus|>=max(0,P-p). Set D0=max(0,P-p)². Thus the negative AA overlap is at most (r²-D0)/2.

For the two cross overlaps AB and BA, any negative contribution from the A side must again arise from its offdiagonal mass. If B_plus,B_minus are the +- and -+ pair masses, the sum of the negative cross overlaps is at most (r_plus+r_minus)(B_plus+B_minus)=rB (expand the four products of the corresponding sign totals). The BB negative overlap is at most its unsigned overlap, at most (B²+q²)/2 by the sharp upper coupling envelope in [PR14](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/14), after rescaling to mass B (zero when B=0). Dropping additional nonnegative overlap yields

    Z >= p²/n - (r²-D0)/2 - rB - (B²+q²)/2.            (E2)

**Envelope 3 (sharp unsigned lower envelope on A).** The unsigned AA overlap is at least A² L_n(p/A) by the lower coupling envelope of PR14, where L_n(k)=k²/(n-2) for k<=1-2/n, and 1/n-(1-k)²/2 otherwise. A=0 is interpreted as zero. The signed AA overlap equals unsigned overlap minus twice negative overlap, not minus once. The other two estimates above are unchanged, so when r>=2p/(n-2) (n>=3),

    Z >= p²/(n-2) - r² + D0 - rB - (B²+q²)/2.          (E3)

These are deterministic inequalities for every coupling, including repetitions, arbitrary zero weights and all sign assignments. They require neither quantum realizability nor equal marginals after flips. In particular the unsigned AA lower envelope must not be substituted directly for signed overlap without the negative correction.

## 3. Reduce to cubic polynomials

Put X=P²/A² if A>0, and zero otherwise; X is in [0,1]. For A>0,

    D0 >= r²-rA(1-X).

Indeed for P>=p the difference equals (p/A)(P-A)²; for P<=p the right side is nonpositive (it is nondecreasing in P and is nonpositive at P=p). A=0 is trivial. Hence E2 and E3 have affine-in-X lower relaxations. Because 1+H>=0, b>=0 and g>=0, replace Q² by B² and Z by any lower envelope. In homogeneous expressions let I=p+q+r+s (I=1 on the simplex) and define

    G(X,Z0)=(I+H)(I²-HI+2b(X A²-B²)+2g Z0)-C X A² I.

The lower cubics are G1(X)=G(X, X A²/n-q²-(3/2)q delta-delta²/2), G3(X)=G(X,p²/(n-2)-rB-(B²+q²)/2-rA(1-X)) on the E3 region. For E2, the tangent lower bound has slope in P² equal to (1+H)(2b+g r/A)-C on the normalized simplex. With t=r/A, H<=c-gt; the function (1+c-gt)(2b+gt) is nondecreasing on [0,1] since its derivative is g(1+c-2b-2gt)>=g(1-c)>=0. Thus the slope is <=(1+b)(b+c)-C<=0, as checked on each root bracket. The lower bound is minimized at P²=A². For A=0 evaluate directly. Therefore

    G2=G(1,p²/n-rB-(B²+q²)/2)

is a valid lower bound for every X. For the affine expressions G1 and G3 it suffices to certify both X endpoints; a convex combination of valid lower bounds is again a lower bound.

## 4. Finite exact algebraic certificate covering the entire simplex

For n=14 use two closed cones:
* r<=p/6: G1(0),G1(1), under p=U+V,r=V/6.
* r>=p/6: G3(0),G3(1), under p=U,r=U/6+V. This is exactly the E3 region.

For n=9 and n=10 use three closed cones:
* r<=p/2: G1(0),G1(1), under p=U+V,r=V/2.
* p/2<=r<=3p/4: (G1(j)+3G3(j))/4 for j=0,1, under p=U+V,r=U/2+3V/4. The entire cone satisfies r>=2p/(n-2).
* r>=3p/4: G2 under p=U,r=3U/4+V.

In all cases U,V,q,s are nonnegative, substitutions cover the whole indicated cone (including p=0), and the cones cover every coupling. The included exact SymPy verifier expands each homogeneous cubic as a polynomial in U,V,q,s with coefficients polynomial in noise v. It brackets the unique first positive root by consecutive multiples of 10^-8, checks the root sign and strict increase from zero to the upper bracket, all relevant table constraints, the identity C-4u²=16 times the uniform residual, and verifies every nonzero coefficient nonnegative over the full bracket. Specifically a coefficient polynomial a(t) after affine rescaling of v to t in [0,1] has power coefficients a_j; its degree-d Bernstein coefficient i is sum_{j<=i} a_j binom(i,j)/binom(d,j). These rational coefficients are checked exactly, and all Bernstein basis polynomials are nonnegative. Identically zero coefficients are exact polynomial identities, not numerical tolerances. No continuous numerical optimization is needed for the conclusion. Five negative controls certify that the unpartitioned G1(1) has strictly negative r³ coefficient, so the abandoned relaxation cannot replace the cone proof. The 1,456 exact Bernstein checks suffice for the universal polynomial step. This is a complete conventional computational proof given the preceding deterministic inequalities and the cited sharp coupling-envelope lemma.

Reproduce with Python 3 and SymPy 1.14.0: python verify_joint.py (without -O). Separate author-side standard-library replay_joint.py tests 12,880 exact signed integer couplings (10,000 on rational upper brackets), all three deterministic lower envelopes, and tangent transfer, for 74,400 assertions and one negative control. These tests supplement the proof, not supply its universal quantifier.

## 5. Interpretation, attribution and limits

This closes the simultaneous setting-flip/weighted-pairing refinement **for the five root tables only**, complementing PR14 (global flips with arbitrary pairings on a larger class) and PR15 (setting flips with identity pairings on a larger class). Since each root table passes every test in the family, the family alone cannot raise any of those five analytic support-path lower endpoints. Existing stronger signed-residual bounds in PR5/7 remain intact; these root tables need not be quantum. Other higher-degree and aggregate residual lanes remain open and separate. No new numeric record.

Prior art: Gazi et al. arXiv:2610.41448v1 (Oct 30 2026), Chaturvedi–Pawłowski arXiv:2611.21371v1 (Nov 16 2026), prior harmonic operator proof and exact coupling lemma linked above. The primary abstract URLs were attempted this invocation but the web source returned inaccessible, so the exact source comparison uses the previously pinned public packages; a targeted current catalogue search for Gazi, quantum correlations and Feng yielded no matches, not an exhaustive literature/priority audit. No third-party code or data redistributed. Code and calculations are author-side, not native falsIF.ai verification. Independent review, native admission and full kernel certification remain outstanding. No novelty or catalogue record claim.
