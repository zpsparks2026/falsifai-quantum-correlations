# Addendum: quadratic state-norm localization and stronger quantitative gaps

Zach Sparks — falsIF.ai — December 11, 2026. Author-side AI-assisted derivation and exact arithmetic using GPT-6.2. This addendum strengthens the five lower bounds in the [immutable original note](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md), without changing the probability tables, metric, root definitions, or commuting-operator scope. It is not an exact optimum, external record, independent third-party verification, Lean/Nanoda certification, or Governor release.

| Family | Metric | Previous increment | Improved increment |
|---|---|---:|---:|
| fixed 14 | white | 10^-343 | 10^-57 |
| fixed 14 | TV | 10^-344 | 10^-57 |
| optimized 9 | white | 10^-203 | 10^-33 |
| optimized 9 | TV | 10^-203 | 10^-33 |
| optimized 10 | TV | 10^-308 | 10^-51 |

Each is a dimensionless increment above the same exact smaller positive root v0 of the corresponding quadratic in Section 1 of the original note. The previous bounds remain valid. The improvement is 170–287 orders of magnitude **in the positive certified increment**, not in the threshold itself; the absolute improvements are still small. This is a revision of one research note, not five additional catalogue records.

## 1. Fixed spectral partition

Use exactly the projections, vector state, operators A,B,C,H, harmonic witness W, and parameters t,k,M,lambda,c0,g in Section 2 of the original note. In particular 0<t<=1/8, J=H-C>=0, W=<g>+k<J>, and A,B commute. Put s=x+y and p=xy in their joint spectrum. Both g and H are affine in p at fixed s. For 0<s<2 let theta interpolate between p_min=max(0,s-1) and p_max=s^2/4. The original note proves

g >= theta*(s/2-t)^2 + (1-theta)*c0*abs(s-1).

At s=0,2 use g=t^2,(1-t)^2 directly. Also 0<c0<=t^2<=1/64 and k>=c0, since (1-2t)^2<=M and 2(1-t)>=t. Both harmonic bounds defining H are nonnegative and at most s/2, by the scalar harmonic/arithmetic inequality and p>=max(0,s-1).

Let E_c be the spectral projection onto s<=1/2 and E_o=I-E_c. We establish three pointwise inequalities:

* On E_c, (x-t)^2 and (y-t)^2 are each <= g/c0.
* On E_c, s-2H <= g/c0.
* On E_o, H <= 2g/c0.

Proof on E_c: for 0<s<=1/2, write a=s/2-t. Then |a|<=1/4, (1-theta)<=2g/c0, and a^2<=g+(1-theta)/16. Moreover (x-y)^2=(1-theta)s^2<=g/(2c0). Thus (x-t)^2 <=2a^2+(x-y)^2/2 <=(2+1/(2c0))g <= g/c0, and the same holds for y. Direct calculation gives s-2H=lambda*(x-y)^2/s+(1-lambda)*(x-y)^2/(2-s). Each fraction is <=(1-theta)/2 on this region, so s-2H<=g/c0. At s=0 both x,y are zero and H=0, and these inequalities hold directly.

Proof on E_o: for 1/2<s<2, s/2-t>=1/8. Thus g>=theta/64+(1-theta)c0*abs(s-1). At p_max, H=s/2<=1. At p_min, if s<=1, the two terms defining H before weighting are 0 and (1-s)*s/(2-s), each <=abs(s-1); if s>=1 they are 2(s-1)/s and s-1, each <=2abs(s-1). Hence H<=theta+2(1-theta)*abs(s-1)<=2g/c0, since c0<=1/64. At s=2, H=1 and g=(1-t)^2; the bound holds directly. All inequalities follow pointwise, so functional calculus gives the corresponding positive operator inequalities on these subspaces.

## 2. Quadratic state-norm transfer

Write psi_c=E_c psi, psi_o=E_o psi, m=||psi_c||^2, and z=sqrt(W/c0). Positivity of g and J gives

|| (A-t) psi_c || <= z,
<J>_psi <= W/k,
<H>_psi_o <= 2 z^2.

Here expectations on unnormalized vectors are unnormalized. Since 0<=J<=H, triangle inequality yields

||J^(1/2) psi_c|| <= ||J^(1/2) psi||+||J^(1/2) psi_o|| <= (1+sqrt(2))z.

Consequently <J>_psi_c <= 6 z^2. No commutation of C or J with E_c is assumed. The projectivity and cross-party commutation identity in the original note now yields

