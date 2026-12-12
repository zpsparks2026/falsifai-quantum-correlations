# Coarse-word matching: substantially larger classical sufficient radii

**Zach Sparks — falsIF.ai — December 12, 2026.** GPT-6.2 assisted conventional proof and author-side exact replay. This addendum strengthens the initial proof in this directory. It concerns classical shared-variable resources, not optimal radii, a quantum dimension bound, a catalogue record, independent verification, native admission, Lean/Nanoda certification or Governor release.

For the fixed thirteen-input Gazi table and the local product-response representation of README.md, the stronger sufficient radii are

    epsilon <= 1/6242  implies at least 15 positive-probability shared labels;
    epsilon <= 1/9012  implies shared discrete Shannon entropy > 16/5 bits.

These are improvements by factors strictly greater than 11 and 54 over the initial classical proof in README.md, and strictly greater than 1,063,944 and 3,228,603 over the respective PR20 sufficient classical radii. The larger quantum scope of PR20 is unchanged.

## 1. Coarse good pairs and a larger exact gap

Use the deterministic integer numerator g=nab+n-a-b-2(n-1)c from README.md, for n>=3, where a,b are the two zero-word sizes and c the intersection size.

For each party partition the full word space into the n singleton classes (one zero, at the specified setting), one large class (at least two zeros), and one empty class (no zeros). There are n+2 mutually disjoint classes on each side. Match the singleton classes by setting, match Alice-large to Bob-empty (U), and Alice-empty to Bob-large (V). Call a pair good if its class pair is one of these matches, bad otherwise. These coarse good pairs include the original zero-witness pairs but are not asserted to all have zero witness.

Every bad pair satisfies g>=n-1. By symmetry a<=b. For a=0, a bad pair must have b<=1, so g=n-b>=n-1. For a=b=1, bad means c=0, giving g=2(n-1). For a=1,b>=2 use c<=1 to give g>=(n-1)(b-1). Finally for a>=2 the original bound g>=n(a-1)^2>=n applies. The gap n-1 is attained at a=0,b=1,c=0. Since all deterministic pairs have g>=0, the global bad probability delta satisfies

    delta <= n³ W(p)/(n-1) <= D := n³ epsilon/(n-1),

using the original TV witness bound. No near-full-word requirement is imposed on the coarse unilateral classes.

## 2. Aggregate bad-event bound

Fix the following n+2 events: e_i is 00 at the matched input i,i (for each i), e_U is 01 at 0,0, e_V is 10 at 0,0. On the good set, each such event can occur only in its corresponding matched class. Its probability may be strictly smaller than the class probability; equality is not needed.

For any deterministic pair the number of these events that occurs is at most c+1_{a+b>2c}. On a bad pair this is at most 2g/(n-1). Indeed if c<=1, the count is at most 2 and the coarse gap applies. If c>=2 and a=b=c, the count is c and g=n(c-1)^2, so the claim follows from c<=2(c-1)^2. Otherwise at least one size exceeds c; monotonicity of g in a and b for both at least c>=2 gives g>=n(c-1)^2+nc-1. This is at least (n-1)(c+1)/2 (in fact nc-1 >= (n-1)c and c >= (c+1)/2). Averaging proves that the sum of probabilities of the specified events restricted to bad pairs is at most 2 n³ W(p)/(n-1)<=2D. For any single event the corresponding bound is delta<=D.

## 3. Round shared labels using the coarse matching

As before, given K=k, sample independent full words to realize the conditional product responses. Let alpha_l,beta_l now be the conditional probabilities of the corresponding coarse classes on each side. These are genuine probability partitions; the matching is a bijection. Put M=sum_l alpha_l beta_l, choose l(k) maximizing alpha_l, and let L=l(K) have weight vector z. The unselected good-class mass conditioned on k is

    M-alpha_l(k) beta_l(k) <= 1-alpha_l(k) <= 1-M.

Averaging, the total good-class mass not selected by its original label is at most delta. Let m_l be the unconditional good-class mass of l and u_l its unselected part. Then m_l<=z_l+u_l and sum_l u_l<=delta. Let b_l be the probability of the specified event e_l on bad pairs; by Section 2, b_l<=delta and sum_l b_l<=2D.

On the good set e_l belongs only to class l, so p(e_l)<=m_l+b_l. The target event probabilities are exactly the target weights w_l (1/17 for each singleton and 2/17 for each unilateral label). Since |p(e_l)-w_l|<=epsilon, we obtain the one-sided inequality

    w_l-z_l <= epsilon+u_l+b_l.

In particular w_l-z_l<=epsilon+2D. At n=13, epsilon+2D=(2203/6)epsilon. For epsilon<=1/6242, this is strictly less than 1/17 (17*2203/6=37451/6<6242). Every z_l is therefore positive, and the deterministic map K -> L requires at least fifteen original positive-probability shared labels.

For entropy, sum the one-sided inequality only over indices with w_l>z_l. There are at most fourteen such indices since both weight vectors sum to one. Their total positive difference equals TV(w,z), so

    TV(w,z) <= 14 epsilon + sum_l u_l + sum_l b_l
            <= 14 epsilon + 3D
            = (2253/4) epsilon   (n=13).

Hence epsilon<=1/9012 ensures TV(w,z)<=1/16. The original maximal-coupling entropy argument in README.md then gives H(K)>=H(L)>5311/1632>16/5 bits. The entropy statement concerns discrete shared variables, including countably infinite ones; no differential entropy claim is made.

The one-sided deficit step is essential: the good unilateral classes allow partial words. Treating their event probabilities as exactly their class weights would be false. Also allowing singleton words into the large classes would destroy the matching partition. We use neither shortcut.

## Reproduction and disclosure

Run `node verify_coarse.cjs`. Exact integer arithmetic checks 316236 feasible triples (n=3..50), including the coarse gap and aggregate event inequality; 61 n=13 fixtures, 21 within both stated radii; 22 scalar/merged-label controls; 656458 assertions total. The fixtures also check the one-sided event and aggregate deficit inequalities. The two scalar controls verify the sharp gap example and singleton exclusion; the other twenty fixtures merge two labels. These finite checks complement the complete conventional argument above, not an independent or kernel proof.

Original sources and attribution as in README.md: Gazi et al. arXiv:2610.41448v1 and Chaturvedi–Pawłowski arXiv:2611.21371v1, with our PR1 harmonic witness, PR8 exposed face, PR18 exact resource theorem and PR19–20 earlier robustness estimates. The coarse partition and deterministic rounding argument here do not transfer to quantum models by fiat. No novelty priority claim, external source data or code redistribution, new catalogue submission, native execution, matched native receipt, independent admission or Governor release. The earlier quantum bounds and R2 frozen proof candidate remain unchanged.
