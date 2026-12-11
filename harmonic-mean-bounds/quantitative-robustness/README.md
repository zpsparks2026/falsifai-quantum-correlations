# Explicit positive improvements to five exceptional quantum robustness lower bounds

**Zach Sparks — falsIF.ai — December 11, 2026.** Public research note, version 1. AI-assisted derivation, code and author-side review using GPT-6.2 under the author's direction. Independent third-party and full native/kernel verification pending. These are lower bounds, not exact optima, certified catalogue records, peer-reviewed results or claims of absolute priority.

## 1. Scope, definitions and results

For two parties with \(n\) inputs and binary outcomes, define the base probability table
\[
p_0(00,01,10,11\mid i,j)=(q\delta_{ij},\,m_0-q\delta_{ij},\,m_0-q\delta_{ij},\,1-2m_0+q\delta_{ij}).
\]
Use the fixed family \(q=1/17,m_0=3/17\), or the optimized family
\[
q=\frac{n^2}{17n^2-80n+64},\qquad m_0=\frac{3n^2-18n+16}{17n^2-80n+64}.
\]
These are the Gazi et al. families [1]; only the displayed explicit probability tables are needed here. The three particular base tables are valid: for fixed 14, \((q,m_0)=(1,3)/17\); optimized 9, \((81,97)/721\); optimized 10, \((100,136)/964\). All four probabilities are nonnegative and sum to one.

Write \(d\) for the matched mean of \(p(00)\), \(r\) for the independent uniform-input mean of \(p(00)\), and \(w\) for the matched mean of agreement. Put \(w_0=1-2m_0+2q\). White-noise fraction \(v\) is the convex mixture with the uniform probability table, so
\[
d(v)=q+(1/4-q)v,\quad r(v)=q/n+(1/4-q/n)v,\quad w(v)=w_0+(1/2-w_0)v.
\]
For the maximum-context total variation (TV) metric \(\max_{ij}\frac12\sum_{ab}|p(ab\mid i,j)-p_0(ab\mid i,j)|\), use the affine witness support path
\[
d(v)=q,\qquad r(v)=q/n+(1-1/n)v,\qquad w(v)=w_0-v.
\]
For each row below let \(v_0\) be the smaller positive root of \(r(v)w(v)-d(v)^2=0\) for that path. The previous December 2 author manuscript, Sections 5–6 and Appendix A, derives these roots as strict lower bounds and leaves the five exact thresholds unresolved. This note quantifies the strict gap; it does not solve the exact-threshold or full nonsynchronous chord problem.

**Theorem.** For each row, the white-noise threshold or the distance to the commuting-operator quantum set (and thus to each smaller quantum set, including the finite-dimensional closure) is at least \(v_0+10^{-E}\).

| Family | Metric | Exact polynomial \(r(v)w(v)-d(v)^2\), coefficients \(A,B,C\) in descending order | \(E\) |
|---|---|---|---:|
| fixed 14 | white | \(-3289/32368,\ 95/578,\ -1/4046\) | 343 |
| fixed 14 | TV | \(-13/14,\ 12/17,\ -1/4046\) | 344 |
| optimized 9 | white | \(-1057699/8317456,\ 395825/2079364,\ -360/519841\) | 203 |
| optimized 9 | TV | \(-8/9,\ 5431/6489,\ -360/519841\) | 203 |
| optimized 10 | TV | \(-9/10,\ 991/1205,\ -135/116162\) | 308 |

All increments are dimensionless fractions, not percentages. The bounds are deliberately conservative and far below experimental precision. The comparison is to the exact analytic witness roots, not to rounded approximations or a claim that no stronger external bound exists.

## 2. Quantitative harmonic witness

Use a vector state \(\psi\) of norm one on a Hilbert space with cross-commuting binary effects. Arbitrary states reduce to vector states by GNS. Simultaneously dilate all Alice effects to projections using the same Alice auxiliary qubit, and all Bob effects using a separate Bob auxiliary qubit. For an effect \(E\), the block projection
\[
\begin{pmatrix}E&\sqrt{E(I-E)}\\\sqrt{E(I-E)}&I-E\end{pmatrix}
\]
is self-adjoint and idempotent. Functions of cross-commuting effects commute; the auxiliaries are separate. Compression to their two zero basis coordinates preserves every cross product and complementary outcome. Thus the probabilities are realized by cross-commuting projections \(P_i,Q_i\), without dimension restriction.

