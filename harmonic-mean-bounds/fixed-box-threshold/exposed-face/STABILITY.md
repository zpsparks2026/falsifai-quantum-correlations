# Quantitative stability of the exposed local simplex

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 assisted author-side analytical and exact-rational work. Companion to the exposed-face theorem in this PR. No independent human validation, native claim receipt, kernel certification, priority, numerical record or catalogue acceptance is asserted.

Let n>=3, 0<t<=1/n, and W=W_t>=0 be the harmonic affine witness of the preceding note. Let F_t be the corresponding exact local zero face: the simplex for t=1/n, the anti-constant edge for t<1/n. For binary tables define the distance as the infimum over q in F_t of max_{i,j} TV(p(.|i,j),q(.|i,j)), where TV is half the sum of the four absolute differences. No synchrony, symmetry, projection-only or dimension assumption.

Define k=2t(1-t), M=t²+(1-t)², lambda=(1-t)²/M, delta=(1-2t)/2, c=t²(1-2t)²/M, I0=1/(c delta), and the positive rational expressions
    B=8/delta²+1/c, C0=2+I0, D=6/k+12B+I0.
At t=1/n,
    dist(p,F_t) <= (12 sqrt(nB)+4n sqrt(C0)) sqrt(W) + (2nB+6nD) W.
At 0<t<1/n, put alpha=nt and A0=alpha(1-alpha)>0. Then
    dist(p,F_t) <= 12 sqrt(nB W) + [2nB+(n+1-alpha)² n² C0/A0²+2nD/A0] W.
These are explicit dimension-independent square-root stability estimates, not optimal constants or exponent claims. In all cases the right side may be capped at 1. Outcome flip gives the analogous high-t statements. The five outstanding noise optima and general nonsynchronous chord are not resolved by this theorem.

## Scalar localization
Retain the prior notation A,B_op,C_op for the three mean operators (B_op distinct from the constant B above), g(A,B_op), H and J=H-C_op>=0, with W=<g>+k<J>. For scalar x,y set s=x+y,z=x-y,m=min(s,2-s), and theta=z²/m² when m>0, zero at s=0,2. The endpoint formula of the exposed-face proof gives
    g >= (1-theta)(s/2-t)² + theta c |s-1|
(the lower endpoint bracket is at least c because t<1/2).
Let the central region be s<=1-delta and split its complement according to z>=0 or z<0.

On the central region |s-1|>=delta and |s-2t|<=1. Thus theta<=I0 g, z²<=theta, (s-2t)²<=(4+I0)g, so
    (x-t)²+(y-t)²<=C0 g.
Also s-2H=z²[lambda/s+(1-lambda)/(2-s)]<=theta<=I0 g (zero at s=0); here s<=1 and z²=theta s².

On either outer region s-2t>=delta, hence 1-theta<=4g/delta², theta |s-1|<=g/c, |s-1|<=4g/delta²+g/c. Since 1-|z|=|s-1|+m(1-sqrt(theta))<=|s-1|+1-theta, it is at most B g. In the z>=0 region this is (1-x)+y; in the other it is x+(1-y). There H<=2(1-|z|): for x>=y, h(x,y)<=2y and s-1+h(1-x,1-y)<=y+2(1-x), and vice versa. All estimates include s=0,2 by their endpoint values.

## Transfer to the state and the table
Use a unit GNS vector psi and binary positive effects with cross-party commutation, as in the previous note. The commuting spectral projections of the three regions split psi orthogonally as xi+u+v, with central mass m0=||xi||² and outer masses ||u||²,||v||². Let g_x,g_u,g_v be their expectations of g; their sum is at most W. The scalar estimates give
    ||(A-t)xi||²+||(B_op-t)xi||²<=C0 W.
Since 0<=J<=H and the two outer H expectations are <=2B g_u and <=2B g_v, respectively,
    ||J^(1/2) xi||²<=3[||J^(1/2)psi||²+||J^(1/2)u||²+||J^(1/2)v||²]
                     <=3(W/k+2B(g_u+g_v)).
