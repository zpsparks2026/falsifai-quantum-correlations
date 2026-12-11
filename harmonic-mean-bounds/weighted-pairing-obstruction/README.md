# Exact weighted-input harmonic obstruction on permutation-invariant binary tables

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 assisted author-side conventional derivation and exact arithmetic. No independent verification, matched native execution, kernel certificate, catalogue record, novelty or Governor release claimed.

## Theorem
Let n>=2. Let p be any valid binary nonsignaling table with constant separate zero marginals a,b, and c_ij=p(00|i,j)=d for i=j and e otherwise. (No equality a=b, synchrony, or quantum realizability is assumed.) Put w=1-a-b+2d and g=d-e. If g>=0, all harmonic inequalities obtained by arbitrary nonnegative weights on arbitrary paired Alice/Bob input labels, including repetitions and independent relabeling of the settings, and any global output flip on either party, are equivalent on this table to the single uniform identity-pair inequality
    d^2 <= (e+g/n) w.                                    (H)
If d<e, flip one party globally first and use the corresponding diagonal-dominant orientation. If d=e, all these inequalities hold automatically by table positivity. No claim for setting-dependent output flips, joint filtering, higher-degree witnesses, or non-permutation-invariant tables.

In particular weighted harmonic re-pairing cannot improve any of the five existing Gazi analytic robustness roots, in either their white-noise or maximum-context TV support-path argument: the support tables at the roots pass the entire family. This is a limitation of this proof technique, not a claim those support tables are quantum. It does not resolve the nonsynchronous chord or five exact optima.

## 1. Sharp coupling envelopes
For a probability array lambda_ij on paired settings, let alpha_i=sum_j lambda_ij, beta_j=sum_i lambda_ij, k=sum_i lambda_ii in [0,1], and z=sum_i alpha_i beta_i. Set delta=1-k. The exact envelopes are
    L_n(k) = k^2/(n-2)                  for n>=3, k<=1-2/n;
             1/n - (1-k)^2/2           otherwise,
    U_n(k) = (1+k^2)/2.
For n=2 only the second branch of L is used. Both endpoints are attained.

Proof: put h_i=lambda_ii, A_i=alpha_i-h_i, B_i=beta_i-h_i. Then
 z=sum h_i^2+sum_{i!=j} lambda_ij(h_i+h_j)+sum A_i B_i
   >=sum h_i^2+delta(h_(1)+h_(2)),
where h_(1),h_(2) are the two smallest entries. For fixed k, average the first two entries and average the remaining n-2 separately; convexity of sum of squares preserves or decreases the bound. Write their respective values u,v=(k-2u)/(n-2), 0<=u<=k/n. The lower expression becomes 2u^2+(k-2u)^2/(n-2)+2delta u. Its derivative is strictly increasing and its constrained minimizer is u=max(0,1/n-delta/2), yielding L_n. The corresponding v is k/(n-2) in the lower branch and 1/n in the upper branch. For n=2, directly minimize h_1^2+h_2^2+delta k at h_1=h_2=k/2. In every case place the whole offdiagonal mass delta on (1,2), which attains the expression because the two offdiagonal marginal vectors have disjoint supports.

For the upper bound alpha_i+beta_i<=1+lambda_ii<=1+k by the union bound, and their total is 2. By (alpha_i-beta_i)^2>=0, z<=sum (alpha_i+beta_i)^2/4. Among nonnegative numbers summing to 2 and bounded by 1+k, the maximum square sum is (1+k)^2+(1-k)^2: successively move mass from a smaller positive entry into a larger one up to the cap, which never decreases the sum of squares. This proves U_n. Equality is realized by lambda_11=k, lambda_12=lambda_21=delta/2, all other entries zero.

## 2. Exact redundancy, 00 orientation
The weighted harmonic inequality follows from [PR1](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md) by replacing uniform averages by weighted paired averages (also used in [PR12](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/12)). It applies to all commuting binary POVMs and smaller models/closures. In the present table the weighted means are
    d_lambda=e+g k, r_lambda=e+g z, w_lambda=w-2g(1-k).
For a valid table w_lambda>=0, so the worst z is L_n(k). Necessity of (H) is the uniform diagonal weighting. If g=0 the claim follows from d_lambda=r_lambda and w_lambda>=d_lambda. For g>0 scale by g, set x=e/g>=0 and W=w/g. (H) requires W>=(x+1)^2/(x+1/n)=W0. Positivity of the offdiagonal 11 cell also requires W>=x+2. We prove
    F=(x+L_n(k))(W-2+2k)-(x+k)^2 >=0.
