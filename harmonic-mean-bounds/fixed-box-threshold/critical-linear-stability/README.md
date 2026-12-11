# Optimal linear exponent at the critical harmonic face

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 assisted author-side proof and exact-rational calculations. Complete conventional scoped mathematical argument; no independent review, matched native receipt, kernel certification, Governor release, priority or catalogue record asserted.

## Theorem
Let n>=3 and t=1/n. For arbitrary binary commuting-operator POVM correlations (no synchrony or symmetry assumption), write r=mean_{ij} p(00|i,j), d=mean_i p(00|i,i), w=mean_i[p(00|i,i)+p(11|i,i)], W=r+t²w-2td. The [fixed-box proof](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md) establishes W>=0. Let F be the exact exposed simplex of [PR8](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/8): convex hull of U (always 01), V (always 10), E_i (both parties output 0 just at setting i, and 1 otherwise). In the maximum-context total variation metric there is an explicit dimension-independent rational K_n such that
    dist_TV(p,F) <= min(1,K_n W).
Exponent 1 is optimal: no bound o(W) as W tends to zero holds universally. Outcome flip gives the critical t=1-1/n statement. The theorem includes the finite-dimensional, spatial, approximately finite-dimensional and commuting models; it does not assert optimal K_n or resolve the five separate noise robustness optima.

Define k=2t(1-t), M=t²+(1-t)², delta0=(1-2t)/2, c=t²(1-2t)²/M, I0=1/(c delta0), B0=8/delta0²+1/c, C0=2+I0, eta=t/4. Set
    Db=max(C0/eta²,B0/eta),
    R=n(I0+8/k+16B0+8Db),
    A0=n² C0,
    Cg=1+n(1+2(n-1)+5n(n-1)),
    Ko=4(Cg+1)²[2n² A0+(2n(n-1)²+4(n-1))R]+2(n-1)R,
    K_n=6Ko+26R+2A0+18nB0+15Db.
These constants are deliberately loose. The proof supplies an actual local approximant.

## 1. A state-dependent projection Gram inequality
Let P_i,Q_i be projectors on any Hilbert space, with cross-party commutation, and xi any (possibly unnormalized) vector. Put S=sum P_i, T=sum Q_i, delta²=sum_i||(P_i-Q_i)xi||², sigma²=||(S-I)xi||². Then
    O=sum_{i!=j}||P_i Q_j xi||²
      <=4(Cg+1)²[2n² sigma²+(2n(n-1)²+4(n-1))delta²]+2(n-1)delta².    (1)
No trace or dimension assumption is made. The proof below works for n>=2.

On the n-fold auxiliary direct sum let D=diag(P_i), V_col(v)=sum_i P_i v_i, G=V_col*V_col. Then G_ij=P_iP_j, GD=DG=G, 0<=G<=nD. Define B=G-D and H=B+B²=G²-G. B has zero diagonal, ||B||<=n-1 and ||H||<=n(n-1), since on ran D the spectrum of B lies in [-1,n-1], and both vanish on the complement. Also H_ij=P_i(S-I)P_j. Use a second auxiliary index, and the vector Omega=sum_i e_i⊗e_i⊗xi. B,H act on the first index and physical Hilbert space. Define the self-adjoint right mirror L acting on the second index by entries L_ji=Q_jQ_i for i!=j and L_ii=0. It has the same norm bound as B, and commutes with B,H and all first-index phases. On Omega, the (i,j) components of (B-L)Omega are P_iP_j xi-Q_jQ_i xi for i!=j. Expand this difference as P_i(P_j-Q_j)xi+Q_j(P_i-Q_i)xi. Summing the squared triangle inequality gives
    epsilon²=||(B-L)Omega||² <=4(n-1)delta².                        (2)

Let U_l=diag(exp(2 pi i l j/n)) on the first index, l=0,...,n-1. Put H_l=U_l H U_l*. The exact pinching identity sum_l U_l B U_l*=0 implies
    B² <= sum_l H_l = sum_l U_l B² U_l*.
This is an operator inequality since every term on the right is positive and l=0 contributes B². Moreover ||H_l Omega||=||H Omega|| because U_l* on the first index of Omega can be transferred as its transpose to the second index, which commutes with H.

Write X=||B² Omega||, Y=||H Omega||, Z=||B Omega||<=X+Y, m=n-1 and h=n(n-1). Applying the pinching inequality to B Omega yields X²<=sum_l <B Omega,H_l B Omega>. Replace B Omega by L Omega in each real quadratic form: the absolute change is at most h(2Z epsilon+epsilon²). Since L commutes with H_l, <L Omega,H_l L Omega>=<L² Omega,H_l Omega>; since L commutes with B, ||(L²-B²)Omega||<=2m epsilon. Cauchy gives
    X² <= n(X+2m epsilon)Y + n h[2(X+Y)epsilon+epsilon²].
For ell=Y+epsilon this implies X²<=n(1+2h)X ell+n(2m+3h)ell². If ell=0 then X=0; otherwise the positive root is at most Cg ell (for nonnegative a,b the root of x²-a x-b=0 is <=1+a+b). Thus Z²<=2(Cg+1)²(Y²+epsilon²). From the entry formula for H,
    Y² <= n sum_j||(S-I)P_j xi||²
        <=2n(n-1)² delta²+2n² sigma²,