This does not assume J commutes with the spectral projections. Therefore
    sum_i <xi,(P_i+Q_i-2P_iQ_i)xi>
       =n<xi,(A+B_op-2C_op)xi>
       <=n D W=:rho.

For any context and any of its four outcome effects O (a cross-party product of effects or their complements), 0<=O<=I. On u the ideal outcome is U (Alice 0, Bob 1). The magnitude of <u,(O-U_outcome I)u> is at most <u,(I-P_i+Q_j)u><=nB g_u; the same bounds its squared vector norm ||(O-U_outcome I)u||² because O and I-O are contractions. The analogous estimate on v uses V and P_i+I-Q_j. In each of the three cross terms between xi,u,v one can subtract the relevant ideal scalar on an outer vector, since the components are orthogonal. Cauchy bounds each cross term in absolute value by sqrt(nB W); each appears twice in the full expectation. Consequently the original table differs from the intermediate table p_mid (the exact unnormalized xi table plus ideal U,V with outer weights) in each entry by at most nB W+6 sqrt(nB W), and in maximum-context TV by at most 2nB W+12 sqrt(nB W). No invariance of the approximate spectral subspaces under individual measurements is assumed.

Write a_i=<xi,P_i xi>, b_i=<xi,Q_i xi>, d_i=<xi,P_iQ_i xi>. The differences a_i-d_i,b_i-d_i are nonnegative and their total sum is <=rho. All these are unnormalized expectations. At t=1/n put eta=n sqrt(C0 W). The central norm estimates give |sum a_i-m0|,|sum b_i-m0|<=eta. Thus |sum d_i-m0|<=eta+rho=:E. For each i the off-diagonal row sum of central 00 entries equals
    <xi,P_i(nB_op-I)xi>+(a_i-d_i),
which is nonnegative and at most eta+rho, by Cauchy and ||P_i xi||<=1. Choose nonnegative weights d'_i summing to m0 by rescaling the d_i when their sum is positive, or any such weights otherwise. Then sum |d'_i-d_i|=|m0-sum d_i|<=E (also in the zero-sum case). Replace the central table by sum d'_i E_i. Every central 00 entry changes by at most E and each marginal by at most E+rho. For two binary tables of the same total mass the half-l1 distance is bounded by the sum of the absolute two marginal differences plus twice the absolute 00 difference, using the four entries written in terms of the marginals and 00. So this replacement costs at most 4E+2rho in maximum-context TV. Together with the outer estimate this proves the critical bound and constructs an actual face table.

For subcritical t, let alpha=nt, A0=alpha(1-alpha). We have |sum a_i-alpha m0|<=n sqrt(C0 W m0). The total off-diagonal central 00 mass is nonnegative and equals
    (alpha-1) sum a_i + sum (a_i-d_i) + <xi,nA(nB_op-alpha I)xi>.
The last term in absolute value is <=n² sqrt(C0 W m0), since ||A||<=1. Thus
    A0 m0 <= (n+1-alpha)n sqrt(C0 W m0) + rho.
Young's inequality gives
    m0 <= [(n+1-alpha)² n² C0/A0² +2nD/A0] W.
Replacing the whole central table by m0 U costs at most m0 in maximum-context TV. Adding the outer estimate proves the subcritical claim. This calculation preserves the normalization of the chosen face table. The output flip and all smaller models and closures are covered by the prior model-inclusion and compactness argument; alternatively continuity of W and distance to the compact local face passes the estimates to limits.

## Reproducibility
Run node verify_stability.cjs. The verifier uses exact BigInt rational arithmetic, upward-directed integer square roots, scalar spectral inequalities, 2x2 tensor effect models with genuinely noncommuting same-party effects and exact rational state-vector expectations, per-context TV tests of the actual constructive replacement, and three deliberately false reduced-constant controls. These are author-side checks supporting the universal operator proof, not an independent human or native certification. Constants are deliberately conservative; no optimality or external novelty claim. The original prior-art attribution and disclosures in the exposed-face proof apply unchanged.