Set \(A=\sum_iP_i/n,\ B=\sum_iQ_i/n,\ C=\sum_iP_iQ_i/n\). Then \(A,B\) commute, \(0\le C\le A,B\), and \(0\le I-A-B+C\le I-A,I-B\). Use the harmonic function \(h(x,y)=2xy/(x+y)\), extended by zero at the origin. The [pinned fixed-box operator proof](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md) establishes \(C\le h(A,B)\) and \(C\le A+B-I+h(I-A,I-B)\) by the variational parallel-sum argument, and is reproduced there in full.

For \(0<t\le1/8\) define \(k=2t(1-t)\), \(M=t^2+(1-t)^2\), \(\lambda=(1-t)^2/M\), and
\[
H=\lambda h(A,B)+(1-\lambda)(A+B-I+h(I-A,I-B)).
\]
Thus \(H\ge C\ge0\). In the joint spectrum let \(s=x+y,p=xy\), and let \(g(x,y)=xy+t^2(1-x-y)-kH(x,y)\). For \(0<s<2\) it is affine in \(p\) on \([\max(0,s-1),s^2/4]\). At the upper endpoint it equals \((s/2-t)^2\); at the lower endpoint it is at least \(c_0|s-1|\), where \(c_0=t^2(1-2t)^2/M\). Indeed the lower endpoint coefficients are bounded below by \(t^2-k(1-\lambda)=c_0\) for \(s\le1\), and \(1-t^2-k(1+\lambda)=(1-t)^2(1-2t)^2/M\ge c_0\) for \(s\ge1\). The endpoints \(s=0,2\) give \(t^2,(1-t)^2\). Consequently
\[
W_t=r+t^2w-2td=\langle\psi,[g(A,B)+k(H-C)]\psi\rangle\ge0.
\]
Both summands are positive. If \(w>0\), setting \(t=d/w\) in the full harmonic inequality (valid for all \(t\in[0,1]\), as proved in the pinned note) gives \(d^2\le rw\), since \(0\le d\le w\); if \(w=0\) then \(d=0\).

### Quantitative gap statement

Suppose \(n,t\) lie in any of these open intervals:
\[
n=9,\ t\in(1/9,1/8);\quad n=10,\ t\in(1/9,9/80);\quad n=14,\ t\in(1/13,13/168).
\]
Given \(d\ge d_0>0\), \(d_0\le1\), set
\[
\alpha=nt,\quad \beta=1-1/\alpha,\quad \gamma=n-1/\beta,\quad u=n+2n^2/\beta .
\]
In the first gap (\(n=9\)) put \(c=\beta(1-n\beta)\), \(B_*=(n^2/\alpha^2)(\beta+n\beta^2u^2)\). In the other two gaps put \(c=\gamma(1-\gamma)\),
\[
B_*=(n^2/\alpha^2)\big((1-\gamma)/\beta+nu^2/\beta+n(n-1)u^4\big).
\]
Here \(c>0\). Define
\[
K=c(\alpha-1)d_0/4,\quad q_*=\min\{1/16,t/4,d_0/12,K/[2B_*n(1+66n)]\},
\quad \rho=q_*^4,\quad \eta=\rho/8,\quad g_*=c_0\rho^2/1024.
\]
We prove
\[
\boxed{W_t>\rho\min(k,g_*)}.
\]

### Localization and mirror transfer

Suppose the displayed strict inequality fails. For \(0<s<2\) write \(\theta=(p-p_{\min})/(p_{\max}-p_{\min})\). On \(g\le g_*\), the bound
\[
g\ge\theta(s/2-t)^2+(1-\theta)c_0|s-1|
\]
implies either \(|s/2-t|<\eta\) or \(|s-1|<\eta\): otherwise \(\theta\le c_0/16\) and \(1-\theta\le\eta/16\), impossible. Endpoints \(s=0,2\) are outside \(g\le g_*\). In the first region \(s<1/2\), so \(1-\theta\le2g_*/c_0=\eta^2/8\), hence \(|x-y|^2=4(1-\theta)(p_{\max}-p_{\min})\le1-\theta\). Thus both \(|x-t|,|y-t|<2\eta\le\rho\). In the second region \(s/2-t\ge1/4\), so \(\theta\le16g_*\le\eta^2\), \(p\le\eta+\eta^2/4\), and \(\max(x,y)\ge1/3\). Consequently \(\min(x,y)\le4\eta\le\rho\) and \(\max(x,y)\ge1-5\eta\ge1-\rho\).