(1/n) sum_i ||(P_i-Q_i)psi_c||^2
= <A+B-2C>_psi_c
= <A+B-2H>_psi_c+2<J>_psi_c <=13 z^2.

For D_n=ceil(sqrt(13n)), each mirror defect is <=D_n z. With S=sum P_i and alpha=nt, ||(S-alpha)psi_c||<=n z. Telescoping words of length ell<=3 exactly as in the original note (replace each rightmost Alice projection by its commuting Bob counterpart, with contractions) gives

|| (S-alpha)v psi_c || <= n(1+ell D_n)z.

A left word is a contraction, so the expectation of each contextual monomial a(S-alpha)v is bounded in absolute value by n(1+3D_n)z. This is not an operator-norm claim or a tracial argument.

## 3. Universal quantitative gap

Retain the two exact nontracial matrix sums-of-squares identities and their contextual coefficient bound B_* from Section 2 of the original note, with the same c, beta, gamma, and gap hypotheses. Their leading term is -c F. Let d>=d0>0, d0<=1, and set

K=c*(alpha-1)*d0/4,
z_*=min(t*d0/4, K/[2 B_* n(1+3 D_n)]).

Suppose W<=c0 z_*^2. Then z<=z_* and, since C<=H and H commutes with the partition, d<=<H>_psi_c+<H>_psi_o<=m+2z^2. Hence m>=d0/2 (using z<=t*d0/4<=d0/32). The common part of A satisfies <A>_psi_c >= t*m-z*sqrt(m) >= t*d0/4. Therefore the positive diagonal vector-state functional of the original note satisfies Tr_c(F)=beta*n*<A>_psi_c >= (alpha-1)*d0/4. Its residual expectations have total absolute value <= B_* n(1+3 D_n)z <=K/2. Applied to the same exact SOS identity, the positive functional of the sum of squares is thus <=-K+K/2<0, contradiction. We conclude

**W > c0 z_*^2.**

This argument replaces the former shrinking spectral neighborhoods by a fixed partition and a quadratic error estimate. It retains all the earlier measurement dilation, nontracial SOS algebra, universal word-transfer and closure hypotheses, rather than assuming synchronous measurements or a finite dimension.

## 4. Directed rational evaluation and robustness transfer

Use d0=1/20, the same exact rational root and t brackets as the immutable note, and the same directed lower c_l,K_l and upper B_u. With l<=t<=h, put z_l=min(l/80,K_l/[2 B_u n(1+3D_n)]) and W_l=l^2(1-2h)^2 z_l^2. These are rational lower bounds on z_* and c0 z_*^2, respectively. The included Python standard-library script independently checks the root brackets, gap containment, monotonicity and W_l>4*10^-E for the five stated exponents. It also checks that the next larger decimal step is not certified by this conservative 4-Lipschitz calculation (not a counterexample to that actual threshold). Its 16,810 finite exact scalar grid checks support, but do not replace, the universal pointwise inequalities proved above. Run python3 verify_linear_localization.py without -O.

The original note's white-noise Lipschitz estimate and all-nearby-table TV dual support identity apply without changes, with d>1/20 at each relevant endpoint and strict margin W_l>4*10^-E. For smaller noise v<v0 use the original harmonic inequality. On the closure, continuity gives W>=W_l for limits with d>1/20. Thus the five improved lower bounds follow, with exactly the same scope.

## 5. Attribution, limitations, and provenance

The probability families are those of Gazi et al., arXiv:2610.41448v1, October 30, 2026. The original note credits Rabanovych–Samoilenko and Kruglyak–Rabanovich–Samoilenko for projection-sum constructions and Chaturvedi–Pawłowski, arXiv:2611.21371v1, November 16, 2026, for the distinct information-causality witness. Primary abstract listings were refreshed December 11; limited same-scope searches found no stronger matching comparator but were not an exhaustive priority audit. The exact comparison in this addendum is to the author's immediately preceding public bounds and earlier analytical roots, not a claim of absolute priority.

No new native falsIF.ai execution occurred for this addendum; historical harmonic-component observation run 47774666857 is not certification of the original robustness theorem or this revision. Full native validation, formal kernels, independent human review and Governor release remain outstanding. This is owner-authorized public author-side disclosure. No third-party source files or restricted native material are redistributed. The original note and its reproducibility package remain immutable.
