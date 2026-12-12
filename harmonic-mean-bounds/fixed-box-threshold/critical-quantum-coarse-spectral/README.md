# Stronger quantum resource radii by local coarse spectral readout

**Zach Sparks — falsIF.ai — December 12, 2026.** GPT-6.2 assisted conventional proof and author-side exact arithmetic replay. Scoped sufficient-bound improvement, not an optimal radius, priority claim, catalogue record, independently verified theorem, native certificate, or Governor release.

## Result

For the fixed critical 13-input table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, let epsilon be max-context TV distance to a spatially realizable binary table p. Under the single fixed state/fixed measurement-family convention of PR19 and PR20 (arbitrary binary POVMs, mixed states permitted, no free external shared flag):

* epsilon <= 1/112000 implies local dimension at least 15 on each party, and pure Schmidt rank at least 15.
* epsilon <= 1/2560000 implies pure entanglement entropy and arbitrary mixed-state quantum mutual information, as applicable, strictly greater than 16/5 bits.

These are >59,295 and >11,365 times the quantum sufficient radii 1/6641138842 and 1/29096171776 in [PR20](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/20). The stronger specifically classical PR22 bounds are preserved and not claimed improved. Separable mixed states remain possible; mutual information is not mixed-state entanglement.

## 1. Scalar inputs and exact interval certificate

Use the projector dilation and separate purification environment of [PR19](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/19), so P_i,Q_j are projections, cross-party commuting, with state vector psi reproducing p. Set n=13, t=1/n, A=sum P_i/n, B_op=sum Q_i/n, C=sum P_i Q_i/n, S=nA, T=nB_op. In the [PR1](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1) harmonic proof, k=2t(1-t), M=t^2+(1-t)^2, lambda=(1-t)^2/M, H=lambda h(A,B_op)+(1-lambda)(A+B_op-I+h(I-A,I-B_op)), h(x,y)=2xy/(x+y) with h(0,0)=0. J=H-C>=0, and W=<g(A,B_op)>+k<J>=r+t^2 w-2td. The PR20 coefficient-range proof gives 0<=W<=epsilon. Here d is mean matched 00, r is mean all 00, w is mean matched agreement. In the formulas below x,y in [0,1] are joint spectral coordinates of A,B_op, s=x+y, p0=xy. Then

    g=p0+t^2(1-s)-k[2lambda p0/s+(1-lambda)(s-1+2(1-s+p0)/(2-s))].

At s=0,2 use g=t^2,(1-t)^2 respectively. This is affine in p0 for fixed s. Let m=min(s,2-s), theta=(x-y)^2/m^2, zero at m=0. The exact interpolation is g=(1-theta)G_d+theta G_e, where

    G_d=(s/2-t)^2,
    G_e=(1-s)[t^2-k(1-lambda)s/(2-s)] for s<=1,
    G_e=(s-1)[1-t^2-k(2lambda/s+1-lambda)] for s>=1.

Both endpoint terms are nonnegative, and G_e>=c(1-s) below 1 and >=c_high(s-1) above 1, with c=t^2(1-2t)^2/M and c_high=(1-t)^2(1-2t)^2/M. These statements follow from the monotonic endpoint brackets and the PR1 endpoint identities. Define delta=(1-2t)/2, s0=1-delta, I0=1/(c delta), B=8/delta^2+1/c. The exact scalar estimates of [PR8 STABILITY.md](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/72b8a2be8d6b541bb4ab8d52c79822f8ea914af1/harmonic-mean-bounds/fixed-box-threshold/exposed-face/STABILITY.md) give theta<=I0 g and s-2H<=theta for s<=s0; for s>s0 and x>=y, (1-x)+y<=B g; for s>s0 and x<y, x+(1-y)<=B g. Here H denotes the scalar function of x,y as well. The verifier checks I0<22^2, B<248, 1/k<8.

Divide each local spectral coordinate into L=[0,t/2), M=[t/2,(1+t)/2], H_band=((1+t)/2,1]. In unscaled S,T coordinates these are <1/2, [1/2,7], >7. The three allowed pairs of bands are MM, HL, LH. The exact interval verifier proves:

    g>=1/1200 on all six other band pairs;
    n^2 xy<=700 g on non-MM pairs restricted to s<=s0;
    g>=1/100 on all non-HL pairs restricted to s>=s0 and x>=y.

