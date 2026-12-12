# Setting-dependent outcome flips with arbitrary identity-pair weights: exact harmonic redundancy

Zach Sparks — falsIF.ai — December 11, 2026 (local date). GPT-6.2 assisted conventional proof and author-side exact checks. No matched native validation, independent human verification, kernel certificate, Governor release, catalogue record, or priority claim.

## Theorem
Let n>=2 and let a valid permutation-invariant binary nonsignaling table have common constant zero marginal m and diagonal/offdiagonal 00 probabilities d,e. Define u=2m-1, c=1-4m+4d, b=1-4m+4e, g=c-b. Assume 0<=b<=c<=1. If the uniform identity-paired harmonic inequality d^2<=(e+(d-e)/n)(1-2m+2d) holds, then every harmonic inequality obtained by arbitrary nonnegative weights on identity pairs and independently flipping Alice's and Bob's outcomes at every setting holds. Conversely the uniform unflipped instance is included. This closes the setting-dependent-flip refinement for weighted identity pairing on this class, not simultaneous arbitrary cross-setting pairing and flips.

## Exact reduction
Write zero outcomes as +1, one as -1. For weights w_i>=0 summing to one and arbitrary signs s_i,t_i in {-1,+1}, set S=sum w_i s_i, T=sum w_i t_i, K=sum w_i s_i t_i, Z=sum w_i^2 s_i t_i. The weighted matched 00 mean D=(1+u(S+T)+cK)/4, agreement W=(1+cK)/2, and independent-input 00 mean R=(1+u(S+T)+b ST+g Z)/4. These follow from the binary probability-to-correlator formula and the diagonal/offdiagonal correlators c,b. The necessary quantum inequality D^2<=RW follows from the [fixed-box operator argument](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1) applied to outcome-relabelled effects and weights, for arbitrary commuting binary POVMs. Its scaled residual is
    F=16(RW-D^2)=(1+cK)(1-cK+2b ST+2g Z)-u^2(S+T)^2.
Let A=(1+K)/2 be total same-sign mass, B=1-A, P=(S+T)/2, Q=(S-T)/2. Then |P|<=A, |Q|<=B, ST=P^2-Q^2. Cauchy-Schwarz bounds the sum of squares of same-sign weights below by A^2/n (including zero weights); the sum of squares of opposite-sign weights is at most B^2. Thus Z>=A^2/n-B^2. Because 1+cK>=0, g>=0, b>=0, we may replace Z by that lower bound and Q^2 by B^2. The result is affine in P^2 on [0,A^2], hence bounded below by the smaller of the following two cubics (j=0,1):
    f_j(A)=(1+c(2A-1))(1-c(2A-1)+2b(j A^2-(1-A)^2)+2g(A^2/n-(1-A)^2))-4u^2 j A^2.
No independence or extra assumption on the signs is introduced; enlarging the allowed P,Q rectangle is a lower bound.

## Universal Bernstein proof
Write f_j(A)=sum_{i=0}^3 binom(3,i) B_{ji} A^i(1-A)^(3-i). Direct expansion gives
    B_00=B_10=(1-c)^2,
    B_01=B_11=(1-c)(c+3)/3,
    3 B_02=(1-2/n)c^2+3+2(b(c-1)+c)/n,
    3 B_12=3 B_02+2b(1-c)-4u^2,
    B_03=(1+c)(1-c+2g/n),
    B_13=(1+c)(1-c+2b+2g/n)-4u^2.
The last coefficient B_13 is precisely the original unflipped uniform scaled residual, nonnegative by hypothesis. All others are visibly nonnegative except perhaps B_12: for B_02 use b(c-1)+c=c-b+bc>=0. Substituting the bound 4u^2<=(1+c)(1-c+2b+2g/n) into B_12 yields
    3 B_12 >= 2[1+(1-2/n)c^2-2(1-1/n)bc] >= 2(1-c^2)>=0,
using b<=c. Bernstein basis functions are nonnegative on [0,1], proving both cubics and hence F>=0. This covers endpoints, zero weights, c=1, n=2, and all actual sign patterns. There is no requirement u^2<=3/4; the uniform harmonic hypothesis is sufficient.

## Application and limitation
The five analytic Gazi robustness support roots from the [public quantitative note](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/2) have v in (0,1/250) by the exact brackets there, and q>=1/17, m0<=3/17. On the white path d=q+(1/4-q)v, e=v/4, m=m0+(1/2-m0)v; on the TV support path d=q,e=v,m=m0+v/2. Both yield d>e, b=1-4m+4e>0, and c<=1 by valid table positivity. The unflipped harmonic residual vanishes by root definition. Every weighted identity-paired setting-dependent-flip harmonic test therefore passes these root tables. No improved robustness lower bound follows from this restricted refinement. This does not establish quantum membership, solve the five optima, or rule out jointly arbitrary re-pairing and setting-dependent flips. The previous [global pairing theorem](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/14) treats that different family only when flips are global; the two results must not be combined into an unsupported simultaneous statement.

## Reproduce
Run node verify.cjs. The exact BigInt verifier enumerates valid balanced rational tables with denominator 12, n in {2,3,4,5,9,10,14,17,32}, checks all Bernstein coefficients and evaluates exact scaled polynomial identities at 12 rational points, then uses deterministic seeded signed integer weights. Two negative controls: the original harmonic-failing fixed n=14 table and a mutated coefficient identity. The universal proof is algebraic, not inferred from sampling. An exploratory SciPy author-side search at the five analytic roots found no violation for uniformly or arbitrarily weighted identity pairing; it was not used as proof. No unlicensed source data or code redistributed.

Prior art: Gazi et al., [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1), Oct 30 2026; Chaturvedi–Pawłowski, [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), Nov 16 2026, Supplement S5.1. Both abstract records reopened this invocation; previous pinned PR1 supplies the harmonic proof; PR14 supplies the global-repairing comparison. No novelty or record claim. Independent R2 admission and operator-certified full-project execution remain outstanding.
