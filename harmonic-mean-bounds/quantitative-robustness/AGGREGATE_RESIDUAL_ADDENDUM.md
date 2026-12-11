# Addendum III: aggregate mirror-transfer residuals
Zach Sparks — falsIF.ai — December 11, 2026. Author-side AI-assisted derivation and exact arithmetic using GPT-6.2. This addendum strengthens the same five lower bounds in the [original note](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md), [quadratic localization](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/93b8e109f7600297cb1f7bb275a377e28bf0580e/harmonic-mean-bounds/quantitative-robustness/LINEAR_LOCALIZATION_ADDENDUM.md) and [row factorization](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/4e8d151108db376690277f469be09ca12bcf01fa/harmonic-mean-bounds/quantitative-robustness/ROW_FACTORIZATION_ADDENDUM.md). Same probability tables, exact smaller positive quadratic roots v0, metrics, and commuting-operator scope.

| Family | Metric | Previous increment above v0 | New increment above v0 |
|---|---|---:|---:|
| fixed 14 | white | 10^-29 | 10^-17 |
| fixed 14 | TV | 10^-30 | 10^-18 |
| optimized 9 | white | 10^-18 | 10^-11 |
| optimized 9 | TV | 10^-18 | 10^-12 |
| optimized 10 | TV | 10^-26 | 10^-16 |

**Theorem.** The corresponding threshold is at least v0 plus the indicated exact dimensionless increment, with all assumptions and scope of the pinned original note. This is a strengthening by 6–12 orders of magnitude of the guaranteed positive increments, not of the thresholds themselves. No exact optimum, external record or priority claim.

## 1. Setup and a second-order mirror estimate
Retain the exact dilation, spectral partition, scalar harmonic inequality and two nontracial matrix SOS identities in the pinned notes. Write xi=E_c psi, z=sqrt(W_t/c0), S=sum P_i, alpha=nt, beta=1-1/alpha, gamma=n-1/beta, h=1/(alpha-1), E=S-alpha I, D_n=ceil(sqrt(13n)). The localization estimates give ||xi||<=1, ||E xi||<=n z, ||E||<=n (0<=S<=nI, 0<alpha<n), ||(P_i-Q_i)xi||<=D_n z. For any Alice word v of length ell, the reversed Bob word differs on xi by at most ell D_n z, via the same telescoping contractions as in the previous note. This holds for every finite ell, not just ell<=3. For an Alice polynomial f with real coefficients let a=sum abs coefficients, b=sum abs coefficients times word length; these may be upper bounds from unreduced word lists. Let fbar be its reversed Bob polynomial. Then ||fbar||<=a, ||(f-fbar)xi||<=b D_n z. All Bob words commute with E. Expanding f xi=fbar xi+e and using ||E fbar xi||<=a n z gives
|<f xi,E f xi>-<fbar xi,E fbar xi>| <= n(2abD_n+b^2 D_n^2) z^2.
Reversal is an anti-homomorphism preserving adjoints; fbar* fbar is the Bob mirror of f f*. The latter polynomial has weighted word-length bound 2ab. Thus ||(fbar* fbar-f f*)xi||<=2ab D_n z, and Cauchy–Schwarz with E xi proves
|<f xi,E f xi>-Re<E xi,f f* xi>| <= J(a,b) z^2,
J(a,b)=n(4ab D_n+b^2 D_n^2).
No traciality of the state, or commutation between Alice projections, is assumed.

## 2. Exact aggregate identities
Let V be the column of P_p, F=diag(P_p)-VV*/alpha, D=F^2-F=VEV*/alpha^2, U_i=I-Fe_i/beta, H_i=U_i D U_i*. As in the row note, (U_i V)_p=M_ip=P_p B_i for p!=i, zero otherwise, B_i=I+h P_i. Let R_i=sum_p M_ip, and T0=S, T1=sum_{i,p} M_ip* M_ip, T2=sum_{i!=j,p} (U_j U_i V)_p* (U_j U_i V)_p. Write a0=alpha, a1=alpha(n+alpha h), a2=(n-2-h)a1+2hn alpha^2. Exact identities in the free projection algebra:
T1=n alpha I+alpha h S+sum_i B_i E B_i,
R_i=alpha I+E B_i,
T2=(n-2-h)T1+2h sum_i R_i* R_i+h^2 sum_{i,p} M_ip* E M_ip.
For the first two, use sum_{p!=i} P_p=S-P_i and (alpha-1)(1+h)=alpha, so B_i(alpha I-P_i)B_i=alpha I+alpha h P_i. For the third, each column M_i has left support P_p. Under U_j, row j becomes zero and other rows become M_ip+h P_p M_ij. For fixed i, summing squared row norms over all j gives (n-1-2h-h^2)sum_p M_ip* M_ip +2h R_i*R_i+h^2 sum_p M_ip* S M_ip: expand each square, use sum over p!=j of P_p=S-P_j and the left supports. The j=i term is exactly sum_p M_ip* M_ip because M_ii=0. Subtract it and insert S=alpha I+E, using h^2(alpha-1)=h. This gives the third identity after summing i. These are polynomial identities, not scalar-sum assumptions.

