# Exact distance and rigidity under the rank-12 zero-amplitude hypothesis

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted conventional proof and author-side exact rational certificate. Independent human/native review pending. Scoped theorem, not a universal dimension-14 optimum, catalogue record or Governor release.

## Claim and comparison

Let q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17 for 13 settings each. Among binary nonsignalling tables p for which there exists a complex 13-by-13 matrix M of rank at most 12 with p(00|i,j)=|M_ij|^2, the minimum maximum-context total variation distance to q is exactly e0=1/2448. This assumption is satisfied by the PR25 pure rank-14 realization with rank-one core effects on a 12-dimensional carrier and two noncontributing outer sectors. More generally it covers arbitrary complex unequal rank-one core effects and arbitrary pure core amplitudes, without equal overlaps or constant marginals, whenever the outer sectors contribute zero to 00. No assumption that every dimension-14 correlation has this representation is made.

PR25 proved this endpoint only within a constant-marginal, constant-overlap-ratio family. The present theorem extends the optimality statement to all nonsignalling tables satisfying the stated amplitude rank hypothesis. At equality the matched and unmatched 00 probabilities are forced to be 1/17 and 1/2448 respectively; each party's zero marginal is constant (the two constants may differ), with their deviations from 3/17 summing to 1/2448. After unit-modulus row and column changes, M equals sqrt(e0)(13I-J), where J is the all-ones matrix. The unrestricted dimension-14 distance bracket from PR26 remains [1/25200,1/2448].

## Proof

Write D=1/17 and let e be the maximum-context TV distance. Write d_i=p(00|i,i)=D+delta_i, r_ij=p(00|i,j) for i!=j, and a_i,b_i for the Alice/Bob zero marginal deviations from 3/17. If e=0 then M is diagonal with all diagonal magnitudes sqrt(D), contradicting rank<=12. Suppose 0<e<=e0, and set t_i=delta_i/e, so -1<=t_i<=1. Event-wise TV bounds give
- r_ij<=e (unmatched 00);
- a_i+b_i<=e+delta_i (matched 11);
- 2r_ij<=e+a_i+b_j (unmatched event {01,10}).
Thus r_ij+r_ji<=min(2e,2e+(delta_i+delta_j)/2). Cauchy-Schwarz and the tangent upper bound sqrt(1+x)<=1+x/2 for x>=-1 imply
    (|M_ij|+|M_ji|)/sqrt(e) <= 2 w(t_i,t_j),
    w(t,u)=1+min(0,t+u)/8.
Multiply rows by phases to make M_ii positive. Take a nonzero complex kernel vector v, and put z_i=|v_i|. Expanding Re(v* M v)=0 gives
    0 >= sum_i sqrt(D/e+t_i) z_i^2 - 2 sum_{i<j} w(t_i,t_j) z_i z_j.
Define L(t)=12+t/24-t^2/10000. For |t|<=1, L(t)>0 and L(t)^2<=144+t: the coefficient multiplying t^2 in the difference is at most 1/576-24/10000+1/120000+1/100000000<0. Hence sqrt(D/e+t_i)>=L(t_i), strictly if e<e0 or t_i!=0.

We prove the real symmetric quadratic form
    Q_t(z)=sum L(t_i)z_i^2-2 sum_{i<j}w(t_i,t_j)z_i z_j
is nonnegative for all z>=0 and all t in [-1,1]^13. Partition the cube by the hyperplanes t_i+t_j=0. On each resulting closed polytope the off-diagonal term is affine in t, and the diagonal term is concave in t for fixed z. Thus a lower bound at every vertex suffices. Every vertex has coordinates in {-1,0,1}: active equations are t_i=+/-1 or t_i=-t_j. In each connected component of the graph of the latter equations, an anchor at +/-1 fixes all entries to +/-1; an odd cycle forces all to 0; an unanchored bipartite component has a free alternating perturbation, contradicting vertex status. This covers isolated nodes as well. The vertex reduction is exact, not a grid approximation.

At a vertex let n_- , n_0 , n_+ be the counts, summing to 13. The matrix of Q has diagonal L(t_i) and off-diagonal -w(t_i,t_j). Within each of the three groups the sum-zero subspace has positive eigenvalue L(t)+w(t,t). On the group-constant subspace, using unnormalized group values, the matrix is
    B_ii=n_i[L(t_i)-(n_i-1)w(t_i,t_i)],
    B_ij=-n_i n_j w(t_i,t_j).
Omit empty groups. The accompanying exact rational verifier checks all 105 count triples and all 573 nonempty principal minors of these matrices. All are nonnegative; all 572 minors other than the all-zero-t scalar quotient are strictly positive. The least strictly positive minor is 1247/2500. By the principal-minor characterization of positive semidefiniteness, Q is nonnegative at all vertices (indeed for all real z there), and positive definite at every nonzero vertex. Concavity gives Q_t(z)>=0 for z>=0 everywhere, strictly positive for nonzero t and nonzero z, since a convex combination representing nonzero t must use a nonzero vertex with positive weight.

For e<e0 the strict diagonal comparison now contradicts the kernel inequality. At e=e0 that same inequality forces t=0, and the form becomes 13 sum z_i^2-(sum z_i)^2, forcing every z_i equal and positive. Equality in every pair estimate then gives |M_ij|=sqrt(e0) off the diagonal. Equality in Re(v*Mv) forces each off-diagonal term to be negative real after conjugating by the diagonal matrix of kernel-vector phases. With diagonal sqrt(D)=12sqrt(e0) the resulting matrix is sqrt(e0)(13I-J). The marginal inequalities imply a_i+b_i<=e0 and a_i+b_j>=e0 for i!=j. Summation over all off-diagonal pairs gives sum_i(a_i+b_i)>=13e0, hence equality everywhere, and a_i,b_j are separately constant with sum e0. (For n=13 there is always a third distinct index for the comparisons.) The PR25 construction attains e0 and meets all hypotheses, proving exact attainability. No converse for general mixed or arbitrary rank-two core effects is claimed.

## Reproduction and limits

Run python3 verify.py (standard-library Fraction, no external data). The proof above supplies the continuous vertex reduction and amplitude-rank transfer. 1,424 exact assertions, including two negative controls: dropping the min(0,.) cap makes the all-negative vertex fail, and omitting the quadratic diagonal correction makes the lower square comparison fail. See results.json. Author-side exact run, not independent certification.

Exploration: a separate floating-point differential-evolution search of a symmetric distributed-null-direction compression (13 core + two outer labels, null direction allowed to mix core mean with outer mean, normalized projected rank-two effects) recovered PR25 but did not improve its upper bound. An initial search wrongly capped the unnormalized core effect coefficient at one, thereby excluding the known witness; corrected normalization and positive-contraction constraints restored it. This numerical negative result is not a proof for the distributed-null class. The present proof instead closes a different, amplitude-rank-restricted class.

Sources: Gazi et al., arXiv:2610.41448v1; Chaturvedi–Pawlowski, arXiv:2611.21371v1 (fresh direct abstract requests failed; historical pinned comparisons in PR1/PR26). Prior same-scope comparison PR25, pinned head ec500d467239efd7a63c929fee6f0be94ccf8634; wider unrestricted bracket PR26, head 5806385f54fb02a8022edcb7a50929e8f4e25bae. Current Tao contribution guidelines blob 9ad2fc551fa7fa365a414637fbad9581ab39af5b require human verification of AI-assisted submissions; catalogue and Feng/Gazi PR searches returned no match, not an exhaustive novelty audit. This is a scoped exact optimum, no claimed numerical catalogue improvement or independent/native acceptance. No restricted materials redistributed.
