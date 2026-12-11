# Exact local geometry of permutation-invariant bipartite binary tables

Zach Sparks — falsIF.ai — December 11, 2026. AI-assisted derivation and author-side computation using GPT-6.2. Classical-local comparator to the fixed/optimized Gazi families, not a quantum threshold solution, catalogue record, independently verified result or native/kernel certification.

## 1. Complete four-coordinate local polytope

Let n>=2. Consider binary-output nonsignalling tables invariant under simultaneous permutation of the two input labels. Write a,b for the two marginal probabilities of output 0, d for matched 00, e for unmatched 00, r=(d+(n-1)e)/n, w=1-a-b+2d. Matched positivity means d,a-d,b-d,1-a-b+d>=0. It implies 0<=d<=w<=1 and 0<=a-d<=1-w. Define f_n(t) to be the piecewise-linear interpolation of t^2 on the grid {0,1/n,...,1}; equivalently f_n(t)=max over k=0,...,n-1 of ((2k+1)t/n-k(k+1)/n^2). Products with zero weights below are defined as zero, with no division by zero.

**Theorem.** Such a table is local if and only if its matched probabilities are nonnegative and
$$
w f_n(d/w)\le r\le a-(1-w) f_n((a-d)/(1-w)).
$$
The off-diagonal probabilities in any table satisfying these inequalities are automatically valid. The full local polytope in coordinates (a,b,d,r) has exactly 2n+2 vertices and 2n+4 facets. This is a symmetry-restricted bipartite polytope, not the unrestricted Bell polytope and not the different multipartite permutation symmetry.

Proof of necessity: every deterministic local strategy is specified by two sets of input labels A,B on which each party outputs 0. Write u=|A|, v=|B|, c=|A intersect B|. Its symmetrized coordinates are a=u/n,b=v/n,d=c/n,r=uv/n^2, w=1-(u+v-2c)/n. For k=0,...,n-1 we prove
$$
uv\ge (2k+1)c-k(k+1)w.
$$
By party interchange assume u<=v. The coefficient of c on the right is 2k+1-2k(k+1)/n>=1, so the worst case is c=u. The difference of left and right is affine in v on [u,n]. At v=u it is (u-k)(u-k-1), nonnegative for integer u,k. At v=n it is u(n-k)(n-k-1)/n, also nonnegative. This proves all the lower linear inequalities, and hence their maximum. Flipping Bob's output transforms (a,b,d,r) to (a,1-b,a-d,a-r) and w to 1-w; it gives the upper inequalities. Convexity gives the same bounds for every local model, regardless of whether the model was originally symmetric.

Proof of sufficiency: for w>0 put t=d/w, k=min(n-1,floor(nt)), lambda=nt-k. With total weight w, choose a common subset of size k with relative probability 1-lambda or size k+1 with relative probability lambda, uniformly over subsets, and both parties output 0 precisely on that subset. This synchronous component has conditional marginal and matched coincidence t and independent coincidence f_n(t). Add the two constant unilateral strategies (Alice always 0/Bob always 1, and its reverse), of weights a-d and b-d. These weights are nonnegative and sum with w to one. This constructs the lower endpoint. If w=0, matched positivity gives d=0,a+b=1 and only the unilateral component is needed. Apply the same construction after flipping Bob to construct the upper endpoint. The constant-output pair mixture with probabilities d,a-d,b-d,1-a-b+d has r=d, showing the interval is nonempty. Convex mixtures of the endpoints realize every intermediate r, with the prescribed a,b,d; all other entries follow from nonsignalling and symmetry. This includes w=1 and all boundary cases.

## 2. Exact vertex and facet classification

