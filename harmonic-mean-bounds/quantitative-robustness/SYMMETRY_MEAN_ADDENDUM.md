# Addendum IV: symmetry-averaged mirror defects and observed-mean cancellation

Zach Sparks — falsIF.ai — December 11, 2026. Author-side AI-assisted mathematical derivation and local exact Python computation (GPT-6.2); no claim of new native validation, independent human review, formal kernel certification, external priority, or Governor release.

This strengthens the same five robustness lower bounds in the [original public note](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md), [linear localization](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/93b8e109f7600297cb1f7bb275a377e28bf0580e/harmonic-mean-bounds/quantitative-robustness/LINEAR_LOCALIZATION_ADDENDUM.md), [row factorization](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/4e8d151108db376690277f469be09ca12bcf01fa/harmonic-mean-bounds/quantitative-robustness/ROW_FACTORIZATION_ADDENDUM.md) and [aggregate residual addendum](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/18fa8a994ef0d23ec7b12de5311b3ee2e66ed6e9/harmonic-mean-bounds/quantitative-robustness/AGGREGATE_RESIDUAL_ADDENDUM.md). All base tables, the exact smaller positive quadratic roots v0, the white-noise and maximum-context TV metrics, and the arbitrary-dimensional commuting-operator scope are unchanged.

| Family | Metric | Prior PR3 increment | Improved increment above v0 |
|---|---|---:|---:|
| fixed 14 | white | 10^-17 | 10^-15 |
| fixed 14 | TV | 10^-18 | 10^-16 |
| optimized 9 | white | 10^-11 | 10^-9 |
| optimized 9 | TV | 10^-12 | 10^-10 |
| optimized 10 | TV | 10^-16 | 10^-14 |

**Theorem.** Every corresponding robustness threshold is at least v0 plus its indicated exact dimensionless increment. Each displayed increment is 100 times the preceding public increment. These are improvements of the positive increment, not of the threshold itself, not exact optima or a new catalogue-record count. The proof below replaces the individual mirror defect constant D_n=ceil(sqrt(13n)) by 1 after symmetry averaging and uses observed means to control the signed linear residual quadratically in the witness norm.

## 1. Symmetrize the operator model, not only the table

Use precisely the dilation, harmonic majorant H, scalar g, witness W=W_t, k=2t(1-t), M=t^2+(1-t)^2, lambda=(1-t)^2/M, c0=t^2(1-2t)^2/M, J=H-C, and fixed spectral partition E_c=1_{A+B<=1/2}, E_o=I-E_c from the pinned original and localization notes. Write xi=E_c psi, psi_o=E_o psi, z^2=W/c0; W=<g>+k<J> with both terms nonnegative. All vector expectations on xi and psi_o are unnormalized.

A simultaneous input permutation and a party interchange preserve d,r,w (hence W). Form the finite direct sum of the permuted and party-interchanged operator models, with the vector state the equally weighted direct sum of the original vector. Cross-party commutation, projections and normalization are preserved. The direct sum is an explicit symmetrization and leaves the white path unchanged; on TV it averages a nearby table without increasing its distance to the symmetric base. It also gives equal values of ||(P_i-Q_i)xi|| for all i, since permutation relabels the summands, and <A>_xi=<B>_xi by party interchange. The partition depends only on the invariant A+B and is compatible with these relabelings. Thus no individual-defect bound is being asserted on the unsymmetrized model, and the model need not be synchronous.

## 2. Improved outer spectral estimate

Put s=x+y, p=xy for the commuting A,B spectrum, 0<t<=1/8. The original scalar proof gives affine interpolation of g,H in p at fixed s, between p_min=max(0,s-1) and p_max=s^2/4. At p_max, H=s/2 and g=(s/2-t)^2. At p_min, g>=c0(1-s) for s<=1, and g>=c1(s-1) for s>=1, where c1=(1-t)^2(1-2t)^2/M. Also c0<=t^2<=1/64 and c0/k<=1/14.

On E_o (s>1/2), the following stronger estimates hold pointwise:
   H <= g/(4 c0),    |s-1| <= g/c0.