where (S-I)P_j xi=(S-I)(P_j-Q_j)xi+Q_j(S-I)xi and ||S-I||<=n-1. Finally
    O <=2 sum_{i!=j}||P_iP_j xi||²+2(n-1)delta²
      =2 Z²+2(n-1)delta².
Together with (2) this proves (1).

The mirror term cannot simply be discarded. For three rank-one projections P1 onto e1 and P2,P3 onto (a,b),(-a,b), with real a²+b²=1, take xi=e1. Then sigma²=4a^4 but sum_{i!=j}||P_iP_j xi||²>=2a²; their ratio diverges as a tends to zero. The mirror hypothesis in (1), not a general Gram diagonal-compression bound, is essential to this argument.

## 2. Rectangular spectral localization
By GNS and the two independent auxiliary binary projection dilations in PR1, we may use a unit vector psi and cross-commuting projectors with the identical table. Define A=S/n, B_op=T/n, C=sum_i P_iQ_i/n. Use H0, g and J=H0-C from the harmonic proof: W=<g(A,B_op)>+k<J>, both nonnegative. To avoid ambiguity, B0 above is a scalar constant, B in section 1 is the block Gram operator, and B_op here is the mean Bob effect. The [scalar localization estimates in PR8](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/72b8a2be8d6b541bb4ab8d52c79822f8ea914af1/harmonic-mean-bounds/fixed-box-threshold/exposed-face/STABILITY.md) give:
* central region x+y<=1-delta0: (x-t)²+(y-t)²<=C0 g, and x+y-2H0<=I0 g;
* outer region x+y>1-delta0, x>=y: (1-x)+y<=B0 g and H0<=2 B0 g; if x<y interchange x,y.
These hold for all x,y in [0,1] with endpoint conventions, as proved there. Also 0<=J<=H0<=I.

Take three disjoint closed rectangular spectral regions, with coordinate intervals disjoint even separately: central |x-t|<=eta,|y-t|<=eta; U: x>=1-eta,y<=eta; V: x<=eta,y>=1-eta. The central rectangle is inside the central region because 2t+2eta<=1-delta0 for n>=3; U,V are in their respective outer regions since eta<delta0. On the remaining set either the central squared deviation exceeds eta² or the appropriate outer defect exceeds eta. Hence g>=1/Db on that set. Joint spectral projections give an orthogonal decomposition psi=xi+u+v+z corresponding to these rectangles and the remainder. Let m0=||xi||², m_z=||z||² and g_a=<a,g a> for a component a. Then m_z<=Db W, sum g_a<=W, and
    ||(S-I)xi||²+||(T-I)xi||²<=A0 W.
For J, use xi=psi-u-v-z and the squared four-term triangle inequality, not commutation with the spectral projections:
    <xi,J xi> <=4[W/k+2 B0(g_u+g_v)+m_z].
Therefore
    delta²=sum_i||(P_i-Q_i)xi||²
        =n<xi,(A+B_op-2C)xi>
        <=n[I0+8/k+16B0+8Db] W=R W.
By (1), the sum O of all central off-diagonal 00 probabilities is <=Ko W.

## 3. The central table is linearly close to a one-hot mixture
Write a_i=<xi,P_i xi>, b_i=<xi,Q_i xi>, d_i=<xi,P_iQ_i xi>, D0=sum d_i. The marginal-diagonal differences are nonnegative and their total is delta². Since <xi,ST xi>=D0+O and sum(a_i+b_i)=2D0+delta², expansion of (S-I)(T-I) gives
    O=D0+delta²-m0+<(S-I)xi,(T-I)xi>.
Thus |D0-m0|<=Derr W, Derr=Ko+R+A0/2. Choose nonnegative d'_i summing to m0 by proportional rescaling of d_i if D0>0, or arbitrary if D0=0. Their total absolute correction is |D0-m0|. Replace the unnormalized central table by sum d'_i E_i. The 00 entries change by at most Derr W, and each marginal by at most (Derr+R)W. At equal total mass, the four probabilities are determined by their two zero marginals and 00 entry; TV is bounded by the sum of the marginal errors plus twice the 00 error. Hence central replacement costs at most (4Derr+2R)W in maximum-context TV. This improves the square-root estimate in PR8 without presupposing that the core is invariant under individual projectors.

## 4. Linear cross-term transfer
Each context effect O_ij is E_i^a F_j^b, with E_i^a=P_i or I-P_i, F_j^b=Q_j or I-Q_j. These are commuting projectors, so O_ij is a projector. On u the ideal local table is U, and on v it is V. For a single effect on u, its deviation from the ideal scalar has squared norm <=nB0 g_u, since I-P_i<=n(I-A) and Q_j<=n B_op; likewise on v. For a full effect the squared norm of its deviation from the ideal scalar is also <=n B0 g_u (respectively g_v): its wrong-outcome probability is bounded by the sum of the two corresponding single-party wrong probabilities, whose sum is <=n[(1-x)+y] in expectation on u, or the flipped expression on v. The total within-component TV cost for both outer pieces is at most 2n B0 W.