To control deviations from a_k I, the telescoping mirror argument gives ||E v xi||<=n(1+ell D_n)z. Define L=n[1+h(1+D_n)] and
C0=n,
C1=alpha h n+n(1+h)L,
C2=|n-2-h| C1+2hn[alpha L+alpha(1+h)n+(1+h)n L]+h^2 n(n-1)(1+h)n[(1+D_n)+h(1+2D_n)].
Then ||(T_k-a_k I)xi||<=C_k z. Indeed ||E B_i xi||<=L z, ||B_i||<=1+h, and the first identity gives C1. Since R_i=alpha I+E B_i, expand R_i*R_i-alpha^2 I=alpha(E B_i+B_i E)+B_i E^2 B_i; the displayed bracket bounds its action on xi. Also ||M_ip||<=1+h and ||E M_ip xi||<=n[(1+D_n)+h(1+2D_n)]z. Substitute into the third identity. The k=0 assertion is ||E xi||<=n z.

## 3. Sum residuals before estimating
Use positive diagonal vector functional Tr_xi. For k=0,1,2 let Z_k be respectively Tr_xi(D), sum_i Tr_xi(H_i), sum_{i!=j} Tr_xi(U_j H_i U_j*). Each equals alpha^-2 times the corresponding row sum of <f xi,E f xi> with f the adjoint row. Let
J0=n J(1,1),
J1=n(n-1) J(1+h,1+2h),
J2=n(n-1) J(h+h^2,2h+3h^2)+n(n-1)(n-2) J((1+h)^2,1+4h+3h^2).
The row classes are exactly those of the pinned row-factorization note: for the double row p=j zero, p=i gives two terms of lengths 2,3; p distinct from i,j gives terms of lengths 1,2,2,3. Taking adjoints leaves the coefficient and length bounds unchanged. Section 1, followed by Section 2 and ||E xi||<=n z, therefore proves
|Z_k-alpha^-2 a_k <xi,E xi>| <= Q_k z^2, Q_k=(J_k+n C_k)/alpha^2.
The first-gap SOS is -c F-beta D+beta^2 sum H_i with c=beta(1-n beta)>0; the second-gap SOS is -c F+(1-gamma)D/beta-sum H_i/beta+sum U_j H_i U_j* with c=gamma(1-gamma)>0. Both left sides are sums of adjoint squares, hence nonnegative under Tr_xi. Combining the aggregate estimates, the signed residual is at most n |mu| z+Q z^2, where
first gap: mu=n beta^2/alpha, Q=beta Q0+beta^2 Q1;
second gap: mu=(n(n-1)-1/beta^2)/alpha, Q=(1-gamma)Q0/beta+Q1/beta+Q2.
The exact linear coefficients follow by substituting a0,a1,a2 and h=1/beta-1; in particular the signed first-order pieces must be combined before taking absolute values. The scalar expectation <xi,E xi> is real and has absolute value <=n z. The remainder bound uses triangle inequality only.

## 4. Directed exact bound and transfer
Set d0=1/20. If z<=d0/8, the mass argument in the pinned row note gives Tr_xi(F)>=beta n d0/2 whenever d>=d0. Set K=c beta n d0/2. For a rational z_l>0 with z_l<=d0/8 and n |mu| z_l+Q z_l^2<K, supposing W_t<=c0 z_l^2 contradicts positivity of the relevant SOS. This holds in arbitrary dimension and for commuting binary effects via the original separate-auxiliary dilation. The supplied Python standard-library verifier computes exact root brackets by 65 bisections, rounds t outwards to denominator 10^12, uses directed bounds on alpha,beta,gamma,h and all nonnegative expressions in C_k,J_k,Q_k, and evaluates the absolute linear coefficient at the two beta endpoints (the numerator is monotone). It finds a rational z_l by bisection rounded down to denominator 10^18, then verifies the strict residual margin and W_l=l^2(1-2u)^2 z_l^2 with l<=t<=u. Here c0>=l^2(1-2u)^2. The exact white path slope bound and uniform all-nearby-table TV support inequality from the original/row notes imply W_t<=L_noise(v-v0) for the relevant interval; for TV take L_noise=1-1/n, for white use |r'|+u^2|w'|+2u|d'|. For v<v0 the harmonic inequality already excludes the table. The verifier checks L_noise*10^-E<W_l and q-v_hi-10^-E>d0 for every row. Thus no table in the indicated noise/distance interval can be quantum. The strict margin extends to limits by continuity and d>d0, as in the prior notes. All five claimed exponents are exact, not computed from floating approximations.

Run python3 aggregate_residual_verify.py and python3 aggregate_identity_verify.py (without -O). The second script verifies the aggregate and row identities independently in the free projection algebra at five rational alpha values and checks two scalar linear-coefficient formulas; the general symbolic proof above is the universal argument, not these finite evaluations. The exact calculations passed 4,148 row identities and 15 algebraic mutation controls. The larger decimal step fails this conservative calculation, not necessarily the actual threshold. Source code is original; no third-party data redistributed.

## 5. Attribution and status
Gazi et al., arXiv:2610.41448v1, 30 October 2026, introduced the families. Classical projection-sum constructions: Rabanovych–Samoilenko (2001), Kruglyak–Rabanovich–Samoilenko (2002). Chaturvedi–Pawłowski, arXiv:2611.21371v1, 16 November 2026, give distinct information-causality witnesses. References and links are in the pinned original note. A limited current search on December 11 (including Feng's public contributions) did not establish a stronger same-scope comparator; no external priority assertion is made. The exact comparison is to the author's preceding public bounds. No new native falsIF.ai execution, Governor disposition, formal kernel certification, independent human verification, or catalogue acceptance is claimed; historic harmonic-core partial observation is not certification of this addendum. This is author-side owner-authorized public disclosure and a revision of the quantitative robustness package, not a separate five-record count. Exact chord and robustness optima remain unresolved.