Proof at p_max: put u=s/2>=1/4; t<=u/2, so H/g=u/(u-t)^2<=4/u<=16, and 16 c0<=1/4. Also g>=(1/8)^2>=c0|s-1|. At p_min with s<=1, H=(1-lambda)(1-s)s/(2-s), so c0 H<= (1-lambda)g<=g/4 since 1-lambda=t^2/M<=1/50. At p_min with s>=1, H<=2(s-1) and c0/c1=t^2/(1-t)^2<=1/49, hence c0 H<=2g/49<=g/4. In both cases |s-1|<=g/c0. Affinity in p gives both inequalities throughout the allowed interval. At s=2 the p_max expressions apply; s=1,p=0 has both sides zero.

On E_c retain the already proved (x-t)^2,(y-t)^2 <=g/c0 and s-2H<=g/c0.

Let a=<J>_psi, b=<g>_psi_o, c=<g>_xi. Then ka+b+c=W. Since 0<=J<=H,
 ||J^(1/2)xi|| <= sqrt(a)+sqrt(b/(4c0)).
Weighted Cauchy gives <J>_xi <=(1/k+1/(4c0))(ka+b). Consequently
 (1/n) sum_i ||(P_i-Q_i)xi||^2
 = <A+B-2H>_xi+2<J>_xi
 <= c/c0+2(1/k+1/(4c0))(ka+b) <= W/c0,
because 2(c0/k+1/4)<=9/14<1. By the explicit permutation symmetrization, each term has equal squared norm; therefore each ||(P_i-Q_i)xi||<=z. Also ||(S-alpha I)xi||<=n z for S=sum P_i and alpha=nt, by the unchanged common spectral estimate. This replaces D_n by 1 in every telescoping, row, and aggregate residual bound of the pinned PR3 proof. No commutation of J or C with the spectral partition is used.

## 3. Control the signed first-order term using the observed means

Write E=S-alpha I. Since w=1-<A+B>+2d and d=<H>-<J>, one has
 d-tw = <f>_psi-(1-2t)<J>_psi, where f=(1-2t)H+t(s-1).
On E_c, f=(s/2-t)-(1-2t)(s/2-H); the error is bounded by g/(2c0). On E_o, the new outer inequalities give |f|<=((1-2t)/4+t)g/c0<=g/(2c0). The J term has coefficient (1-2t)c0/k<=1/14<1/2 when measured against k<J>/c0. Hence, summing the three nonnegative witness contributions rather than bounding them separately,
 |<s/2-t>_xi-(d-tw)|<=W/(2c0).
Here <s/2-t>_xi includes the mass factor multiplying t. By party symmetry, <xi,E xi>/n=<A-t>_xi=<s/2-t>_xi. Thus
 **|<xi,E xi>| <= n (|d-tw| + z^2/2).**

For white noise, put Delta=v-v0>=0 and t=d(v0)/w(v0). Then |d-tw|=|d'-tw'| Delta<=M_noise Delta, where a prime is the exact affine slope. Bound M_noise<=|d'|+u|w'| when t<=u.

For TV, use the previous exact uniform support witness. Let epsilon be the candidate maximum-context distance and Delta=epsilon-v0>=0. Use x,y,z_off for the matched 00, common marginal, and unmatched 00 changes. Let e1=epsilon-z_off, e2=y-z_off+epsilon/2, e3=x-y+epsilon/2; all nonnegative by the TV event bounds in the original note. Put kappa=1-1/n, Gamma=2t(1-t)-1/n>0. The original exact dual identity, with W(v0)=0, gives
 (1-2t)e1+(Gamma+2t^2)e2+Gamma e3=(kappa-t^2)Delta-W <= kappa Delta.
Since x=-e1+e2+e3 and 2x-2y=-epsilon+2e3, one obtains
 d-tw = t Delta-e1+e2+(1-2t)e3.
Therefore |d-tw|<=M_noise Delta with
 M_noise=t+kappa max{1/(1-2t),1/(Gamma+2t^2),(1-2t)/Gamma}.
This holds for every symmetrized nearby table, not just the support path.

## 4. Apply the inherited exact aggregate SOS