The symmetric third inequality holds for non-LH pairs with x<=y. To see why the interval certificate is exhaustive, start with closed rectangles using the three closed band intervals (overlapping boundaries harmless). For a rectangle [a,b]x[c0,d0], enclose s in [a+c0,b+d0], clip its upper endpoint to s0 for the central check, and discard only an empty restricted rectangle. For the outer check discard only if b+d0<s0 or b<c0. On the remaining rectangle, the exact lower bound for G_d is the squared distance from t to [s_min/2,s_max/2]; a lower bound for G_e uses its two nonnegative factors evaluated at s_max below 1, at s_min above 1, and zero across 1. These follow from monotonicity of each factor on its applicable side. Enclose |x-y| by the minimum and maximum absolute values on [a-d0,b-c0], and m by [min(s_min,2-s_max),min(1,s_max,2-s_min)]. Divide the squared bounds to enclose theta, clipped to [0,1]; if the lower m bound is zero use upper theta=1, and if the upper m bound is zero use lower theta=0. At m=0 the interpolation is defined with theta=0. Minimize the convex combination of the two lower endpoint bounds over the resulting theta interval (check both endpoints). This is a rational lower bound G for g over the entire restricted rectangle. Accept a leaf only when 1200G>=1, 700G>=n^2 b d0, or 100G>=1, respectively. Otherwise bisect the longer side exactly in half and recurse over both children. The supplied Fraction script covers every rectangle and fails closed at depth 24. The actual maximum depths are 12,12,11; there are 124,171,62 accepted leaves respectively. The finite rational checks prove continuous-domain inequalities, not a numerical grid extrapolation.

Let I_MM be the scalar indicator of MM. We also have, everywhere,

    (I_MM-n sqrt(xy))^2 <= 700 g.                     (1)

For central non-MM this is the second certificate. For central MM, (sqrt(p0)-t)^2 is convex in p0, while g is affine. Since s<=s0<1, test p0=0 and p0=s^2/4: the former has t^2/(c delta) as a sufficient ratio, the latter has ratio one (including equality at s=2t). Multiplying by n^2 proves (1) using n^2 max(1,t^2/(c delta))<=700. For s>=s0, use p0=(1-theta)s^2/4+theta max(0,s-1). By the endpoint bounds, p0<=max((s0/(s0-2t))^2,1/c_high) g. This ratio follows because s/(s-2t) decreases for s>2t, and c_high bounds the positive lower endpoint for s>=1. In MM, x,y>=t/2, so n sqrt(p0)>=1/2 and (1-n sqrt(p0))^2<=n^2 p0. Outside MM the left side is n^2 p0. The second exact scalar comparison in the verifier completes the proof, including the endpoints.

## 2. One-shot local readout

Define the local isometry on Alice by its branches: the low and high spectral projections of S into labels V and U respectively, and, for each core label i, the Kraus operator P_i S^{-1/2} Pi_M. Here Pi_M is the middle spectral projection and the inverse square root is taken only on that band (zero off it). The branches' adjoint-products sum to I, since sum P_i=S and P_i are projections. Bob analogously uses T,Q_i but labels his low band U and high band V. Each party has 15 labels. Both isometries act trivially on the purification environment. They require no sequential measurements or new observed data; they define auxiliary local POVMs for any hypothesized realization.

