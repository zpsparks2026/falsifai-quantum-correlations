# Robust coherent flag extraction and entropy lower bounds

**Zach Sparks — falsIF.ai — December 12, 2026.** GPT-6.2 assisted conventional mathematical addendum to this package. No independent human verification, native matched receipt, kernel certification, Governor release, numerical leaderboard record, novelty or priority assertion.

## Theorem

In the notation and fixed-family convention of README.md, let q have critical simplex weights w_l=(c_1,...,c_n,a,b), let epsilon be the max-context TV distance from a hypothesized spatial table p, and let H(w) be Shannon entropy in bits. Define
    C1=18(R+nB)F+2(n+2),
    delta_read=min(1,sqrt(L epsilon)+sqrt(C1 epsilon)),
    eta_read=min(1,L epsilon),
    K=n+3.
For x>=0 let e_K(x)=h2(z)+z log2(K-1), where z=min(x,1-1/K) and h2 is binary entropy. Then each of the following resources, whenever applicable to a realization of p, is at least
    max(0, H(w)-e_K(delta_read)-e_K(eta_read)):
* the entanglement entropy of a pure bipartite realization;
* the quantum mutual information of an arbitrary mixed bipartite realization;
* the Shannon entropy of any discrete shared variable in a local representation.

More specifically, the independent local coherent readout isometries from README.md, including the initial local dilation embeddings, send the purified realization vector to within Hilbert norm sqrt(L epsilon)+sqrt(C1 epsilon) of a unit vector with perfectly matched orthogonal flags and exactly the target weights w_l. The underlying conditioned physical vectors need not be orthogonal or known. This is a state extraction statement, not a rigidity claim for all measurement operators, and uses no new observed sequential data.

For the fixed critical Gazi table n=13, H(w)=log2(17)-4/17. Throughout the entire explicit radius rho=1331/972713574423168 of README.md, all three applicable entropy resources are strictly greater than 16/5=3.2 bits. In particular, the conclusion is dimension independent. It does not assert a lower bound on entanglement of arbitrary mixed states; separable mixed states can suffice. No optimum radius or optimal entropy estimate at nonzero noise is claimed.

## Matched-event weight extraction

Use the same local projectors, orthogonal spectral pieces xi,u,v and approximate flag vectors v_i=P_i xi, v_U=u, v_V=v as in README.md. Write
    y_i=P_i Q_i psi,   y_U=P_0(I-Q_0)psi,   y_V=(I-P_0)Q_0 psi,
where 0 denotes any one fixed matched setting (choose the first setting). At each label the target probability of this matched event is w_l. Thus | ||y_l||²-w_l |<=epsilon.

For i a core label,
    v_i-y_i=P_i(I-Q_i)xi-P_iQ_i u-P_iQ_i v.
Use the three-term squared triangle inequality. Summed over i, the first norms squared are bounded by Dsync; the second and third by nB(g_u+g_v), since Q_i on u and P_i on v are wrong outcomes. Hence the core sum of ||v_i-y_i||² is at most 3(R+nB)W.

For U, subtract its matched event from u using the same three-piece decomposition. The error on u is the complement of the projector P_0(I-Q_0), whose expectation is bounded by that of (I-P_0)+Q_0 on u, at most nB g_u. The matched disagreement term on xi is bounded by Dsync, and the wrong P_0 term on v by nB g_v. Three-term Cauchy gives ||v_U-y_U||²<=3(R+nB)W. The same bound holds for V by swapping parties. Therefore
    sum_l ||v_l-y_l||²<=9(R+nB)W.

For nonnegative x,y, (sqrt(x)-sqrt(y))²<=|x-y|. Together with the reverse triangle inequality for norms and the two-term squared triangle inequality, this gives
    sum_l (||v_l||-sqrt(w_l))²
       <=2 sum_l ||v_l-y_l||²+2 sum_l | ||y_l||²-w_l |
       <=18(R+nB)W+2(n+2)epsilon<=C1 epsilon.

Let Phi=sum_l |l,l> tensor v_l, the (not necessarily normalized) comparison vector from README.md. Form Phi_star by replacing every v_l by a vector in the same direction of norm sqrt(w_l); if v_l=0 and w_l>0 choose any physical unit vector and scale it by sqrt(w_l). If w_l=0 use zero. The distinct flag registers make Phi_star a unit vector, with exact squared flag amplitudes w_l, and
    ||Phi-Phi_star||²=sum_l (||v_l||-sqrt(w_l))²<=C1 epsilon.
