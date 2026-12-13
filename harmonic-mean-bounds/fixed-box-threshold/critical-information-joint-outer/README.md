# Joint outer-residual certificate: supplementary improvement to PR32

December 13, 2026 — Zach Sparks, falsIF.ai, GPT-6.2 assisted. Local exact computational proof; native admission, full kernel certification and independent human verification pending. No Governor release or catalogue acceptance. This is a modest same-scope improvement batched with PR32, not a separate world-record claim.

## Theorem
For the fixed spatial binary-POVM table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, i,j=1,...,13, with one fixed state and fixed local measurement families and no external free classical flags, maximum context TV <= 1/13400 implies pure-state Schmidt entropy >16/5 bits, or mixed-state bipartite quantum mutual information >16/5 bits, respectively. The latter does not claim mixed-state entanglement. The original-space readout and finite/infinite-dimensional data-processing scope are inherited without change from [PR32 pinned source](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/cab3d3acef41bb85efc67c8aef5de7d1d26593ff/harmonic-mean-bounds/fixed-box-threshold/critical-information-upper-marginals) and [PR31 pinned source](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/12e1c5c5992107cd881b956427a7503d17aad90d/harmonic-mean-bounds/fixed-box-threshold/critical-quantum-nonsignalling-budget). The sufficient noise radius increases by exactly 68/67 relative to PR32's 1/13600. Dimension and constructive rank-14 endpoints are unchanged.

## Joint spectral bound
Use the exact PR31 notation, in particular x=S/13,y=T/13, Hh, g, flags H,L, harmonic slack J=Hh-C>=0, K=155/169, k0=24/169, and expectation <g>+k0<J><=K e for e bounding TV. Put
R1=x-Hh-H(S)L(T), R2=y-Hh-L(S)H(T).
The new scalar inequality is (R1+R2)^2<=22g over the full square [0,13]^2. In PR31 polynomial notation D=(x+y)(2-x-y), Hn=D Hh, G=D g, it is equivalent on D>0 to
    22 G D - ((x+y)D - 2 Hn - (H(S)L(T)+L(S)H(T))D)^2 >= 0.
Continuity extends the result to D=0. The standalone exact joint_outer.py, adapted from PR31's own author-side verifier, checks the eight covering triangular parametrizations used in PR31 (four rectangles split at 1, two maps per rectangle), converts to Bernstein basis and recursively subdivides both halves with exact integer scaling. Every leaf coefficient is nonnegative, which proves the universal polynomial inequality; no sampled-grid inference. Output: 3960 assertions, 3936 nonnegative coefficients, 24 leaves, 40 nodes; maximum depth 8. Exact negative control replacing 22 by 21 at S=119/10,T=0 gives -6672453379541558917/52046129940480000000000 (computed separately as poly(1,0,21).subs({S:sp.Rational(119,10),T:0})); it falsifies that smaller polynomial coefficient, not a physical noise threshold.

Let d_o1,d_o2 be the two auxiliary matched outer masses. Their sum equals the mean original matched disagreement probability minus 2<J> minus <R1+R2>. Indeed the mean matched disagreement is <x+y-2C>, with C=Hh-J. This single original event has target mass 4/17, so its error is at most e, rather than 2e. By Cauchy-Schwarz and the new scalar inequality,
    L2=max(0,4/17-e-2K e/k0-sqrt(22 K e)) <= d_o1+d_o2 <= U2=4/17+e+sqrt(22 K e).
Intersect with twice the individual outer bounds L1,U1 from PR32. Define L0=U0=0. Each r-element outer subset (r=0,1,2) therefore has matched mass in [Lr,Ur]. This uses the joint outer event and scalar sum bound, not an assumption of independent residuals.

## Prefix majorization and transfer
Use PR32's core subset lower/upper bounds l_j,u_j and its mismatch upper bound delta, with exact same constants, orthogonal budget and probability transfer. For any k-label subset containing r outer labels and k-r core labels, the marginal mass is bounded by
    min(1, delta+u_(k-r)+U_r, 1-l_(13-k+r)-L_(2-r)).
The first nontrivial bound counts the total mismatch only once; the second uses the matched masses of the complement. Maximize this expression over r from max(0,k-13) through min(2,k), then use the least concave upper hull of the resulting prefixes (endpoints 0,1). Both bounds hold for the same subset before taking the maximum, so no unjustified exchange of max and min occurs. The normalized nonincreasing slopes majorize either marginal. The PR32 entropy, Fano, Holevo and quantum relative entropy data-processing argument yields the stated theorem on original spaces, with no measured ancillary flag. The mixed-state conclusion is only quantum mutual information.

## Exact replay
First replay PR31 verify_dimension.py for its inherited four scalar inequalities, then run Python 3.13.5 / SymPy 1.14.0, without -O:
    python joint_outer.py
    python verify_joint_info.py
Both new exact source files were executed locally and their Git blob hashes matched before commit. The interval proof covers all A in [0,sqrt(237K)] with 1475 intervals of width 1/100, using outward rational root/logarithm bounds inherited from PR32; all majorization hulls, monotonic Fano range and strict entropy inequality are checked. The minimum lower floor is 3200485/1000000 bits, worst interval 622. Exact output:
{"checks":107480,"den":13400,"information_floor_1e6":3200485,"intervals":1475,"negative_control":{"den":13300,"information_floor_1e6":3195711,"intervals":295,"step":20,"worst_interval_index":124},"step":100,"without_joint_control":{"den":13400,"information_floor_1e6":3192545,"intervals":295,"step":20,"worst_interval_index":172},"worst_interval_index":622}
The two interval controls fail to certify, not physical counterexamples. An alternative scout splitting the core difference budget between a subset and its complement produced no meaningful gain; not used. Total new assertions 111440 plus the separately evaluated scalar mutation.
SHA256 joint_outer.py f2e9748a91338725c5bcfa53fee8eac3ebf0a2eaf4b5b67c9b0d48c21a21e71d
SHA256 verify_joint_info.py 8d06b7969a98b95a29d8d1d7ca6a5bead7118f698cdc3a102ac4410fb32d9d0d

## Comparison and disclosure
Same-scope public comparator is PR32. The targeted current Gazi/Feng catalogue PR searches returned no matching entries, but this is not exhaustive external priority evidence; primary context and inherited citations are Gazi et al. arXiv:2610.41448v1 and Chaturvedi–Pawłowski arXiv:2611.21371v1 (as in PR31/32). Fresh public search did not recover the exact primary papers in this invocation. The public catalogue's current CONTRIBUTING.md requires human review and verification of AI-provided information; that attestation has not occurred, so no external catalogue submission is made. No independent human or fresh native proof receipt, no full kernel certification, no Governor release. No restricted third-party source data redistributed. No new paid resources or changes to the protected branch.
