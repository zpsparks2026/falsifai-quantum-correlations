# Addendum II: exact row-factorized nontracial SOS bounds

Zach Sparks — falsIF.ai — December 11, 2026. Author-side AI-assisted proof and reproducibility code using GPT-6.2 under the author's direction. This strengthens the five bounds of the [original note](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md) and the [quadratic-localization addendum](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/93b8e109f7600297cb1f7bb275a377e28bf0580e/harmonic-mean-bounds/quantitative-robustness/LINEAR_LOCALIZATION_ADDENDUM.md). The probability tables, smaller positive quadratic root v0 for each row, noise metrics and commuting-operator/closure scope are unchanged.

| Family | Metric | Prior increment | New increment above v0 |
|---|---|---:|---:|
| fixed 14 | white | 10^-57 | 10^-29 |
| fixed 14 | TV | 10^-57 | 10^-30 |
| optimized 9 | white | 10^-33 | 10^-18 |
| optimized 9 | TV | 10^-33 | 10^-18 |
| optimized 10 | TV | 10^-51 | 10^-26 |

**Theorem.** Each corresponding robustness threshold is at least v0 plus the indicated exact dimensionless increment. These are 15–28 orders of magnitude stronger increments than the preceding addendum; they are not improvements of that magnitude in the actual threshold, nor exact optima. The absolute improvements remain small.

## 1. Reuse the exact identities and localization

All notation and hypotheses are those of the two pinned notes. In particular, cross-commuting projections P_i,Q_i represent the binary effects by the separate auxiliary dilations, S=sum P_i, alpha=nt, beta=1-1/alpha, gamma=n-1/beta, and t lies in the stated scalar-sum gap. The vector xi=E_c psi of the fixed spectral partition has norm at most one. Write z=sqrt(W_t/c0), c0=t^2(1-2t)^2/(t^2+(1-t)^2), and D_n=ceil(sqrt(13n)). The quadratic-localization proof gives

|| (S-alpha) xi || <= n z,
|| (P_i-Q_i) xi || <= D_n z,
|| (A-t)xi ||, || (B-t)xi || <= z,
<H>_{psi_o} <= 2 z^2.

For a reduced word v of length ell<=3 in Alice projections it gives ||(S-alpha)v xi|| <= n(1+ell D_n)z by telescoping and cross-commutation; no trace assumption. For a polynomial f=sum c_v v of these words set L0=sum |c_v| and L1=sum |c_v|(1+|v|D_n). Then triangle and Cauchy–Schwarz give

|<f xi,(S-alpha) f xi>| <= n L0 L1 z.

This estimate uses only contractions and applies also to adjoint words. Coefficients of unreduced word lists may be used as upper bounds.

## 2. Exact row factors for the residuals

Use the original note's matrix V (column of P_i), F=diag(P_i)-VV*/alpha, D=F^2-F=V(S-alpha)V*/alpha^2, U_i=I-F e_i/beta. Write H_i=U_i D U_i*. The diagonal vector functional Tr_xi is positive but not necessarily tracial.

Set h0=1/(alpha beta)=1/(alpha-1) and T_k=1+k D_n. Since F_pp=beta P_p and F_pi=-P_p P_i/alpha for p!=i, multiplication gives exact row identities

(U_i V)_p = 0 if p=i; otherwise P_p+h0 P_p P_i.

For i!=j, (U_j U_i V)_j=0; at p=i the row is h0 P_i P_j+h0^2 P_i P_j P_i; at p distinct from i,j it is P_p+h0 P_p P_i+h0 P_p P_j+h0^2 P_p P_j P_i. To see the second identity, each row of U_i V has left support P_p; U_j annihilates row j and adds h0 P_p P_j times row j to other rows. Thus all adjoint rows have word lengths at most three.

For any column X, Tr_xi(X(S-alpha)X*) is the sum of <X_p* xi,(S-alpha) X_p* xi>. Applying the polynomial estimate row by row to V, U_iV and U_jU_iV proves

|Tr_xi(D)| <= B0 z,
|Tr_xi(H_i)| <= B1 z,
|Tr_xi(U_j H_i U_j*)| <= B2 z (i!=j),

where

B0 = n^2 T_1 / alpha^2,

B1 = n(n-1)(1+h0)(T_1+h0 T_2)/alpha^2,

B2 = n/alpha^2 [(n-2)(1+h0)^2(T_1+2h0 T_2+h0^2 T_3)
                  +(h0+h0^2)(h0 T_2+h0^2 T_3)].

No operator trace cyclicity, scalar sum assumption or commutation of the state with Alice projections is used. In particular this is not the falsified relaxation that independently maximizes spectral positive parts.