On xi, each single effect has leakage norm outside its own-party central interval <=delta: e.g. P_i xi stays in the B_op interval (cross-commutation), and Q_i xi stays in the A interval, while ||(P_i-Q_i)xi||<=delta. Therefore P_i xi and Q_j xi have leakage <=delta outside the entire central rectangle. For a matched product P_iQ_i xi, compare with P_i xi: the norm of their difference is <=delta, so leakage <=2delta. For off-diagonal P_iQ_j xi, the entire norm is <=sqrt(O). Expanding any complement product in I,P_i,Q_j,P_iQ_j bounds leakage of O_ij xi outside the central rectangle by 4delta+sqrt(O). For outer components full-effect leakage is at most sqrt(nB0 W) from the ideal deviation.

For two distinct good rectangle components a,b, denote their spectral coordinate projections by A_a,B_a and A_b,B_b. The intervals are disjoint separately, so A_b A_a=0 and B_a B_b=0. Crucially E_i^a commutes with the B-coordinate projections and F_j^b with the A-coordinate projections. (Here superscripts on effects are outcome labels, independent of the component names.) For any product E F,
    <a,EF b>=<E a,F b>=<A_b E a,B_a F b>.
Both factors are local leakage vectors, not full-size core vectors. Each norm is <=sqrt(nB0 W) on an outer component or <=sqrt(R W) on the central component. Thus every good-good cross term has magnitude <=(nB0+R)W. There are three pairs. For a good component a and bad z, orthogonality gives |<z,O_ij a>|<=||z|| ||(I-proj_a)O_ij a||. The sum of the three good-bad magnitudes is at most
    sqrt(Db)(2 sqrt(nB0)+4 sqrt(R)+sqrt(Ko)) W.
This avoids treating the approximate spectral regions as invariant. All cross terms enter the real probability expectation twice, and TV over four entries is half the l1 sum, so their combined TV contribution is bounded by four times the sum of these six bounds.

Replace z's table by m_z U at TV cost <=Db W. The resulting full table q=sum d'_i E_i+(||u||²+m_z)U+||v||²V is normalized and belongs to F. Adding all costs and using 2sqrt(xy)<=x+y,
    dist(p,F) <= [4Derr+2R+2nB0+Db
       +4(3(nB0+R)+sqrt(Db)(2sqrt(nB0)+4sqrt(R)+sqrt(Ko)))] W
       <= [4Derr+22R+18nB0+15Db+2Ko] W = K_n W.
All estimates hold on arbitrary Hilbert spaces. The commuting model contains the spatial and finite-dimensional ones by tensor representation, and continuity of W and distance to the compact finite simplex passes the estimate to closures. Outcome flip maps W_t to W_(1-t), so the analogous other critical face result follows.

## 5. Optimality of exponent and scope
The all-1 table has W=t²>0, whereas U has W=0. Mix them with weight epsilon on the former. Then W=epsilon t². Each of the functionals r,w,d changes by at most the maximum-context TV distance between tables (w is an event). Every q in F has W(q)=0, so dist(p,F)>=W/(1+t²+2t), proving the exponent cannot exceed 1. This is a statement about table distance, not a device-level rigidity or self-testing estimate. No optimal coefficient K_n is asserted.

The nonsignaling control from PR8 (n=3, uniform marginals, diagonal 00=11=1/2, off-diagonal 00=11=1/12) has W=0 and lies outside F. Thus the quantum-model premise cannot be dropped.

## Evidence and attribution
Run node verify.cjs. The dependency-free BigInt verifier checks the block identity, pinching inequality, mirror residual, norm estimates and final bound on 732 Gram cases including 60 generated exact synchronous tensor cases; 222 rational tensor cases with diagonal means implement actual rectangular spectral decomposition, rescaling, cross-term and TV checks, 23 with nonzero cross terms. All 223799 assertions and both deliberate scope/assumption controls passed. The test suite first had zero nonzero-cross examples; explicit reflected-projector fixtures and better seed mixing corrected coverage, and the NS negative control was made explicit. Finite tests support, not replace, the universal proof. No external independent or native validation.

Attribution: the harmonic witness and critical exposed simplex are the pinned PR1/PR8 results; PR9 establishes strict-subcritical linear stability. The original Gazi et al. arXiv:2610.41448v1 (30 Oct 2026), Chaturvedi–Pawlowski arXiv:2611.21371v1 (16 Nov 2026), and parallel-sum references remain credited; both preprint abstract pages were reopened on Dec 11. Related almost-synchronous rounding: Thomas Vidick, arXiv:2103.02468, J. Math. Phys. 63, 022201 (2022), and Paulsen et al. arXiv:1407.6918. This proof uses a direct state-dependent Gram pinching and local rectangular leakage argument, not Vidick's rounding theorem. December 11 search of same-scope stability and Feng public contributions did not establish matching results or priority; no novelty claim. No third-party source redistribution. No new catalogue numerical record. Original R2 full-project admission and native dual-kernel plan unchanged.