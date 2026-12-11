# Addendum VI: signed first-gap residual and retained square

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 author-side derivation and exact arithmetic. This note uses the same model, exact smaller positive quadratic roots v0, and robustness metrics as [Addendum V](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/ac4364237fe64edbaebfb999090507fe2c66837e/harmonic-mean-bounds/quantitative-robustness/TUNED_CUTOFF_ADDENDUM.md).

| Family | Metric | Addendum V increment | New exact increment above v0 |
|---|---|---:|---:|
| optimized 9 | white noise | 6/100000000 | 11/100000000 |
| optimized 9 | maximum-context TV | 2/100000000 | 3/125000000 |

The other three Addendum V bounds are unchanged. These improve the positive increments, not the whole thresholds. They are lower bounds for commuting-operator correlations (and the smaller models and their closures); the exact optimal thresholds and general nonsynchronous chord remain unresolved.

## 1. Retain the square

Use the exact notation and localization estimates of Addendum V, sections 1 and 3. Set n=9, alpha=nt, x=alpha-1, S=sum P_i, E=S-alpha I, E_B=sum Q_i-alpha I. The cutoff vector xi and defect z obey ||E xi||,||E_B xi||<=n ae z, ||(P_j-Q_j)xi||<=D z, and both E and E_B preserve the common spectral subspace where S and sum Q_i are bounded above by an. Expectations in xi are unnormalized. The state and measurements have the simultaneous input-permutation and party-swap symmetry described in Addendum IV.

In Addendum V's Cauchy-Schwarz step, keep the term F=sum_{i!=j}||P_i E P_j xi||^2 on the left. The exact summed cross term is x AR+CR. Substituting A2=xR+AR, B3=x A2-C3+BR, and (n-1)R C3>=A2^2, and dropping only the nonnegative AR^2 term, yields

    c R <= (n-2) BR+kA AR+2(1-x) CR-F,

where c=x(n-1-x)(1/(n-1)-x), kA=-3x^2+(n+2/(n-1))x-1. R>0 follows from the mass estimate at the checked endpoints; c>0 in the first gap. This is an arbitrary-vector inequality.

For v_j=E P_j xi, F=sum_j <v_j,(S-P_j)v_j>. Thus

    2(1-x)CR-F
      = sum_j <v_j,[(1-3x)I-E+P_j]v_j>
      <= sum_j <v_j,[(2-3x)I-E]v_j>.

Write b=2-3x, T=(bI-E)_+ by spectral calculus. The last expression is bounded by sum_j ||T^(1/2) E P_j xi||^2. T and E commute with every Q_j. In the direct sum of n vector spaces, compare P_j xi to Q_j xi, then use triangle inequality. Since -alpha I<=E<= (n-alpha)I, T<= (b+alpha)I. Moreover

    sum_j ||Q_j E xi||^2 <= an ||E xi||^2 <= a n^3 ae^2 z^2.

The operator norm squared of T^(1/2)E is bounded by max(alpha^2(b+alpha),4 b^3/27) when b>0: on [-alpha,0] the polynomial e^2(b-e) is decreasing, and on [0,b] its maximum is at 2b/3; above b the positive part vanishes. Consequently

    2(1-x)CR-F <= QF z^2,
    QF=n [sqrt(b+alpha) n sqrt(a) ae + sqrt(max(alpha^2(b+alpha),4 b^3/27)) D]^2.

Use b_upper and alpha_upper in this bound, as in the verifier.

## 2. Use the signs of AR and BR

For e=<xi,E xi>, the mirrored AR base is alpha e+<E xi,E_B xi>. Put delta_j=(P_j-Q_j)xi. In the expansion of AR about Q_j xi the cross term is 2 Re sum <Q_j E xi,delta_j>. Because P_j,Q_j commute, Q_j delta_j=-Q_j(I-P_j)xi. By party swap, the sums of squared norms of Q_j(I-P_j)xi and P_j(I-Q_j)xi agree; their sum is sum ||delta_j||^2 <= n D^2 z^2. Hence the cross term is at least -sqrt(2a)n^2 ae D z^2 by Cauchy-Schwarz. The quadratic error is at least -alpha n D^2 z^2 since E>=-alpha I. The base error is at least -n^2 ae^2 z^2. Therefore

    AR >= alpha e-QA z^2,
    QA=n^2[ae^2+sqrt(2a) ae D+t D^2].

