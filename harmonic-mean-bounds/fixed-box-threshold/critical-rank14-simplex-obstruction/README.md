# Explicit rank-14 obstruction to a large critical quantum resource radius

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted conventional proof and author-side exact arithmetic. Scoped constructive upper bound, not a global optimum or catalogue record. Independent human and native formal verification pending.

## Result

For the fixed Gazi critical 13-input table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, there is a single fixed pure bipartite state of Schmidt rank 14 on two local dimension-14 spaces and fixed binary POVMs generating p at maximum-context total variation distance exactly 1/2448 from q.

Together with the sufficient lower bound in [PR24](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/24), this brackets both the distance to the set allowing at least one local dimension <=14 and the distance to the pure Schmidt-rank <=14 set:

    1/79000 <= distance infimum <= 1/2448.

The lower bound theorem actually excludes all such realizations at the closed radius 1/79000; we do not infer a strict bound on an infimum for a nonclosed set. The upper endpoint is attained by the explicit construction below. The ratio of the upper to lower endpoints is 79000/2448 <33. In particular a universal closed-radius theorem guaranteeing both dimensions and pure Schmidt rank >=15 cannot extend to radius 1/2448. No entropy obstruction at the 3.2-bit threshold is claimed.

## 1. Core simplex

In real Euclidean 13-space let V be the hyperplane perpendicular to the all-ones vector. Its orthogonal projector is Pi=I-J/13, where J is the all-ones matrix. V has dimension 12. Let v_i=13 e_i-1 for i=1,...,13. These belong to V, and

    v_i^T v_i=156,  v_i^T v_j=-13 (i != j).

Define P_i=v_i v_i^T/156 on V, extended complex-linearly to its complexification. These are rank-one orthogonal projectors (trace 1), with Tr(P_i P_j)=1 for i=j and 1/144 otherwise. No 13th local core dimension is used: V itself is the carrier. Append two mutually orthogonal one-dimensional spaces labelled U and V_out to each party, giving the actual local space of dimension 14. The standard regular-simplex construction is elementary and not claimed novel.

## 2. State and measurement

Let alpha be the unique positive root of

    1583 alpha^2 +288 alpha -1728=0.

The polynomial is strictly increasing for nonnegative alpha, negative at 19/20 and positive at 1. Hence 19/20<alpha<1. Set c=1/(17 alpha^2), u=1/2-6c. Since 17(19/20)^2>12, c>0 and u>0. The normalization 12c+2u=1 is exact.

For any real orthonormal basis f_1,...,f_12 of the core, take the pure state

    psi = sqrt(c) sum_{k=1}^{12} f_k tensor f_k
          +sqrt(u) (U tensor U + V_out tensor V_out).

All 14 Schmidt coefficients are positive; the state is normalized and has Schmidt rank 14. For outcome zero Alice's effect at input i is alpha P_i on the core, identity on U and zero on V_out. Bob's effect at input j is alpha P_j on the core, zero on U and identity on V_out. The complementary effects give outcome one. These are positive contractions because 0<alpha<1. The same single state and fixed measurement family are used for every context; no external shared flag or input-dependent state.

The maximally correlated core vector sum f_k tensor f_k has squared norm 12 and satisfies <Phi|A tensor B|Phi>=Tr(A^T B), by expansion in the real basis. The block diagonal measurements eliminate cross-block terms. Thus joint zero probability is c alpha^2 Tr(P_i P_j); both zero marginals are u+c alpha. By the root equation,

    c alpha^2 = 1/17,
    c(6-alpha)=1583/4896,
    u+c alpha = 1/2-1583/4896=865/4896=3/17+1/4896.

All table probabilities are consequently rational despite the algebraic state and effect parameters.

With common denominator 4896, the difference p-q in outcome order 00,01,10,11 is (0,1,1,-2) at each matched context and (2,-1,-1,0) at each unmatched context. Both have l1 norm 4/4896, so each context TV equals 1/2448. This is an actual physical witness, not a numerical feasibility estimate.

## 3. Optimality within the restricted ratio family, not the full model

In fact 1/2448 is optimal among any binary nonsignalling tables with constant Alice and Bob zero marginals, constant matched 00 probability d>=0, and constant unmatched 00 probability r=d/144. This includes the symmetric regular-simplex core ansatz with independent local effect scalings and arbitrary outer weights, but is not a universal restriction on dimension-14 quantum tables.

Let e_A,e_B denote the differences of the respective zero marginals from 3/17, and f=d-1/17. If epsilon is max-context TV, the unmatched 00 event gives epsilon>=r. The unmatched event {01,10} gives epsilon>=2r-e_A-e_B because its probability difference is e_A+e_B-2r. The matched 11 event gives epsilon>=e_A+e_B-f. Summing the latter two gives epsilon>=r-f/2. When d>=1/17, the first bound already gives epsilon>=1/2448. When d<1/17,

    r-f/2 = 1/2448+(1/17-d)(1/2-1/144) >=1/2448.

The constructed table attains equality, so the restricted result is exact, allowing even unequal constant marginals. This argument does NOT prove that any dimension-14 realization obeys r=d/144, nor does it determine the global optimal noise radius.

## 4. Reproduction and provenance

Run node verify.cjs (BigInt, no dependencies). Checks include the exact hyperplane orthoprojector and every core projector's self-adjointness, support and idempotence, all 169 trace overlaps and 676 probability coordinates, normalization and positivity of the rational table, exact TV in every context, root interval and strict positivity, and two explicit rejected parameter mutations. The universal carrier and state construction above supplies the mathematical transfer; the finite checks reproduce the exact witness.

Original table: Gazi et al., [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1), Oct 30, 2026. Prior exact threshold: PR1, with comparison to Chaturvedi–Pawlowski [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), Nov 16, 2026. Same-scope resource lower-bound comparator PR24, pinned head 2a78916adc66cb027c5e5ba7d1ce4a4083f6322d; the prior PR19 explicitly made no upper-bound claim. PR1/PR19/PR23/PR24 read; fresh primary HTML access failed and Gazi abstract mirror accessible. No exhaustive novelty audit or Feng priority claim. Fresh Tao catalogue guidelines and PR search returned no corresponding entry; human verification required before a submission. This is a scoped constructive upper bound, not a claim of optimal unrestricted compression, independent validation, native Lean/Nanoda certificate or Governor release. No protected merge or redistribution of restricted data.
