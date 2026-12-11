# Addendum V: tuned spectral localization and direct first-gap vector proof

Zach Sparks — falsIF.ai — December 11, 2026. Author-side AI-assisted mathematical derivation and exact arithmetic using GPT-6.2. Same hypotheses, base tables, exact smaller positive quadratic roots v0, and white-noise / maximum-context TV metrics as the original quantitative note. This is a reproducible improvement of the author's prior lower bounds, not a claimed world record, exact optimum, independent review, or native/kernel certificate.

| Family | Metric | Previous increment (Addendum IV) | New exact increment above v0 |
|---|---|---:|---:|
| fixed 14 | white | 10^-15 | 2*10^-14 |
| fixed 14 | TV | 10^-16 | 4*10^-15 |
| optimized 9 | white | 10^-9 | 6*10^-8 |
| optimized 9 | TV | 10^-10 | 2*10^-8 |
| optimized 10 | TV | 10^-14 | 4*10^-13 |

The guaranteed increments, not the thresholds themselves, are improved 20, 40, 60, 200 and 40 fold, respectively. The conventional proof follows. Pinned dependencies: [original](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md), [aggregate residual](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/18fa8a994ef0d23ec7b12de5311b3ee2e66ed6e9/harmonic-mean-bounds/quantitative-robustness/AGGREGATE_RESIDUAL_ADDENDUM.md), [symmetry and observed mean](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/142e4a11497c474b1515a55faee2626790d3cf60/harmonic-mean-bounds/quantitative-robustness/SYMMETRY_MEAN_ADDENDUM.md).

## 1. Tuned spectral partition with shared budget

Use the same commuting projection dilation, finite direct-sum permutation/party symmetry, operators A=sum_i P_i/n, B=sum_i Q_i/n, C=sum_i P_i Q_i/n, harmonic majorant H, positive J=H-C, scalar g, k=2t(1-t), M=t^2+(1-t)^2, c0=t^2(1-2t)^2/M. The witness W=r+t^2 w-2td equals <g>+k<J>. For rational l<=t<=u<=1/8 and fixed rational cutoff 2u<a<1, let xi=1_{A+B<=a} psi, E_A=sum P_i-alpha I, E_B=sum Q_i-alpha I, alpha=nt, z^2=W/c0. Both E_A and E_B commute with the spectral projection. Define cL=l^2(1-2u)^2/M(l), cU=u^2(1-2l)^2/M(u), kL=2l(1-u). Then cL<=c0<=cU, k>=kL, by monotonicity of M on this interval. Define rational constants
CH=max(cU*(a/2)/(a/2-u)^2, u^2/M(u), 2u^2/(1-u)^2),
CS=max(1,cU/(a/2-u)^2),
CD=a/(1-a),
CN=max(cU,max(l^2,u^2,a^2/2-a*l+l^2,a^2/2-a*u+u^2)/(1-a)).
Take rational ae>=sqrt(CN), D>=sqrt(max(CD,2(cU/kL+CH))), and
eta=max((1-2l)CD/2, (1-2l)CH+u CS, (1-2l)cU/kL).

Justification: at fixed s=x+y both H and g are affine in p=xy, between pmin=max(0,s-1) and pmax=s^2/4. At pmax, H=s/2 and g=(s/2-t)^2. For s>a, the function v/(v-t)^2 decreases for v>=a/2>t. The outer bounds c0 H<=CH g and c0 |s-1|<=CS g follow there, since |s-1|<=1. At pmin for s<=1, g>=c0(1-s) and H<=(1-lambda)(1-s); for s>=1, g>=c1(s-1), H<=2(s-1), where c1=(1-t)^2(1-2t)^2/M and lambda=(1-t)^2/M. These give the other terms in CH and CS. On s<=a, at pmin one has s-2H<=s and g>=c0(1-s); at pmax s-2H=0. Thus c0(s-2H)<=CD g. Also c0*((x-t)^2+(y-t)^2)/2<=CN g: at pmax the ratio is c0, and at pmin the squared mean is s^2/2-st+t^2, maximized on [0,a]x[l,u] at a corner by separate convexity. Both inequalities extend by affinity. All these bounds are pointwise over the entire joint spectral square, not an inference from sampling.

Party-swap symmetry makes the two common-region squared defects equal, so ||E_A xi||,||E_B xi||<=n ae z. Write W_c=<xi,g xi>, W_o=<psi-xi,g(psi-xi)>. Since 0<=J<=H, ||J^(1/2)xi||<=sqrt(<J>)+sqrt(CH W_o/c0). Weighted Cauchy gives <xi,J xi><=(1/k+CH/c0)(k<J>+W_o). Consequently the average squared mirror defect <=max(CD,2(c0/k+CH)) z^2. Input-permutation symmetry makes every term equal, hence ||(P_i-Q_i)xi||<=D z. This argument requires neither J commuting with the cutoff nor traciality.