The verifier checks kA<0 throughout the bracket, so this lower bound is the required direction.

For BR compare P_k P_j xi with Q_j Q_k xi, with vector difference norm <=2Dz by commuting cross-party operators and telescoping. The mirrored base is

    <E xi,[x S_B+sum_k Q_k E_B Q_k]xi>,

where S_B=sum Q_j. The x S_B term is x alpha e plus an error bounded above by x n^2 ae^2 z^2. To bound the remaining term, use

    ||(Q_k E xi)_k|| <= sqrt(a n) n ae z,
    ||(E_B Q_k xi)_k|| <= sqrt(a n) n ae z + n(1-t) sqrt(n) D z.

The second follows by replacing Q_k xi by P_k xi, since E_B commutes with P_k and ||E_B||<=n(1-t). Thus their inner product in the direct sum is bounded above by n^3[a ae^2+(1-t)sqrt(a)ae D] z^2. For the two-word expansion, sum_{j!=k}||Q_j Q_k E xi||^2 <= (n-1)a n^3 ae^2 z^2, while the difference squares sum to at most 4n(n-1)D^2 z^2. The cross term and the upper quadratic term E<=n(1-t)I then give

    BR <= x alpha e+QB z^2,
    QB=n^2(n-1)[4 sqrt(a)ae D+4(1-t)D^2]
       +x n^2 ae^2+n^3[a ae^2+(1-t)sqrt(a)ae D].

Combining yields cR<=|mu| |e|+Q z^2 with mu=alpha[(n-2)x+kA] and Q=(n-2)QB+|kA|QA+QF.

## 3. Exact transfer

Use the same common-region mass, mean-defect and uniform TV slack inequalities of Addendum V, section 4. In the white path the exact W derivative is r1+t^2 w1-2t d1, positive and decreasing on the bracket since w1<0<d1, so L=r1+l^2 w1-2l d1 is an upper bound. In TV use L=kappa-l^2. Use the original N bound on |d-tw|/Delta. With directed cL, cU, CH, eta, c_lower, mu_upper, and Q_upper as calculated in the exact code, the sufficient strict conditions are

    m0>m1 Delta,
    c_lower n m0 >
       [n mu_upper N+(Q_upper+n mu_upper eta)L/cL+c_lower n m1] Delta.

The verifier uses exact rationals including directed root isolation, square-root rounding upwards with integer arithmetic, the fixed cutoffs 203/500 and 101/250, and explicit endpoint monotonicity/sign checks. The first gap is 1<alpha<9/8; the derivative of both kA and (n-2)x+kA is positive on the entire bracket, so absolute maxima are bounded by endpoint values. In the TV argument the uniform slack estimates apply to all nearby tables, not just a particular affine path. At smaller nonnegative Delta both strict conditions persist, below v0 the original harmonic inequality excludes the tables, and continuity of the witnesses extends the exclusion to limits (or use the resulting uniform strict inequality). The binary-effect and model transfer is unchanged from the original public note.

Run `node verify_signed.cjs`; the preserved output records 34 exact assertions and two rejected doubled-increment controls (only failure of this sufficient estimate). An independent implementation in Python Fraction arithmetic in this GPT-6.2 session reproduced both margins (0.994702697874239 and 0.9654168935115368) and mass conditions. This is author-side replay, not independent human verification. All proof steps are operator inequalities; the numerical checks only establish directed constants for the two finite endpoints.

Attribution: Gazi et al., arXiv:2610.41448v1 (30 October 2026); Chaturvedi–Pawlowski, arXiv:2611.21371v1 (16 November 2026); prior public addenda and classical projection-sum methods. A limited December 11 comparison search including public Feng repositories identified no additional same-scope competitor; no world-record or priority claim. No third-party source redistribution. Historical native observations concern only earlier R10 core targets; no claim-matched native receipt, independent admission, Governor release, full kernel certification, independent human verification, or catalogue acceptance for this result. Owner-authorized conventional public disclosure under v1.3; no automatic scientific release.