Since README.md proves ||J_read psi-Phi||²<=L epsilon, the claimed norm extraction follows. Including the original local zero-ancilla embeddings makes J_read a product of local isometries on the original spaces, acting trivially on the purification environment. For a mixed state, tracing out the environment gives the corresponding approximate mixed flag law; no requirement of a pure bipartite extracted state is imposed.

## Classical readout entropy and transfer to the original resources

Group each party's n-bit outcome words into its n+2 ideal labels and a single failure label, with alphabet size K. Denote the resulting random variables X,Y. The TV distance of their joint law from the ideal perfectly correlated label law w is at most delta_read: trace distance of two normalized pure vectors is at most their Hilbert norm difference, and projective measurement and deterministic grouping contract trace distance. This also bounds the marginal TV distance to w (include a zero-probability failure label). Independently README.md shows that the probability of any pair outside the listed matched pairs is at most L epsilon, hence Pr(X!=Y)<=eta_read (two failure labels may agree, which only reduces this error).

The classical entropy continuity estimate on a K-symbol alphabet is |H(p)-H(q)|<=e_K(TV(p,q)); it follows by a maximal coupling and the elementary conditional entropy bound for a prediction with error probability z: H(X|Y)<=h2(z)+z log2(K-1). This conditional entropy bound follows by first exposing the error indicator, then using at most K-1 possible values on error. Its right side increases for z<=1-1/K; using the clipped function e_K beyond that point supplies the trivial log2(K) bound. Apply continuity to X, and the prediction bound to Y as a predictor of X. Then
    I(X:Y)=H(X)-H(X|Y)>=H(w)-e_K(delta_read)-e_K(eta_read).

The local readout law uses POVMs compressed to the original local spaces as in README.md. Measuring Bob first gives a classical ensemble of conditional states on Alice; its average is her original reduced state. By the Holevo bound, any subsequent local measurement of Alice has classical mutual information with Bob's label at most the von Neumann entropy of her original reduced state (subtracting nonnegative conditional entropies only improves this bound). For a pure bipartite state this entropy is its entanglement entropy; if it is infinite the claim is immediate, and the Holevo bound applies also for finite average entropy on infinite-dimensional spaces. For arbitrary mixed states quantum mutual information, defined by relative entropy if necessary, cannot increase under the product local POVM channel, giving the second lower bound. Finally a local shared-variable representation can be realized by diagonal effects on a separable shared-label density. The compressed readout measurements are conditionally independent given the original shared variable, so by classical data processing I(X:Y)<=H(shared variable), not merely the entropy of a new flag. Infinite discrete shared entropy makes this inequality immediate. This proves the three resource bounds without using entropy continuity on an unbounded-dimensional quantum state.

## Exact rational 3.2-bit corollary at n=13

From the exact constants in README.md, at the full radius:
    L rho=1/272,
    C1=1349072160/1331,
    C1 rho=14052835/10132433066908.
Direct rational squaring gives sqrt(L rho)<61/1000 and sqrt(C1 rho)<3/2000, whose sum is 1/16. Also eta_read<=1/272<1/256. Since K=16, log2(15)<4, and -ln(1-x)<x/(1-x) for 0<x<1, using ln2>2/3 gives
    e_16(1/16)<1/4+3/32+1/4=19/32,
    e_16(1/256)<8/256+3/(2*256)+4/256=27/512.
The series ln2=2 sum_{j>=0}(1/3)^(2j+1)/(2j+1) gives 2/3<ln2<2/3+1/36<7/10 by bounding its tail geometrically. Also ln(17/16)>2/33 from the first term of its corresponding positive atanh series. Hence
    H(w)=4+log2(17/16)-4/17>4+20/231-4/17.
Subtracting the two conservative entropy costs yields the rational bound
    I(X:Y)>4+20/231-4/17-19/32-27/512
          =6443651/2010624>16/5.
Thus 3.2 bits is certified by rational inequalities and standard analytic identities, not a floating-point logarithm evaluation. It is a sufficient lower bound for noisy realizations, not an equality claim.

## Evidence and provenance

Run node verify_entropy.cjs. This extends the exact radius verifier with matched-event vector and weight checks, the squared extraction error bounds, rational root enclosures and the rational entropy comparison. It reports 5,374 exact assertions total, including the 4,944 earlier radius checks (do not add these totals), using the same 49 fixtures and seed. These finite calculations supplement the analytic proof. The Holevo information bound (A. S. Holevo, Problems of Information Transmission 9, 177–183 (1973)), the classical prediction/continuity bounds and mutual-information data processing are standard. All inherited PR1/PR8/PR18 and original source attributions, fixed-family restrictions and native/independent review disclosures in README.md remain in force. No new numerical robustness record, catalogue entry, independent human verification, matched native receipt or Lean/Nanoda certification.