Put S_k=(k/n,k/n,k/n,(k/n)^2), k=0,...,n. Let F denote the Bob flip. The vertex candidates are exactly S_k and F(S_k); the construction above proves their convex hull is the entire polytope, because the unilateral vertices are F(S_0), F(S_n). Every interior S_k is the unique intersection of a=d,b=d and the two adjacent lower chord hyperplanes; these four independent equations determine d=k/n and r=(k/n)^2. S_0,S_n are deterministic constant-output vertices (extreme even in the larger probability polytope); F preserves extremality. The two lists are disjoint for n>=2. The polytope is four-dimensional: four constant vertices span a three-dimensional affine space r=d, and S_1 is outside it.

For each lower chord k the four points S_k,S_(k+1),F(S_0),F(S_n) lie on its hyperplane and are affinely independent. Indeed the difference of the two unilateral vertices is antisymmetric in a,b; in the three symmetric coordinates ((a+b)/2,d,r), the two S points lie on m=d and the unilateral projection is (1/2,0,0), not on their line. Thus every lower chord is a facet; F gives every upper chord. For the matched positivity face d=0, the four points S_0,F(S_0),F(S_n),F(S_1) are affinely independent because the first three span r=d=0 and the last has r=(n-1)/n^2>0. Outcome flips give the other three matched facets. These hyperplanes are distinct: matched constraints contain no r, and the lower and upper constraints have opposite r orientations and distinct d/w coefficients within their families. The complete H-representation in Section 1 therefore has exactly 2n+4 facets. No enumeration or floating-point assumption is used in the proof. Intersecting with party interchange a=b may collapse some facets; the count is for simultaneous input permutations only.

## 3. Exact local robustness of both Gazi families

Use q and m_0 from the [pinned quantum robustness note](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md): base d=q,a=b=m_0,e=0,w_0=1-2m_0+2q. Fixed q=1/17,m_0=3/17; optimized q=n^2/(17n^2-80n+64), m_0=(3n^2-18n+16)/(17n^2-80n+64), n>=8. Define
$$
L_k=2knq-k(k+1)w_0,\qquad
G_k=\frac{n^2-(2k+1)n+2k(k+1)}4,\qquad
D_k=n(n-1)-k(k+1).
$$
For all n>=2 in the fixed family, and n>=8 in the optimized family, the exact local white-noise threshold and maximum-context total variation distance to the local polytope are respectively
$$
v_{\rm loc}=\max_{k:L_k>0}\frac{L_k}{L_k+G_k},\qquad
\epsilon_{\rm loc}=\max_{k:L_k>0}\frac{L_k}{D_k}.
$$
An empty maximum means zero; n=1 is trivially local. The fixed family is local without noise through 13; the optimized family through 8. All denominators in a positive maximum are strictly positive.

White-noise proof: the lower-chord violation score (2k+1)n d-k(k+1)w-n^2r is L_k at the base, -G_k at uniform noise, and affine between them. G_k>0 for n>=2 because its numerator equals (n-k)(n-k-1)+k(k+1). Every upper chord is satisfied along the path: e<=d so r<=d, and the constant-output mixture shows d<=upper endpoint. The table is local exactly when all lower chords are satisfied. The theorem follows, including all larger white-noise fractions.