The two kinds of regions are disjoint. Use their spectral projections to decompose \(\psi=\psi_c+\psi_L+\psi_R+\psi_b\), where \(c\) is the common region, \(L,R\) are the two unilateral regions, and \(b\) has \(g>g_*\). These vectors are orthogonal. Since \(\langle g\rangle\le W_t\), \(\|\psi_b\|^2\le W_t/g_*\le\rho\). As \(C\le A,B,I\), each of \(C^{1/2}\psi_L,C^{1/2}\psi_R,C^{1/2}\psi_b\) has norm at most \(\sqrt\rho\). Put \(m=\|\psi_c\|^2,d_c=\langle\psi_c,C\psi_c\rangle\). Both \(C^{1/2}\psi\) and \(C^{1/2}\psi_c\) have norm at most one, so \(|d-d_c|\le6\sqrt\rho\). On the common region each harmonic upper bound is at least \(t-3\rho\) (use \(h(x,y)\ge\min(x,y)\), and the analogous complementary bound). Therefore \(H\ge0\) everywhere and \(d\ge(t-3\rho)m-W_t/k\).

On the common vector,
\[
\begin{aligned}
\frac1n\sum_i\|(P_i-Q_i)\psi_c\|^2
&=\langle\psi_c,(A+B-2C)\psi_c\rangle\\
&\le8\rho m+2W_t/k+12\sqrt\rho\le22\sqrt\rho.
\end{aligned}
\]
Here cross-party commutation and projectivity give the first equality, and \(W_t/k\le\rho\). Each individual mirror defect is at most \(\sqrt{22n}\,q_*\le22nq_*\). Also \(S=\sum P_i\) satisfies \(\|(S-\alpha)\psi_c\|\le n\rho\).

For an Alice word \(v\) of length \(\ell\le3\), replace its rightmost projection on \(\psi_c\) by its Bob counterpart, commute that Bob projection across the remaining Alice letters, and repeat. The accumulated norm error is at most \(22n\ell q_*\) by telescoping contractions; the replacement word is a reversed Bob word and commutes with \(S-\alpha\). Since \(\|S-\alpha\|\le n\), we obtain
\[
\|(S-\alpha)v\psi_c\|\le n(\rho+66nq_*)\le n(1+66n)q_* .
\]
For every Alice word \(a\) on the left of length at most three, the absolute expectation of \(a(S-\alpha)v\) on \(\psi_c\) is therefore at most this same bound. This is a state-norm argument, not a global operator-norm approximation or a trace assumption.

### Explicit nontracial matrix sums of squares

Work with \(n\times n\) operator matrices. Let \(V\) be the column with entries \(P_i\), \(E=\operatorname{diag}(P_i)\), \(F=E-VV^*/\alpha\), \(D=F^2-F\), \(e_i\) the scalar diagonal matrix unit. Then \(F=F^*\), \(D=V(S-\alpha)V^*/\alpha^2\), \(F_{ii}=\beta P_i\), \(F_{ji}P_i=F_{ji}\), and \(P_iF_{ik}=F_{ik}\). These follow by multiplication and \(P_i^2=P_i\).

Let \(G_i=Fe_iF,\ K_i=\beta F-G_i,\ U_i=I-Fe_i/\beta,\ V_i=U_i^*\), \(T_i=K_i/\beta=U_iF=FV_i\). In particular \(Fe_iFe_iF=\beta G_i\); \(U_i^2=U_i,V_i^2=V_i\). Expanding \(K_i^2-\beta K_i\) using \(F^2=F+D\), \(FG_i-G_i=De_iF\), \(G_iF-G_i=Fe_iD\), and \(G_i^2-\beta G_i=Fe_iDe_iF\) gives
\[
K_i^2-\beta K_i=\beta^2U_i D V_i.
\]
Summing and using \(\sum G_i=F^2\) gives the first-gap identity
\[
\sum_i K_i^*K_i=-cF-\beta D+\beta^2\sum_i U_i D V_i .
\]
This is exact, without imposing a scalar-sum relation.

For the second gap set \(H_i=T_i^2-T_i=U_i D V_i\), so \(\sum_i T_i=\gamma F-D/\beta\). Idempotence gives \(U_iFV_i=T_i\). Put \(L_{ij}=U_i F V_j\). Then \(L_{ij}^*L_{ij}=U_j T_i^2 V_j\) since \(L_{ij}^*=U_j F V_i\) and \(FV_iU_iF=T_i^2\). For fixed \(j\), sum over \(i\ne j\), substitute \(T_i^2=T_i+H_i\) and \(U_j T_j V_j=T_j\):
\[
\sum_{i\ne j}L_{ij}^*L_{ij}=(\gamma-1)T_j-H_j/\beta+\sum_{i\ne j}U_jH_iV_j .
\]
Hence
\[
\sum_{i\ne j}L_{ij}^*L_{ij}
=-cF-(\gamma-1)D/\beta-\sum_jH_j/\beta+\sum_{i\ne j}U_jH_iV_j.
\]
The sum on the left is positive, again without a trace assumption.