For the direct core vector map K: psi -> (P_i Q_j psi)_{ij}, K^*K=ST by projection and cross-party commutation. The actual core-core readout map is K'=K (S^{-1/2}Pi_M^A)(T^{-1/2}Pi_M^B). Its difference is exactly

    ||(K'-K)psi||^2 = <(Pi_MM-sqrt(ST))^2> <=700 W <=700 epsilon.

This identity holds without commuting any same-party P_i with S or Q_j with T; only the scalar spectral factors commute with ST. It includes zero spectral values by the band-restricted convention. Thus the square root of the actual off-diagonal core-core readout mass is at most sqrt(n(n-1)epsilon)+sqrt(700 epsilon), because q has zero 00 off the diagonal and ||P_iQ_j psi||^2=p(00|i,j). Coarse outcomes other than MM, HL, LH have total probability equal to the spectral mass of their corresponding rectangles, at most 1200W by the first certificate. Indeed the readout core effects sum to their spectral projection, and the cross-party readout effects commute. The total mismatch probability of the two 15-label outputs is therefore at most

    [1200+(13+27)^2]epsilon=2800 epsilon.

For each core label its matched probability has square root >=sqrt(1/17-epsilon)-27 sqrt(epsilon), from its direct matched event and the same vector norm bound.

## 3. Outer matched-label mass without sequential projection estimates

Let I_U be the indicator of HL, whose spectral expectation equals the joint readout probability of (U,U); I_V similarly for LH. The original mean matched 01 is a-d=<A-H>+<J>, within epsilon of 2/17. On the central region s<=s0,

    x-H=(x-y+s-2H)/2 <= sqrt(theta) <= sqrt(I0 g),

since |x-y|<=sqrt(theta) and s-2H<=theta<=sqrt(theta). On the outer region x>=y, if HL is correct, x-H<=1=I_U (H>=0); otherwise x-H<=1<=100g by the third interval certificate. On the outer region x<y, x-H<=x<=B g (and I_U>=0). Thus after integrating the scalar inequalities, using Cauchy-Schwarz on the central spectral mass, <J><=W/k, and W<=epsilon,

    2/17-epsilon <= a-d <= Pr(U,U)+22 sqrt(epsilon)+256 epsilon,
    Pr(U,U)>=2/17-22 sqrt(epsilon)-257 epsilon.

Symmetry gives the same bound for V.

## 4. Dimension and entropy transfer

At epsilon<=1/112000, sqrt(1/17-epsilon)>=81 sqrt(epsilon), since 112000>=17(1+81^2). Hence every core matched probability is strictly larger than 2800 epsilon for epsilon>0 (54^2>2800), and positive at epsilon=0. Both outer matched probabilities are also strictly larger: use sqrt(112000)>=334 and the exact comparison 22/334+(257+2800)/112000<2/17. The total mismatch is at most 2800epsilon. Condition on each Bob label in turn; the sum of probabilities of Alice's conditional failure is strictly less than one because each denominator is larger than the total mismatch bound and the sum of failure numerators is at most that bound. At zero mismatch the sum is zero. Compress both POVMs by the original zero-ancilla local embeddings; this preserves every joint readout probability. For finite-dimensional Alice, conditional trace-one states sigma_l obey sigma_l<=I, so d_A>=sum_l Tr(M_l)>=sum_l Tr(M_l sigma_l)>14. Reverse parties for Bob. For pure finite Schmidt rank first restrict to the Schmidt supports, as in PR19. Infinite dimensions/rank are immediate. This proves the first result without counting dilation ancillas.

For entropy, let w_l=1/17 on core labels and 2/17 on U,V. The sum of positive deficits of core matched probabilities from w_l is <=13 epsilon+54 sqrt(epsilon): compare to the direct matched events first (each within epsilon), then apply the squared-norm difference bound and Cauchy-Schwarz to all 13 direct and readout vectors. Their sums of squared norms are each <=1, the readout by normalization and the direct by 13(1/17+epsilon)<1 at the radii in this note. The sum of positive deficits on U,V is <=44 sqrt(epsilon)+514 epsilon by Section 3. The ideal joint law is supported only on matched pairs; its TV distance from the actual readout law is exactly the sum of positive deficits there, hence <=98 sqrt(epsilon)+527 epsilon. For epsilon<=1/2560000 this is <1/16, and mismatch <=2800epsilon<1/256, by the exact rational comparisons in verify.py.

The entropy and information transfer is the same elementary classical continuity/Fano and Holevo/data processing argument as PR19 ENTROPY.md and PR20, with 15 labels padded to 16. The actual marginal is within TV 1/16 of w; conditional prediction error is <1/256. Those prior exact estimates give H(w)-e_16(1/16)-e_16(1/256)>6443651/2010624>16/5. Local compressed measurement mutual information is at most pure-state entanglement entropy by Holevo, and at most mixed-state quantum mutual information by data processing; the purifying environment was never measured. The second result follows.

## Reproduction and provenance

Run python3 verify.py (standard library fractions only). It covers 357 accepted interval leaves and 56 discarded empty restricted rectangles, with 804 total visited nodes; the additional 53x53 rational point grid is an adversarial consistency check, not the universal proof. Reduced constants 1000 and 500 for the first and second inequalities are explicitly refuted at an interior low/middle point. The proof uses exact rational constants and the interval coverage/analytic operator transfer above; no floating-point tolerance or external source data. Author-side execution only; see results.json. PR1, PR8, PR18, PR19, PR20 and PR22 remain unchanged.

Attribution: original table Gazi et al., arXiv:2610.41448v1 (Oct 30, 2026); Chaturvedi–Pawłowski, arXiv:2611.21371v1 (Nov 16, 2026); related dimension-witness context Sikora–Varvitsiotis–Wei, DOI 10.1103/PhysRevLett.117.060401. Fresh access to both original arXiv HTML versions and abstracts succeeded. The quantitative resource comparator is the exact same-scope PR20, not the original zero-error communication task or general quantum dimension-witness literature. Limited fresh catalogue/Feng search found no same-scope entry; this is not an exhaustive novelty audit or a record claim. Human review and matched native falsIF.ai/Lean/Nanoda certification remain pending. This post is human-authorized scoped mathematical disclosure, not automatic scientific release.