TV proof: average any local candidate over input permutations and party interchange, which preserves locality and does not increase the max-context TV distance to the base. Write x=d-q,y=m-m_0,z=e, with m=a=b. The changes of the four probabilities at a matched or unmatched context are (X,y-X,y-X,X-2y), with X=x or z. If the distance is at most epsilon, event bounds give x>=y-epsilon/2, y>=z-epsilon/2, z<=epsilon. The reduction in violation score is
$$
Cz-Ax-By,\quad A=2k(n-k-1),\ B=2k(k+1),\ C=n(n-1).
$$
For L_k>0, k>=1 and k+1<2nq/w_0<=n/4. The last inequality follows directly from the family parameters: fixed q/w_0=1/13; optimized q/w_0=n^2/(13n^2-44n+32)<=1/8 for n>=8 because 5n^2-44n+32>=0. In particular A,B,C-A-B are positive. Hence
$$
Cz-Ax-By\le (C-A-B)z+(A+(A+B))\epsilon/2\le D_k\epsilon.
$$
Equality forces x=0,y=epsilon/2,z=epsilon. Thus the maximum lower bound L_k/D_k is necessary. At that epsilon the support table (d,m,e)=(q,m_0+epsilon/2,epsilon) attains every score reduction D_k epsilon and has exactly that TV distance. It is valid: m_0>=q, m_0<=1/2, and epsilon<q when the maximum is positive. To see the last, 2kn<n^2/2 and D_k>=15n^2/16-5n/4>=n^2/2 for n>=3, while L_k<2knq. A positive maximum can occur only for n>8 here. If no positive violation exists the base is already local. At the support table every initially nonpositive score stays nonpositive since D_k>=0, and all positive scores are eliminated by construction. The upper envelope is satisfied as r<=d. This proves exact optimality over all local tables and uniqueness of the symmetrized nearest table when epsilon>0. It does not assert uniqueness before symmetrization.

| Family | n | exact white-noise threshold | exact max-context TV distance |
|---|---:|---:|---:|
| Fixed | 14 | 4/1347 | 1/1530 |
| Optimized | 9 | 160/21069 | 8/5047 |
| Optimized | 10 | 108/9025 | 27/10604 |

The active chord is k=1 in all six entries. For these points the explicit symmetric mixture uses S_1,S_2 and an equal mixture of the two unilateral vertices. The five corresponding exact **local** endpoints are larger than the known finite-dimensional quantum upper constructions, so they are comparators, not improvements to the five outstanding quantum optima. For reference the earlier Appendix A quantum chord upper fractions are fixed14 (white 48/31889, TV 12/34255), optimized9 (white 160/41257, TV 40/45423), optimized10 (TV 218/153999); the quantum white threshold at n=10 was already solved by the earlier harmonic root. The present local result supplies no new universal quantum lower bound.

## 4. Reproducibility, provenance and scope

Run node verify_local_comparator.cjs. The corrected exact replay checked 58,900 deterministic count triples (n=2..32), 3,015,928 lower and upper integer inequalities, 2,574 matched weight cases, 7,722 endpoint/interpolation checks, 1,178 exact facet checks, 930 lower/upper perturbation controls and 192 family parameter cases through n=100. A first negative-control loop repeated a double flip instead of explicitly checking the upper endpoint perturbation; it was corrected and rerun with the same successful counts. Exploratory SciPy hull/LP had identified the k=1 facet and six endpoints; it is not proof evidence. The universal derivations above are the proof, not extrapolation from the checks.

Attribution: R. Gazi et al., [arXiv:2610.41448](https://arxiv.org/abs/2610.41448), for the original box families; Z. Sparks, original R10 manuscript (December 2, 2026, Sections 5–6, Appendix A) for the quantum comparisons and TV convention. General local-polytope/deterministic representation is standard; see e.g. J. Tura et al., [arXiv:1505.06740](https://arxiv.org/abs/1505.06740), for symmetry reduction in the different multipartite setting, and Dykema–Paulsen–Prakash, [arXiv:1709.05032](https://arxiv.org/abs/1709.05032), for synchronous graph correlation methods. Limited current searches did not identify this exact complete asymmetric-marginal simultaneous-input-permutation local H/V representation or the six classical robustness fractions in the prior author manuscript or a Feng catalogue contribution. This is not a comprehensive priority audit, nor a claim of novelty or a world record. No third-party code or data is redistributed.

This is a separate scoped mathematical note. Actual native falsIF.ai integration for this theorem and the full R2 theorem remains outstanding; the local exact replay is author-side GPT, not a native receipt, independent human review, Governor release, or formal kernel certification. No catalogue submission is asserted. The user's publication-first policy permits this complete conventional author-supplied proof note, not an inflated NSF record count.