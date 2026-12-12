# Soft spectral flags and a shared error budget: stronger critical quantum resource radii

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted conventional proof and author-side exact rational computation. Scoped bounds, not optimal global radii, catalogue records, independent verification, native Lean/Nanoda certification or Governor release.

For the critical fixed 13-input Gazi table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, let epsilon be max-context total variation distance from q of any spatial binary POVM table p under the same fixed-state/fixed-measurement-family convention as PR19 and PR24 (no free external shared flag). Then:

* epsilon <= 1/25200 implies both local dimensions >=15 and pure-state Schmidt rank >=15.
* epsilon <= 1/21500 implies pure entanglement entropy and arbitrary mixed-state quantum mutual information, as applicable, >16/5 bits.

These sufficient radii improve the same-scope PR24 bounds 1/79000 and 1/110000 by factors 79000/25200>3.13 and 110000/21500>5.11. The explicit 14-dimensional, rank-14 obstruction at 1/2448 in PR25 remains valid; the upper/lower distance-infimum ratio is now 25200/2448<10.3. This is a bracket, not closure of the optimum. No assertion of mixed-state entanglement is made.

## 1. Harmonic witness and continuous flags

Use the local binary projective dilations and independent purification of [PR1](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md) and PR19; the environment is unmeasured. The cross-party commuting projections are P_i,Q_j. Let S=sum P_i, T=sum Q_i, A=S/13, B=T/13, C=sum P_i Q_i/13. The notation S,T also denotes their scalar spectral coordinates when writing scalar functions below. The critical t=1/13, k=2t(1-t)=24/169 and lambda=(1-t)^2/(t^2+(1-t)^2). Let h(x,y)=2xy/(x+y), zero at (0,0), and

    H_harm(x,y)=lambda h(x,y)+(1-lambda)(x+y-1+h(1-x,1-y)),
    g(x,y)=xy+t^2(1-x-y)-k H_harm(x,y).

PR1 proves J=H_harm(A,B)-C>=0 and g>=0, and W=<g>+k<J>=r+t^2 w-2t d. Here r=mean all 00, w=mean matched agreement, d=mean matched 00. For q, W=0. At unmatched settings the coefficient range of this affine functional is 1/169, and at matched settings it is also 1/169 (00 coefficient -12/2197, 11 coefficient 1/2197, other coefficients zero). Sum over 169 contexts gives 1, so 0<=W<=epsilon by the TV expectation bound. This reasoning includes all arbitrary POVMs after dilation and does not assume synchrony.

Replace the discontinuous low/core/high bands of PR23 by three continuous flags on u in [0,13]:

    L(u)=(1-u)^3 for u<=1, zero otherwise;
    H(u)=1-[(1-z)^2(1+2z)+(1-z)^3(1+3z)]/2 for u>=1,
         z=(u-1)/12; H(u)=0 otherwise;
    F(u)=1-L(u)-H(u).

They lie in [0,1] and sum to one, since the low and high supports are disjoint and each (1-z)^m(1+m z), m=2,3, decreases from 1 to 0 (derivative -m(m+1)z(1-z)^(m-1)). F(u)/u is bounded and has limiting value 3 at zero, from the low polynomial 3-3u+u^2.

## 2. Three exact scalar inequalities

Write x=S/13,y=T/13, s=x+y, D=s(2-s), G=gD, Hn=H_harm D, a=F(S)F(T), b=ST, B_bad=1-a-H(S)L(T)-L(S)H(T). The accompanying exact polynomial certificate establishes on the entire square [0,13]^2:

    B_bad <=202g;
    (sqrt(a)-sqrt(b))^2 <=238g;
    (x-H_harm-H(S)L(T))^2 <=24g.

Here is the complete algebraic reduction used by verify.py. For 0<s<2,

    Hn=2 lambda xy(2-s)+(1-lambda)((s-1)D+2(1-s+xy)s),
    G=(xy+t^2(1-s))D-k Hn.

For a,b>=0 with a+b>0, sqrt(ab)>=2ab/(a+b), since a+b>=2sqrt(ab). Consequently

    (sqrt(a)-sqrt(b))^2 <= (a-b)^2(a+b)/(a^2+6ab+b^2).

The verifier proves the three polynomial inequalities

    202G-B_bad D >=0,
    238G(a^2+6ab+b^2)-(a-b)^2(a+b)D >=0,
    24GD-(xD-Hn-H(S)L(T)D)^2 >=0.

If a+b=0 the norm difference is zero. At s=0,2 all desired scalar inequalities extend by continuity of h,g and the flags; the multiplication by D is used only away from those endpoints. Thus no division at a zero is assumed.