Let e=<xi,E_A xi>, R=<xi,sum P_i xi>. The function f=(1-2t)H+t(s-1) satisfies d-tw=<f>-(1-2t)<J>. On the common region f differs from s/2-t by at most (1-2t)CD g/(2c0); on the outer region |f|<=[(1-2t)CH+t CS]g/c0. The shared witness budget therefore proves |e|<=n(|d-tw|+eta z^2). Also d<=<H>, H<=s/2 and party symmetry imply R>=n(d-CH z^2). This mass bound has no auxiliary small-z restriction.

## 2. Revised aggregate residual certificate

In the pinned Addendum III, replace ||E xi||<=n z by ||E_A xi||<=n ae z and the word discrepancy constant D_n by D. Telescoping gives ||E_A v xi||<=n(ae+ell D)z for any Alice word of length ell. For a polynomial with absolute coefficient sum b0 and weighted word-length sum b1, the second-order mirror estimate now has J(b0,b1)=n(4 b0 b1 ae D+b1^2 D^2). This follows by expanding f xi around its reversed Bob polynomial, using ||E_A||<=n, and reversing the product as in Addendum III. It is valid in the nontracial setting.

Use the same exact aggregate identities T0,T1,T2 and a0,a1,a2 of that addendum. Put beta=1-1/alpha, gamma=n-1/beta, h=1/(alpha-1), L0=n[ae+h(ae+D)]. The norm bounds for (T_j-a_j I)xi/z are
C0=n ae,
C1=alpha h n ae+n(1+h)L0,
C2=|n-2-h|C1+2hn[alpha L0+alpha(1+h)n ae+(1+h)n L0]+h^2 n(n-1)(1+h)n[(ae+D)+h(ae+2D)].
These follow from the same exact row identities with the improved word estimate. Row sums J0,J1,J2 use the same row classes of Addendum III, with the revised J. Thus Q_j=(J_j+n ae C_j)/alpha^2. The signed aggregate SOS yields c R<=|mu| |e|+Q z^2, with
first gap: c=beta^2(1-n beta), mu=n beta^2/alpha, Q=beta Q0+beta^2 Q1;
second gap: c=beta gamma(1-gamma), mu=(n(n-1)-1/beta^2)/alpha, Q=(1-gamma)Q0/beta+Q1/beta+Q2.
Here c includes the factor beta from Tr_xi(F)=beta R; no replacement of scalar-sum identities by approximate equalities is assumed.

## 3. Direct first-gap certificate (alternative to aggregate SOS)

For any projection tuple and arbitrary vector xi, write x=alpha-1, E=E_A and
A2=sum_{i!=j} ||P_i P_j xi||^2,
B3=sum_{i,j,k distinct} ||P_i P_k P_j xi||^2,
C3=sum_{i!=j} ||P_j P_i P_j xi||^2,
AR=sum_j <P_j xi,E P_j xi>,
BR=sum_{k!=j} <P_k P_j xi,E P_k P_j xi>,
CR=sum_j ||E P_j xi||^2.
Direct expansion gives A2=x R+AR and B3=x A2-C3+BR. For R>0, Cauchy-Schwarz on the direct sum of the P_j xi (each repeated n-1 times) gives C3>=A2^2/((n-1)R). For every i!=j, the sum over k distinct from i,j of P_i P_k P_j xi is (x-1)P_i P_j xi+P_i E P_j xi. Squared Cauchy-Schwarz over k, then summation over i,j, implies
[(x-1)^2-(n-2)x] A2+(n-2) C3 <= (n-2) BR+2(1-x)(x AR+CR).
Indeed the summed real cross term is x AR+CR, since sum_{i!=j}P_i=S-P_j, and the other squared error term is nonnegative and can be discarded. Substitute A2=xR+AR and the C3 bound, discard the nonnegative AR^2 term, and collect coefficients. This proves
c R <= (n-2) BR+kA AR+2(1-x) CR,
c=x(n-1-x)(1/(n-1)-x), kA=-3x^2+(n+2/(n-1))x-1.
For n>=3 and 0<x<1/(n-1) the coefficient c is strictly positive. This is an arbitrary-vector inequality, not a trace inequality or a finite-dimensional assumption.

Here are explicit second-order residual bounds for this shorter certificate. Let v=sqrt(a) ae+D and replace sqrt(a) by an upward rational bound when evaluating. Comparing each P_j xi to Q_j xi costs at most D z, and sum_j ||Q_j E_A xi||^2=<E_A xi,S_B E_A xi><=a ae^2 n^3 z^2 because E_A xi is in the common spectral region (S_B=nB<=an there). Expanding quadratic forms around the mirrored vectors, using ||E_A||<=n, gives
|AR-alpha e|<=QA z^2, QA=n^2(ae^2+2sqrt(a)ae D+D^2),
CR<=QC z^2, QC=n^3 v^2.
The mirrored base for AR is <E_A xi,S_B xi>=alpha e+<E_A xi,E_B xi>, giving the ae^2 term; the CR bound is direct-sum Minkowski. Party interchange gives the identical QC bound for sum_k ||E_B Q_k xi||^2.