For the residuals on both right sides, use the coefficient \(\ell_1\) norm (sum of absolute coefficients of all monomials in all entries), which is submultiplicative; reducing adjacent \(P_i^2\) cannot increase it. The bounds are \(\|E\|_{\ell_1}=n,\|V\|_{\ell_1}=n,\|F\|_{\ell_1}\le 2n^2,\|U_i\|_{\ell_1},\|V_i\|_{\ell_1}\le u\). Treat \(S-\alpha\) as one unexpanded marked factor in \(D\); its contextual coefficient sum is at most \(n^2/\alpha^2\). The contexts around that factor have word length at most two for \(U_iDV_i\) and at most three for \(U_jU_i D V_iV_j\): entries of \(U_iV\) are sums of \(P_p,F_{pi}P_i=F_{pi}\); in \(U_jU_iV\) the additional product \(F_{pj}F_{ji}P_i\) reduces its adjacent shared projection \(P_j\) and endpoint \(P_i\), leaving length at most three. Adjoints give the other contexts. The coefficient sums for all residuals are bounded by the displayed \(B_*\) by triangle inequality and submultiplicativity.

Apply the positive diagonal vector-state functional \(\operatorname{Tr}_c(X)=\sum_i\langle\psi_c,X_{ii}\psi_c\rangle\) (not a tracial state). Each left side is nonnegative; the absolute residual expectation is at most \(B_*n(1+66n)q_*\le K/2\) by mirror transfer. Meanwhile \(d_c\ge d_0-6\sqrt\rho\ge d_0/2\) and \(m\ge d_c\). Consequently
\[
\operatorname{Tr}_c(F)=\beta\langle\psi_c,S\psi_c\rangle\ge\beta n(t-\rho)m\ge(\alpha-1)d_0/4.
\]
The leading term is at most \(-K\), giving the contradiction \(\operatorname{Tr}_c(\text{sum of squares})\le-K/2<0\). This proves the quantitative gap statement. The complement-frame construction underlying these identities is classical [2,3]; the finite-degree residual estimate above is supplied explicitly.

## 3. Exact arithmetic and transfer to robustness

Take \(d_0=1/20\). For each row the included dependency-free BigInt script checks exact rational brackets for the smaller positive root and for \(t_*=d(v_0)/w(v_0)\). The brackets lie strictly inside the required gaps, and the polynomial is strictly increasing from zero through the upper root bracket. The bracket for \(t_*\) follows by monotonicity of this fractional-linear function. Thus no approximate irrational parameters enter the proof.

For \(t_*\in[l,h]\), all interval bounds in the script are directed: \(\alpha_l=nl,\alpha_h=nh,\beta_l=1-1/\alpha_l,\beta_h=1-1/\alpha_h,\gamma_l=n-1/\beta_l,\gamma_h=n-1/\beta_h\). Use \(c_l=\beta_l(1-n\beta_h)\) for the first gap, \(c_l=\gamma_l(1-\gamma_h)\) otherwise. Bound \(B_*\) above using \(\alpha_l\) in the denominator, \(u_u=n+2n^2/\beta_l\), \(\beta_h\) in first-gap numerators, and \(\gamma_l,\beta_l\) in second-gap fractions. Then \(K_l=c_l(\alpha_l-1)/80\), and a lower bound \(q_l\) for \(q_*\) is obtained by replacing \(t,K,B_*\) by \(l,K_l,B_u\) in its minimum. Since \(M\le1\), \(c_0\ge l^2(1-2h)^2\); \(k\ge2l(1-h)\). With \(\rho_l=q_l^4\) the resulting positive lower bound is
\[
W_l=\rho_l\min\{2l(1-h),\ l^2(1-2h)^2\rho_l^2/1024\}.
\]
The exact arithmetic verifies \(W_l>10^{-e}\) and \(4\cdot10^{-(e+1)}<W_l\), where \(e=E-1\) for each displayed row. Hence \(W_{t_*}>W_l\) on the stated model with \(d\ge d_0\). The weaker non-strict bound \(W_{t_*}\ge W_l\) passes to limits by continuity. Equivalently, for closure models one can use compactness of the state space of the universal unital C*-algebra of cross-commuting projections, or the strict margin in the following argument and limits with \(d>d_0\).