For each of the four low/high rectangles split at S=1,T=1, map each of the two triangles by S=1+A r,T=1+B r z, or S=1+A r z,T=1+B r, with A,B independently -1 or 12 and r,z in [0,1]. The two maps cover each full rectangle (choose the larger normalized coordinate as r, and their ratio as z; center is included). This handles the zeros at the central point exactly. For a polynomial with power coefficients c_ab and degrees m,n, its Bernstein coefficients on the square are sum_{a<=i,b<=j} c_ab binom(i,a)binom(j,b)/[binom(m,a)binom(n,b)]. Nonnegative coefficients imply pointwise nonnegativity because the Bernstein basis is nonnegative. Exact midpoint de Casteljau subdivision uses integer rescaling by 2^degree and covers both children, until all leaf coefficients are nonnegative; the verifier checks the full binary-tree counts and every accepted coefficient. There are 24 initial polynomial/triangle combinations, 80 total nodes, 52 leaves, 6,908 accepted coefficients. No sampling or floating tolerance is used. At explicit rational points the smaller integer constants 201,237,23 fail the respective polynomial inequalities; the controls do not rule out alternative readouts.

## 3. Local soft readout and orthogonal error accounting

Alice's local core Kraus operator at label i is P_i sqrt(F(S)/S), with the finite extension of the ratio at zero. Outer Kraus operators are sqrt(H(S)) for U and sqrt(L(S)) for V. The core adjoint-products sum to F(S), so all 15 adjoint-products sum to I. Bob analogously uses Q_j,T, with the low label U and high label V. These are auxiliary local POVMs derived from any given realization, not additional observed measurements.