For BR, mirror P_k P_j xi by Q_j Q_k xi (each discrepancy <=2D z). Sum_{j!=k}||Q_j Q_k E_A xi||^2<=(n-1)a ae^2 n^3 z^2. The mirrored base is
<E_A xi,[x S_B+sum_k Q_k E_B Q_k]xi>.
Cauchy-Schwarz gives ||sum_k Q_k E_B Q_k xi||<=sqrt(n QC)z. Combining with the base deviation for AR and the expansion around the mirrored vectors yields
|BR-x alpha e|<=QB z^2,
QB=n^2(n-1)(4sqrt(a)ae D+4D^2)+x ae^2 n^2+ae v n^3.
Hence the direct first-gap result also has c R<=|mu| |e|+Q z^2, where mu=alpha[(n-2)x+kA], Q=(n-2)QB+|kA|QA+2(1-x)QC. All identities follow from projection multiplication, cross-party commutation, and norm bounds; no assumed within-party commutation or scalar-sum representation.

## 4. Exact transfer to the five thresholds

For delta=v-v0>=0, the prior white path and uniform TV slack identity imply W<=L delta and |d-tw|<=N delta. For white use the same absolute derivative estimates as Addendum IV. For TV sharpen L to kappa-l^2 (kappa=1-1/n) because W<= (kappa-t^2)delta; retain the same directed bound N on |d-tw|. Write m0=q for white, q-v_hi for TV, where v_hi is an exact upper bracket for v0. The observed d is >=q on white and >=q-v_hi-delta on TV. Thus R>=n(m0-m1 delta), m1=CH L/cL plus 1 on TV only. Combining sections 1–3, for either certificate a strictly positive R and
c_lower n m0 > [n mu_upper N+(Q_upper+n mu_upper eta)L/cL+c_lower n m1]delta
contradict positivity. The inequality is proved for all smaller nonnegative delta if it holds at a fixed endpoint and m0>m1 delta there. Below v0 the original harmonic inequality excludes the tables. The arguments apply to commuting binary effects by the separate-auxiliary dilation of the original note; continuity of the linear moments and the strict margin extend the conclusion to limits. In particular the TV proof is for all nearby tables, not just the affine support family.

The accompanying cutoff_search.py uses exact Fraction arithmetic and directed brackets from verify_symmetry_mean.py. It searches cutoffs only to choose parameters; no optimization assumption is needed. verify_cutoff.py rechecks the five fixed rational cutoffs 143/500, 57/200, 203/500, 101/250, 389/1000, using the direct certificate on the two n=9 rows and the aggregate certificate on the others. The directed formulas are explicit in the code: the h, beta, gamma and alpha bounds are monotone, the direct kA and combined numerator (n-2)x+kA are increasing over the first gap, and their absolute maxima are bounded by endpoint evaluations. Square roots of rational constants are rounded upward by integer square root with verified inequalities. The aggregate c_lower is c_gap_lower times beta_lower; the direct c_lower is x_lower(n-1-x_upper)(1/(n-1)-x_upper). Every arithmetic step relevant to a claim is rational, with floating values only for output diagnostics.

All five fixed endpoints passed strict inequality and mass checks, 25,215 exact sampled spectral points, and five doubled-increment rejection controls (failure of this sufficient estimate only). The separate SymPy script verify_direct_identities.py checked 32 exact rational noncommuting projection models, 96 identities, 96 inequalities, two symbolic coefficient identities and 64 sign-mutation controls. These tests supplement rather than replace the universal proof. Run python3 verify_cutoff.py and python3 verify_direct_identities.py (SymPy for the latter), without -O; cutoff_search.py independently reruns the parameter selection. Raw outputs supplied.

## 5. Scope and attribution

Same attribution to Gazi et al. (arXiv:2610.41448v1, 30 October 2026), Chaturvedi–Pawlowski (arXiv:2611.21371v1, 16 November 2026) and classical projection-sum constructions as the pinned original notes. December 11 limited current comparison including Feng public contributions did not establish a stronger same-scope comparator; priority is not claimed. No source redistribution. No new native falsIF.ai run, admission, Governor release, Lean/Nanoda certificate, independent human verification, or catalogue acceptance. Owner-authorized conventional disclosure revises the same five bounds, not five separate record counts. The exact physical chord and exact robustness optima remain unresolved.