This expression is nondecreasing in W. For 0<=x<=n-2 we may use W=W0 (W0>=x+2 and W0<=n by elementary multiplication). On the lower k branch multiply F by (n-2)(nx+1)>0 to get
 P=[n k^2-(n-2)] x^2
   +[2n k^3-n(n-2)k^2+(n-2)^2]x+2k^3.
The coefficient of x^2 is nonpositive since k<=(n-2)/n. Hence P is concave in x on [0,n-2]; its endpoint values are 2k^3 and 2k^3(n-1)^2, both nonnegative. On the upper k branch write delta=1-k<=2/n. Direct expansion using equality at k=1 yields
 F=delta[2(1-1/n)-delta(1+W0/2)+delta^2].
Since W0<=n, the bracket is bounded below by 2(1-1/n)-delta(1+n/2)+delta^2. This polynomial is nonincreasing on [0,2/n] for n>=2 (derivative at the right endpoint is <=0). Its endpoint value is (1-2/n)^2>=0. This also covers n=2 where x=0 is the only point in [0,n-2].
For x>=n-2, evaluate instead at the physical floor W=x+2. Then F=L_n(k)(x+2k)-k^2, nondecreasing in x because L_n>=0. At x=n-2 this is the preceding W0 case, so it is nonnegative.

## 3. Global output orientations
Write D=d_lambda, R=r_lambda, Wl=w_lambda and u=1-a-b. Flipping both outputs replaces D by Wl-D and R by u+R, while Wl=u+2D stays the same. The residual is unchanged, since (u+R)Wl-(Wl-D)^2=R Wl-D^2. For flipping Bob alone put A=a-D, B=b-D, so A,B>=g delta>=0. The residual is
    (a-R)(A+B)-A^2 = AB-(R-D)(A+B).
Now R-D=g(z-k)<=g(U_n(k)-k)=g delta^2/2. Because A,B>=g delta, 2AB>=g delta(A+B) by summing A(B-g delta)>=0 and B(A-g delta)>=0. Thus the residual is >=g delta(1-delta)(A+B)/2>=0. Alice-only flip follows by the simultaneous-flip identity. If original d<e, one global flip changes the sign of g, so the same proof applies. All statements are continuous finite table inequalities.

## 4. Robustness transfer and limits
The five exact smaller roots are defined in [the public robustness note](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/b9af92f5f607b632ec0c2201b797b1e2fbb2d876/harmonic-mean-bounds/quantitative-robustness/README.md), with strongest public increments in [PR5](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/5) and [PR7](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/7). The white path is a valid table with d=q+(1/4-q)v, e=v/4; the TV support path has d=q, e=v and common marginal m0+v/2. At the smaller roots v<1/250 and q>=1/17, so d>e. All four TV support probabilities are nonnegative there by the explicit base constants (m0>=q and 1-2m0>0; the root bracket is below the available positivity margins). The root satisfies (H) with equality, hence no weighted test above excludes this particular support table. It is therefore impossible to get an improved lower endpoint solely by optimizing this fixed-family weighted-harmonic relaxation.

PR13's subcritical stability is also not an improvement of these five analytic roots: on their support tables E=w and t*=d/w>1/n, with W_t=w(t-t*)^2 at the root. For any t<1/n this exceeds w(1/n-t)^2, which is already at least the PR13 lower bound. The direct symmetric substitution in its robust virtual packing gives n d<=w+(n^2+3n-5)e, weaker than the critical harmonic n d<=w+n(n-1)e. Do not infer a new robustness optimum from the stability closure.

Reproduce with node verify.cjs. Exact finite integer enumeration tests the coupling envelopes and constructs attaining arrays; rational checks test low/high identities, floor, and global flips. These checks supplement the universal algebra. First execution failed before verification due to mixing a Number n with BigInt k0; replaced n*k0 by N*k0, with no mathematical change. A negative control omitting physical offdiagonal-11 positivity is not a valid probability-table counterexample. No third-party source code or data redistributed. Prior art: Gazi et al. arXiv:2610.41448v1, October 30 2026; Chaturvedi–Pawlowski arXiv:2611.21371v1, November 16 2026, Supplement S5.1; both HTML versions reviewed December 11. Weighted harmonic argument inherited from PR1/PR12; exact coupling optimization and reduction supplied here. Targeted literature search did not establish priority; no novelty claim. No new numerical record or full native receipt; R2 remains independently unadmitted.