Let K=(P_i Q_j)_{ij} be the core-core direct vector map. Its adjoint product is ST by projectivity and cross-party commutation. The new core-core map is K'=K sqrt(F(S)/S) sqrt(F(T)/T). By joint spectral calculus,

    ||(K'-K)psi||^2 = <(sqrt(F(S)F(T))-sqrt(ST))^2> <=238 epsilon.

No same-party commutation of P_i with S is required. The invalid coarse-pair probability equals <B_bad> and is <=202 epsilon; this follows by summing all core outcomes to their scalar flag effects. The direct off-diagonal core blocks have total squared norm <=156 epsilon since q has zero unmatched 00. If e>=epsilon is a fixed radius and b is the norm of the off-diagonal blocks of (K'-K)psi divided by sqrt(e), the mismatch probability obeys

    Pr(X != Y) <= e [202+(sqrt(156)+b)^2],  0<=b<=sqrt(238).

For either individual diagonal block error a_i, or the norm a_all of ALL diagonal block errors, similarly divided by sqrt(e), orthogonality in the direct sum gives a_i^2+b^2<=238 and a_all^2+b^2<=238. Each matched core block has norm at least sqrt(1/17-e)-a_i sqrt(e); any set of m matched core blocks has norm at least sqrt(m(1/17-e))-a_all sqrt(e). Negative lower bounds on norms may be replaced by zero.

For the outer U label, the mean matched 01 equals <A-H_harm(A,B)>+<J> and differs from 2/17 by at most epsilon. From the third scalar inequality and Cauchy-Schwarz, <x-H_harm-H(S)L(T)> <=sqrt(24 epsilon). The expectation <H(S)L(T)> is precisely the readout probability R(U,U). Using <J><=epsilon/k and symmetry for V yields

    R(U,U),R(V,V) >=2/17 - (49/10)sqrt(e) -9e.

The rational constants use (49/10)^2>24 and 1+1/k<9. The original readout compression argument applies: compress Alice's and Bob's POVMs separately to the zero-ancilla embeddings on the original spaces; all joint probabilities are preserved, and no local dimension is borrowed from the purification environment.

## 4. Dimension radius

Set e=1/25200. For every b in [0,sqrt(238)], the verifier certifies

    sqrt(238-b^2)+sqrt(202+(25/2+b)^2) < sqrt(25200/17-1).

It covers [0,1543/100] by 1,543 intervals [lo,hi] of length 1/100 (since (1543/100)^2>238). On each nonempty intersection the left side is at most sqrt(238-lo^2)+sqrt(202+(25/2+hi)^2), using monotonicity of both terms, and exact outward rational root enclosures verify its squared value is strictly less than 25200/17-1. The maximum enclosed upper bound rounded up is 38.368882. Also sqrt(156)<25/2, and 202+(25/2+1543/100)^2<983. Hence every core matched probability strictly exceeds the total mismatch. Each outer matched probability also strictly exceeds 983e by the exact root comparison in the verifier. At zero mismatch all matched probabilities remain positive.

For each Bob label, condition on that outcome. Its marginal is at least the matched mass. The sum over 15 labels of Alice's conditional failure probabilities is strictly less than one, since the sum of the failure numerators is total mismatch and each denominator exceeds it (zero-mismatch case is immediate). For a finite-dimensional Alice space, the conditional trace-one states sigma_l satisfy sigma_l<=I. If M_l are the compressed Alice POVM effects, then d_A=sum Tr(M_l)>=sum Tr(M_l sigma_l)>14. Swap sides for Bob. For pure states compress to Schmidt supports first; infinite dimension/rank is immediate. This proves the dimension statement including the endpoints and arbitrary binary POVMs.

## 5. Entropy radius with the same, not double-counted, error budget

Set e=1/21500. Subdivide b in [0,sqrt(238)] by 309 intervals [lo,hi] of length 1/20. For each intersection, a_all sqrt(e)<=sqrt((238-lo^2)e). Put

    L_m=max(0,sqrt(m(1/17-e))-sqrt((238-lo^2)e))^2, m=0,...,13,
    U=max(0,2/17-(49/10)sqrt(e)-9e).

These lower-bound matched mass in any m-core subset and each outer matched mass. As in [PR24](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/24), the k-largest entries of either local marginal have sum at most

    1-min_{max(0,15-k-13)<=r<=min(2,15-k)}(L_(15-k-r)+r U)

for 1<=k<=14, with endpoints 0 and 1. This follows by lower-bounding the mass of the complement, whose outer count is r, by its matched mass. The verifier uses exact outward rational replacements (root denominator 10^9; complement lower bound capped at 1), and constructs the upper concave hull of these prefix bounds. Its slopes form a probability vector v, and sortedness, normalization, nonnegativity and every prefix domination are explicitly checked. Schur concavity gives H(X),H(Y)>=H(v).

On the same b interval, mismatch is at most d=e[202+(25/2+hi)^2]. By Fano, H(X|Y)<=h_2(d)+d log2(14); this function is increasing on [0,14/15] and each d lies there. Therefore

    I(X:Y)>=H(v)-h_2(d)-d log2(14).

Use the 18-term exact atanh logarithm series after power-of-two reduction to [1,2], with tail bounded by 2 z^37/[37(1-z^2)], z=(y-1)/(y+1); all log enclosures are outward rounded at denominator 10^12. The verifier proves the last information lower bound >16/5 on every b interval, with minimum certified lower bound rounded down 3.213724 bits. This is an interval proof of the continuous error allocation, not a numerical grid test. The use of the same b interval for a_all and mismatch avoids double-counting the error budget.

For pure states Holevo bounds I(X:Y) by the original reduced-state entropy, using the ensemble induced by one compressed POVM. For arbitrary mixed states data processing bounds it by the original bipartite quantum mutual information. The purifying environment is not measured. Thus both resource statements follow under the fixed-family convention.

## 6. Reproduction, attribution and limits

Run python3 verify.py with SymPy 1.14.0 (actual author-side Python 3.13.5). All coefficients, square-root/log enclosures and inequalities are exact; 28,581 assertions passed. See results.json for every polynomial/triangle certificate and exact interval totals. Source SHA256 2ec15e46e74dad9e45456406a2eef356e1df92d663ad909397b9c64af1a52bb3; output SHA256 4cd1fbe7ae91a97060e2e77e645a2099f0f32f09f9981d57c303033a831bf3ac. Initial quadratic flags already gave weaker exact constants (500,400,49, improved to 439,238,37); cubic low and averaged high smoothstep give the final constants. Numerical exploration only suggested candidate flags; the final proof uses exact continuous coverage. The 14-dimensional witness PR25 is unchanged.

Attribution: Gazi et al., arXiv:2610.41448v1, Oct 30, 2026; Chaturvedi–Pawlowski, arXiv:2611.21371v1, Nov 16, 2026. PR1 supplies the harmonic inequality and exact fixed-family threshold; PR23 and PR24 supply previous same-scope radii and readout/majorization method. No fresh full-paper verification (both arXiv HTML requests failed in this invocation), though Gazi abstract mirror and pinned previous proofs were retrieved. Current Tao catalogue guidelines and Feng/Gazi PR searches found no relevant entry; human review of AI material is required. No general noise-optimum, novelty, catalogue entry, independent human verification or native execution claimed. Full R2 admission and matched Lean/Nanoda evidence remain separate outstanding work. Human-authorized scoped research disclosure only; no protected merge or third-party restricted material.