Recall the exact first-gap SOS identity from the original note, sum K_i*K_i=-cF-beta D+beta^2 sum H_i, c=beta(1-n beta). For the other gaps its second SOS identity is sum_{i!=j}L_ij*L_ij=-cF-(gamma-1)D/beta-sum H_j/beta+sum_{i!=j}U_j H_i U_j*, c=gamma(1-gamma). Both left sides are positive. The residual magnitudes under Tr_xi are therefore at most R z, with

R = beta B0+n beta^2 B1 (first gap),

R = (1-gamma)B0/beta+n B1/beta+n(n-1)B2 (second gap).

All quantities are positive on the respective open gaps.

## 3. Sharper common-vector mass bound

Assume d>=d0>0, d0<=1. Since H commutes with the partition and H<=(A+B)/2, writing m=||xi||^2 gives d<=<H>_psi<=t m+z sqrt(m)+2z^2. Also <A>_xi>=t m-z sqrt(m). Consequently <A>_xi>=d0-2z-2z^2>=d0/2 whenever z<=d0/8 (use d0<=1). It follows that Tr_xi(F)=beta n<A>_xi>=beta n d0/2.

Set K=c beta n d0/2 and z_* = min(d0/8,K/(2R)). If W_t<=c0 z_*^2 then z<=z_* and the appropriate positive SOS has diagonal vector expectation <=-K+R z<=-K/2<0, impossible. Hence W_t>c0 z_*^2 on every such commuting model. This uses the exact operator identities at arbitrary dimension, not a numerical finite test.

## 4. Directed rational verification and transfer

Use d0=1/20. The included standalone Node script starts from the prior exact v0 brackets, checks positivity of the derivative, bisects the smaller root 40 times by exact rational arithmetic, checks fractional-linear monotonicity, and rounds the enclosing t bounds l,h outward to denominator 10^12. Let alpha_l=nl, alpha_h=nh, beta_l=1-1/alpha_l, beta_h=1-1/alpha_h, gamma_l=n-1/beta_l, gamma_h=n-1/beta_h. For the first gap c_l=beta_l(1-n beta_h), otherwise c_l=gamma_l(1-gamma_h). Bound B0,B1,B2 from above by replacing alpha by alpha_l and h0 by 1/(alpha_l-1), all coefficients nonnegative. Bound R from above with beta_h in positive first-gap numerators, or (1-gamma_l)/beta_l and 1/beta_l in second-gap terms. Then K_l=c_l beta_l n/40 and z_l=min(1/160,K_l/(2R_u)), W_l=l^2(1-2h)^2 z_l^2. Since c0>=l^2(1-2h)^2, W_t>W_l.

For the white-noise path its affine W_t slope has absolute value <= L=|r'|+h^2|w'|+2h|d'|, with r',w',d' the exact slopes in Section 1 of the original note. The exact uniform TV-support dual inequality proved there bounds W_t for every nearby table by (1-1/n-t^2)(epsilon-v0) at t=d(v0)/w(v0). For epsilon>=v0 this is <=L(epsilon-v0) with L=1-1/n; epsilon<v0 is already excluded by the harmonic witness (or the same negative support bound). At v0 the affine support witness vanishes. The script checks L*10^-E<W_l and q-v_hi-10^-E>1/20 for each claimed E, and the preceding harmonic inequality excludes smaller noise fractions. Hence all tables of distance/noise <=v0+10^-E are excluded by a strict margin. These inequalities extend to limits because d>1/20 there and W_t is continuous, so W_t>=W_l on the relevant closure. This proves the theorem for commuting binary effects, and for every smaller quantum model and its limits.

Run node verify_row_sos.cjs. Output is row_sos_output.json. It also independently replays 4,473 exact noncommutative row identities and 4,473 coefficient controls in the free projection algebra, and rejects 3,752 omitted-cubic-term mutations. These checks supplement the general algebra above. A separate author-side Fraction replay using literal row term lists produced the same exponents 29,30,18,18,26. An initial verifier syntax error was repaired before the successful run; no result was inferred from that failure.

## 5. Provenance and limitations

The probability families originate with Gazi et al., arXiv:2610.41448v1 (30 October 2026). The original proof credits the classical projection-sum methods of Rabanovych–Samoilenko and Kruglyak–Rabanovich–Samoilenko. Chaturvedi–Pawłowski, arXiv:2611.21371v1 (16 November 2026), supply a distinct information-causality witness. Their primary abstract listings were refreshed December 11; limited same-scope searches, including Feng's public catalogue contributions, identified no matching stronger comparator, not an exhaustive priority search. The exact claimed improvement here is over the author's prior publicly posted lower bounds, not a world-record or priority claim.

No third-party source files, restricted native evidence or private data are redistributed. No new native falsIF.ai execution, Governor disposition, Lean/Nanoda certificate, independent human verification, or catalogue acceptance is claimed. Prior harmonic-core run 47774666857 is only partial observation evidence. This is owner-authorized public author-side disclosure; the exact chord and five optimal thresholds remain open. This addendum revises the existing quantitative robustness note; it is not five new records.