Retain all exact polynomial identities in PR3, with beta=1-1/alpha, gamma=n-1/beta and h=1/(alpha-1). Its aggregate estimates apply verbatim with D_n replaced by 1, since the proofs use only the established individual mirror norm bound and ||E xi||<=n z. Specifically, if Z_k and a_k are the three row-sum residuals and scalar coefficients of PR3, then |Z_k-alpha^-2 a_k <xi,E xi>|<=Q_k z^2 with the exact Q_k formulas there using D_n=1. The first- or second-gap signed combination equals a linear term mu <xi,E xi> plus an error of magnitude at most Q z^2. The exact same mu and Q combination formulas apply. Substitution of Section 3 gives the upper bound
 n |mu| M_noise Delta+(Q+n |mu|/2) W/c0.
The left side of the SOS remains positive under the diagonal vector-state functional. The unchanged mass argument in the row note gives c_gap Tr_xi(F)>=K=c_gap beta n d0/2 if d>=d0=1/20 and z<=d0/8. Its only outer estimate H<=2g/c0 is now strengthened, so it still holds. Here c_gap is beta(1-n beta)>0 in the first gap or gamma(1-gamma)>0 in the second.

In either metric, the inherited witness-slope bound gives 0<=W<=L_noise Delta, with L_noise=|r'|+u^2|w'|+2u|d'| for white noise and L_noise=kappa for TV. For any fixed positive rational delta, if Delta<=delta and
 L_noise delta/c0 <= (d0/8)^2,
 [n |mu| M_noise+(Q+n |mu|/2)L_noise/c0] delta < K,
 q-v_hi-delta>d0,
then the SOS diagonal expectation is strictly negative, a contradiction. Here v_hi is an upper rational bound on v0. The displayed inequalities can be checked using directed bounds on all constants; details below. The smaller noise/distance values below v0 are already excluded by the harmonic/TV support witness. The strict margins and d>d0 extend to finite-dimensional limits by continuity (or the commuting-model compactness argument in the earlier note). No dimension bound, exact synchrony, or commutation of Alice projections is assumed.

## 5. Exact reproduction and attribution

Run python3 verify_symmetry_mean.py and python3 verify_symmetry_scalar.py (without -O). The first reproduces the pinned PR3 directed root and residual calculations with D_n=1, the new coefficient n|mu|/2, and an outward t enclosure. All constants used in the proof are rational interval bounds: c0>=l^2(1-2u)^2, beta and gamma are increasing in t, h<=1/(nl-1), and |mu| uses the monotone numerator's two endpoints for the second gap. In the TV bound, Gamma_l=2l(1-l)-1/n is positive; use u+kappa max{1/(1-2u),1/(Gamma_l+2l^2),(1-2l)/Gamma_l}. This is an upper bound because 0<l<=t<=u<=1/8. The script checks all three strict inequalities with the displayed powers and checks failure of the next larger decimal power for this conservative calculation only. These failures are not counterexamples to the actual stronger physical bounds. The second script actually checked 12,500 exact rational spectral points, 750 exact TV slack examples, 64,755 assertions, and rejected two overstrong scalar-inequality controls. The universal proof is the endpoint interpolation, symmetry, weighted Cauchy, observed-mean identity and inherited exact SOS argument, not sampled tests. The initial mean-only candidate without the new scalar/symmetry estimate did not improve the displayed decimal exponents; it was superseded by Sections 1–2.

The base tables and original problem are due to Gazi et al., arXiv:2610.41448, October 30, 2026; Chaturvedi–Pawłowski, arXiv:2611.21371, November 16, 2026, provide distinct information-causality witnesses. The earlier note credits the classical projection-sum work of Rabanovych–Samoilenko and Kruglyak–Rabanovich–Samoilenko. The December 11 search refreshed those primary abstract listings and searched public Feng/catalogue contributions; no matching stronger comparator was found in the limited search, not a complete priority audit. The exact comparison here is to the pinned PR3 author-side bounds. No third-party code or restricted materials are redistributed. Full native falsIF.ai claim-matched validation, independent admission, Lean/Nanoda, independent human verification and catalogue acceptance remain outstanding. Historical partial native observations do not certify this addendum. Exact five robustness thresholds and the nonsynchronous chord remain open.