For white noise, the path has \(W_{t_*}(v_0)=0\). The three affine slopes of \(r,w,d\) have absolute value at most one, so \(|W_{t_*}(v)-W_{t_*}(v_0)|\le4|v-v_0|\). Also \(d(v)\ge1/17>1/20\). Thus \(v\in[v_0,v_0+10^{-E}]\) gives \(W_{t_*}<W_l\), a contradiction. For \(v<v_0\) the basic harmonic inequality excludes the table since \(rw-d^2<0\).

For TV we must exclude *all* nearby tables, not only the affine support path. Average a candidate over simultaneous input permutations and party interchange. This preserves the quantum models (convex mixtures via direct sums), leaves \(d,r,w\) invariant, and cannot increase the maximum-context TV distance to the symmetric base. Let \(x\) be the change of matched \(00\), \(y\) the change of either common marginal and \(z\ge0\) the change of unmatched \(00\). The changes of the four probabilities are \((X,y-X,y-X,X-2y)\) with \(X=x,z\). If the TV distance is at most \(\epsilon\), the event characterization of TV gives \(z\le\epsilon,\ y-z\ge-\epsilon/2,\ x-y\ge-\epsilon/2\) by applying it to \(00\) or to the union of \(01,10\). Put \(\kappa=1-1/n,\ \Gamma=2t(1-t)-1/n\). The change of the witness from its base value is \(\Delta=\kappa z-\Gamma x-2t^2y\). Exactly,
\[
(\kappa-t^2)\epsilon-\Delta
=(1-2t)(\epsilon-z)+(\Gamma+2t^2)(y-z+\epsilon/2)+\Gamma(x-y+\epsilon/2)\ge0
\]
for \(1/n\le t<1/2\). In particular the upper bound is uniform over all nearby quantum tables. At the support path \(x=0,y=v_0/2,z=v_0\) the dual slack vanishes and \(W_{t_*}=0\) by the root definition. Thus any table at TV distance \(\epsilon\le v_0+10^{-E}\) has \(W_{t_*}\le(\kappa-t_*^2)(\epsilon-v_0)\le10^{-E}<W_l\). The root brackets are all below \(1/250\); the script checks \(q-(v_{\rm hi}+10^{-E})>1/20\), so each such table has \(d>1/20\). This contradicts the quantitative gap. This also excludes closures, since the strict distance and witness margins hold in the limit. The theorem follows. No assertion of an attained nearest point or exact optimum is needed.

## 4. Reproducibility, scope and attribution

Run the supplied dependency-free script with node verify.cjs. It checks exact root polynomials/brackets, derivative and fractional-linear monotonicity, strict interval inclusion in the classical projection gaps, the directed residual bounds, all five explicit decimal-power improvements and rejection of a much larger claimed certified increment. This arithmetic checks constants; the analytic state-norm and sums-of-squares argument above is the universal proof. The negative controls do not purport to construct counterexamples to larger *actual* robustness bounds.

This work uses the earlier fixed-box harmonic inequality and the classical scalar-sum projection gaps, and addresses the five exceptions of the author's December 2 research manuscript. Gazi et al. introduced the input families [1]. Chaturvedi–Pawłowski [4] give a different information-causality result and exact-zero-face witness. Neither a complete external priority determination nor a claim that these very small improvements beat every other robustness bound is made. The exact five optima remain open in this work.

Historical native falsIF.ai observations of harmonic core components (run 47774666857; archived observation-only receipts 16040570845 and 16041325801) are not certification of the quantitative argument. The new analytic review and exact rational interval calculation were performed in GPT's execution environment. Full matched native validation of this new theorem, independent human review, Lean/Nanoda certification, and Governor scientific release are outstanding. No restricted source data, private native receipts, or third-party code are redistributed. This is a human-owner-authorized public author-supplied mathematical research disclosure, not an automated native verdict. The author is the founder of falsIF.ai.

References:

1. R. Gazi et al., An Unbounded Separation of Almost-Quantum and Commuting-Operator Correlations in Zero-Error Communication, [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1), 30 October 2026.
2. V. I. Rabanovych and Yu. S. Samoilenko, Scalar Operators Representable as a Sum of Projectors, Ukrainian Mathematical Journal 53 (2001), [DOI](https://doi.org/10.1023/A:1013329232230).
3. S. A. Kruglyak, V. I. Rabanovich, Yu. S. Samoilenko, On Sums of Projections, Funktsional'nyi Analiz i ego Prilozheniya 36(3), 20–35 (2002), [original journal](https://www.mathnet.ru/eng/faa201).
4. A. Chaturvedi and M. Pawłowski, Information Causality Defeats Every Finite NPA Level, [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), 16 November 2026.
