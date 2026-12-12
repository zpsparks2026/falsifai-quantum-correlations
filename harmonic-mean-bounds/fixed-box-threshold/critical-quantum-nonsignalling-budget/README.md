# Sharper critical Gazi resource robustness via a nonsignalling spectral budget

Zach Sparks, falsIF.ai — December 12, 2026. GPT-6.2 assisted derivation, implementation and author-side replay. Conventional mathematical proof with exact rational computational certificates; independent review, native admission and full kernel certification pending. No catalogue acceptance or absolute priority claim.

## Results and scope

Let q(00,01,10,11|i,j) = (delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, with i,j=1,...,13. Let epsilon be the maximum, over the 169 contexts, of the total variation distance of a spatial binary POVM correlation p from q. A single fixed state and fixed local measurement family are required, with no external free shared classical flag. The following claims are for both local dimensions separately (including mixed-state realizations) and for pure-state Schmidt rank.

* If epsilon <= 1/12950, both local dimensions and, for a pure realization, the Schmidt rank are at least 15.
* If epsilon <= 1/17000, pure-state entanglement entropy and mixed-state quantum mutual information, respectively, exceed 16/5 bits. The latter does not assert mixed-state entanglement.
* The prior explicit rank-14 realization has distance strictly below 1/2482. The new sufficient lower radius improves 1/13708 by the exact factor 13708/12950; the information radius improves 1/18300 by 18300/17000. The unrestricted dimension distance infimum lies between 1/12950 and 1/2482 (strict at the upper endpoint), not an exact optimum.

Comparators: [PR29](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/29) (pinned 5191f03a076390b6948db88a4c14b3b8be849c56), [PR30](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/30) (pinned 4cbd99e715af022aba8a27c71393dd980fad27ed). Method inherits the readout and transfer of [PR26](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/26) (5806385f54fb02a8022edcb7a50929e8f4e25bae), conditional discrimination of [PR28](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/28) (e84f65e613458cb5b5206bb6478d70765382cb1f), and the nonsignalling support calculation of [PR2](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/2). The new contribution is the combination of a sharper nonsignalling budget with changed scalar flags and harmonic mixing, then exact transfer at the displayed new endpoints.

## 1. Sharper expectation bound without physical symmetrization

Use separate local projective dilations of all binary effects with common initial ancilla embeddings for each party, as in [PR1](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1) and PR26. Explicitly, for each effect E on a local space, the projection on its doubled space is the block matrix with entries E, sqrt(E(I-E)), sqrt(E(I-E)), I-E. All cross-party operators commute. Purify the state in an unmeasured environment if necessary; the dilated unit vector is psi. This is a proof device; auxiliary readout POVMs are later compressed to the original local spaces.

Write S=sum_i P_i and T=sum_j Q_j, A=S/13, B=T/13, C=sum_i P_i Q_i/13. Put t=1/13, k=2t(1-t)=24/169, lambda=97/100. Let h(x,y)=2xy/(x+y) with continuous zero value at the origin. For x,y in [0,1], define

    Hh(x,y)=lambda h(x,y)+(1-lambda)(x+y-1+h(1-x,1-y))
    g(x,y)=xy+t^2(1-x-y)-k Hh(x,y).

The PR1 variational harmonic inequalities bound C above by both h(A,B) and A+B-I+h(I-A,I-B), since 0<=C<=A,B and 0<=I-A-B+C<=I-A,I-B. Thus J=Hh(A,B)-C>=0. For completeness, if 0<=Z<=X,Y and X,Y commute, split a vector via the commuting multipliers Y/(X+Y), X/(X+Y) (each 1/2 on the common kernel). The squared triangle inequality for Z^1/2 followed by domination gives Z<=h(X,Y). No inverse of an operator with zero spectrum is required.

To see g>=0, fix s=x+y and vary p=xy in [max(0,s-1),s^2/4]. The expression is affine in p. At the upper endpoint it equals (s/2-t)^2. At the lower endpoint for 0<s<=1 it equals (1-s)[t^2-k(1-lambda)s/(2-s)], and for 1<=s<2 equals (s-1)[1-t^2-k(2lambda/s+1-lambda)]. These are nonnegative by t^2>=k(1-lambda) and 1-t^2>=k(1+lambda), checked exactly. Endpoints s=0,2 follow by continuity.

Let W=<g>+k<J>=r+t^2 w-2td, with r the mean all 00, d the mean matched 00, w the mean matched agreement. W(q)=0. Let alpha,beta be changes of the averaged zero marginals from q, delta the change of matched mean 00, z0 the mean unmatched 00. Nonsignalling makes these same averaged marginals in matched and unmatched contexts, without symmetrizing the physical realization. TV bounds the change of every event, hence z0<=epsilon, alpha+beta-2delta<=epsilon (matched disagreement), and 2z0-alpha-beta<=epsilon (unmatched agreement). Direct expansion gives

    169 W = 156 z0 - 11 delta - alpha - beta
          = 143 z0 + (11/2)(alpha+beta-2delta)
                    + (13/2)(2z0-alpha-beta)
          <= 155 epsilon.

Write K=155/169. Both <g> and k<J> are nonnegative and their sum <=K epsilon. The coefficient K is sharp over nonsignalling perturbations: at epsilon=1/1000 raise Alice's zero marginal and every unmatched 00 by epsilon, hold Bob's zero marginal and matched 00 fixed. Both context TVs equal epsilon; positivity is checked by the script. This sharpness does not assert a quantum realization of that perturbation.

## 2. Scalar certificates

For u in [0,13], set L(u)=(1-u)^2(1-3u/4) on [0,1] and zero elsewhere; H(u)=1-(1-z)^2(1+2z), z=(u-1)/12, on [1,13] and zero elsewhere. Put F(u)=1-L(u)-H(u). Each flag is nonnegative, their sum is one, and F(u)/u has bounded continuous extension 11/4 at zero. Use x=S/13,y=T/13 also for scalar spectral arguments; let a=F(S)F(T), b0=ST and bad=1-a-H(S)L(T)-L(S)H(T).

On the entire scalar square [0,13]^2 the following four inequalities hold:

    bad <=252 g
    (sqrt(a)-sqrt(b0))^2 <=237 g
    bad+(sqrt(a)-sqrt(b0))^2 <=288 g
    (x-Hh-H(S)L(T))^2 <=22 g.

For exact reduction put s=x+y,p=xy,D=s(2-s),
    Hn=2lambda p(2-s)+(1-lambda)((s-1)D+2(1-s+p)s)
    G=(p+t^2(1-s))D-k Hn
    Q=a^2+6ab0+b0^2
    V=(a-b0)^2(a+b0)D.
The four polynomial certificates are 252G-bad D, 237GQ-V, (288G-bad D)Q-V, and 22GD-(xD-Hn-H(S)L(T)D)^2. Each is nonnegative. Divide by positive D and Q where appropriate, using sqrt(ab0)>=2ab0/(a+b0), which implies (sqrt(a)-sqrt(b0))^2 <= (a-b0)^2(a+b0)/Q. Extend to the remaining points by continuity (positive S,T and S+T<26 give dense interior).

For each polynomial and each of the four rectangles split at S=1,T=1, the certificate checks both parametrizations S=1+A r,T=1+B r z and S=1+A r z,T=1+B r, A,B independently in {-1,12}, r,z in [0,1]. They cover the rectangle by taking the maximum of normalized coordinates as r. For power coefficients c_ab with bidegree m,n, the (i,j) Bernstein coefficient is sum c_ab binom(i,a)binom(j,b)/(binom(m,a)binom(n,b)), over a<=i,b<=j. Binomial expansion proves the change of basis. Bernstein basis functions are nonnegative and sum to one. If any coefficient is negative, exact midpoint de Casteljau subdivision with integer common scaling replaces the patch by both closed child patches, alternating coordinate axes. The script asserts termination within depth 24, full binary-tree count and all nonnegative leaf coefficients. Actual run: 32 roots, 72 total nodes, 52 leaves, 7576 nonnegative coefficients. This covers the continuous domain, not just a grid. Mutation 288 to 286 fails at the rational point S=1/1000,T=13.

## 3. Original-space readout and shared error allocation

Alice's 15 auxiliary labels consist of the 13 core Kraus operators P_i sqrt(F(S)/S) and the outer operators sqrt(H(S)),sqrt(L(S)). Bob uses Q_j sqrt(F(T)/T) and the swapped outer operators sqrt(L(T)),sqrt(H(T)). Each local sum of adjoint-products is I by projectivity and the functional calculus, including the kernel of S or T. The corresponding POVM effects are separately compressed to the original spaces by their initial ancilla isometries. Thus the resulting joint distribution X,Y is obtainable by POVMs on the original state and spaces; the purifying environment is not measured.

The direct core block map K0=(P_i Q_j) has K0* K0=ST. The modified map is K1=K0 sqrt(F(S)/S)sqrt(F(T)/T). Joint spectral calculus gives ||(K1-K0)psi||^2=<(sqrt(a)-sqrt(b0))^2>. Let e>=epsilon be fixed. Let a_i sqrt(e) be the norm of individual matched block differences; let A2=sum_i a_i^2 and b sqrt(e) be the norm of all unmatched block differences. Let hbad=<bad>, the probability of a bad coarse pair. Orthogonal direct-sum accounting and Section 2 yield

    A2+b^2<=237K
    hbad/e+A2+b^2<=288K
    hbad/e<=252K.

The 156 unmatched original probabilities are each <=e. Mismatch m in the 15-outcome readout is hbad plus the unmatched core squared norm; the triangle inequality yields

    m/e <=252K+(sqrt(156)+b)^2
    m/e <=156+288K+2sqrt(156)b-A2.

Write u^2=1/17-e. For matched masses d_i, sqrt(d_i)>=u-a_i sqrt(e). More generally every k-core subset has matched mass >=max(0,sqrt(k u^2)-sqrt(A2 e))^2, by the triangle inequality on its whole block vector. The two outer matched masses are each >=2/17-sqrt(22K e)-(1+K/k0)e, where k0=24/169 is the harmonic coefficient. Indeed mean matched 01=<A-Hh>+<J>, within e of 2/17; subtract <J><=K e/k0 and bound the difference from <H(S)L(T)> by Cauchy-Schwarz using the outer inequality. Swap parties for the other outer mass.

## 4. Dimension transfer

Take e=1/12950, t'=3855/4000, ell=t'^2/u^2, r=e/u^2. Each core d_i>0 since 237K e<u^2. For conditioning in either direction let n_i be off-diagonal mass in the corresponding row or column; sum n_i=m. For d>0,n>=0,ell>0,

    n/(d+n) <= ell n + max(0,1-sqrt(ell d))^2.

If ell d>=1 this follows from n/(d+n)<=n/d; otherwise d/(d+n)+ell(d+n)>=2sqrt(ell d) by AM-GM. Exact rational squared comparison verifies both outer lower masses >1/ell so their penalty vanishes. Core penalties sum to at most 13(1-t')^2+2t'(1-t')sqrt(r)sqrt(13 A2)+t'^2 r A2. The final term cancels the negative A2 in ell m. Cauchy-Schwarz over A2+b^2<=237K now bounds total conditional failure by B+sqrt(V), where

    B=(156+288K)t'^2 r+13(1-t')^2
    V=4t'^2(237K)r(156t'^2 r+13(1-t')^2).

The exact certificate checks B<1 and (1-B)^2-V=1496140219275386949/2684135178649600000000>0. Thus the sum of 15 conditional successes exceeds 14. Condition on Bob's readout outcome i (positive marginal by positive matched mass) to obtain a trace-one Alice state sigma_i<=I; for compressed POVM M_i, sum_i Tr(M_i sigma_i)<=sum_i Tr(M_i)=d_A in finite dimension. Thus d_A>=15, and swapping parties gives d_B>=15. Infinite-dimensional cases are immediate on that side. A pure finite Schmidt rank realization can be compressed to its Schmidt supports, so Schmidt rank>=15. These comparisons are non-strict in the TV endpoint and strict where needed in the dimension transfer. The chosen certificate fails at denominator 12942; that does not prove physical failure at that radius.

## 5. Information transfer

Take e=1/17000 and A=sqrt(A2). Cover [0,sqrt(237K)] with intervals [lo,hi] of width 1/100, clipping the final interval implicitly. For each interval use A<=hi in the core subset lower bounds, b<=sqrt(237K-lo^2) and -A2<=-lo^2 in the two mismatch upper bounds. Outward rational square-root brackets with denominator 10^9 are verified by squared comparisons. Let L_j=max(0,sqrt(j u^2)-A sqrt(e))^2 with the corresponding conservative replacements, and U the conservative outer lower bound. For either marginal, its k largest probabilities have sum <= 1-min(1,min_r(L_(15-k-r)+r U)), with max(0,15-k-13)<=r<=min(2,15-k); the complement contains r outer labels and 15-k-r core labels. Use endpoints zero and one for k=0,15. The least concave upper hull is constructed by deleting any middle point violating nonincreasing slopes; the resulting 15 slopes v are checked sorted, nonnegative, sum one, and dominate each prefix. Hence v majorizes the marginal, and Schur concavity gives H(X),H(Y)>=H(v).

Let delta be the lesser of the two outward mismatch upper bounds on the same interval. Each satisfies 0<delta<14/15. Fano's inequality and monotonicity of h2(delta)+delta log2(14) on this interval give
    I(X:Y)>=H(v)-h2(delta)-delta log2(14).
The logarithm brackets use reduction by powers of two to [1,2], then log(y)=2 sum_{j>=0} z^(2j+1)/(2j+1), z=(y-1)/(y+1); after 18 terms the tail is at most 2 z^37/(37(1-z^2)). All rounding is outward at denominator 10^12, including division by the positive enclosed log(2). Every interval lower bound exceeds 16/5; the global floor rounded down to six decimals is 3.202861 bits. The negative control e=1/16500 gives a conservative floor 3.186415 rather than certifying >3.2 (not a physical counterexample). For pure states Holevo bounds I(X:Y) above by original Schmidt entropy; for mixed states quantum data processing bounds it above by original bipartite quantum mutual information. This proves both claims.

## 6. Constructive endpoint replay and provenance

The inherited PR30 rank-14 witness is independently re-expressed author-side using the full 14-dimensional rational coordinate metric G=(13/12)(I_12+J_12) direct sum I_2. The core basis is sqrt(13/12)(e_i-e_13), so the coordinates of w_i are delta_ij-1/13. The isometries W_i satisfy W_i^T G W_i=I_3. With PR30's two exact positive contractions E,B, effects W_i E W_i^T G and W_i B W_i^T G act on the original 14-dimensional spaces. Exact LDL positivity for each effect and complement and metric symmetry are checked; the diagonal Schmidt operator D commutes with G. The script uses the trace formulas for the real Schmidt state in this metric, including normalization and all 169 contexts, not merely two orbit representatives. Exact maximum TV is
    104263413578405992253463543529583811666961699302247/258812257913601325312500000000000000000000000000000000
which is strictly below 1/2482. This is an author-side replay and not third-party verification.

Run (without -O), Python 3.13.5 and SymPy 1.14.0:
    python verify_dimension.py
    python verify_information.py
    python replay_rank14.py
The committed output JSONs preserve the scalar and interval results. Actual counts: 7639, 92081 and 386 exact assertions respectively, 100106 total. Initial unsuccessful candidate constants and tighter denominator attempts were rejected; numerical search only proposed parameters and is not used as proof. SHA256:
    verify_dimension.py 352361d90faa9b918d87c7b1856c14093596444a9e84716e1ce4d3bf6584ae72
    verify_information.py 179d72625129798371a63eb0a59dbaac6bbd5a4fbc3061b77d951719c1e42eda
    dimension_output.json 2d3c722348e1a6d46be718b984af4b5580296a84f793d1b9ed77748c01a4bca1
    information_output.json 7a7bd682bc45e09e55ece733889c3e6c09e9f610f4beea202c91974c7f57ce91
    replay_rank14.py 7b38f536ac723ca3de6404b09b8a5654c9be1f8558c80e01798e8aecfdff797c

Primary context: Gazi et al., [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1), and Chaturvedi–Pawłowski, [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), including (S44). Both full texts retrieved on December 12. They concern membership/nonmembership and earlier comparators; no claim that they supply a same-scope resource radius. The inherited original 13-input attainment and >=14 exclusion proof is unchanged, with 14 and 15 the additional cases relative to (S44). The current catalogue guidelines require human verification of AI-assisted references and information, and no matching established entry was identified. No catalogue submission, independent verification, native receipt, Lean/Nanoda certification or Governor release is claimed. No third-party restricted material redistributed. No protected merge or new expenditure.
