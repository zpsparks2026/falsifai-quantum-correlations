# Sharp subcritical harmonic stability for all n≥3, without symmetry or synchrony

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 assisted conventional mathematical proof. Author-side exact verification; no independent human review, matched native receipt, Lean/Nanoda certificate, Governor release, catalogue acceptance or priority claim.

## Main theorem
Let n≥3 and let p be any binary commuting-operator POVM correlation table, or any finite-dimensional, spatial, or approximately finite-dimensional quantum correlation table (including limits). Set
  c_ij=p(00|i,j), w_ij=p(00|i,j)+p(11|i,j),
  D=sum_i c_ii, M=sum_i w_ii, O=sum_{i!=j} c_ij, E=max_ij w_ij,
  W_t=(D+O)/n²+t² M/n-2tD/n, h=1/n-t.
For every 0<t<1/n,
  W_t >= min(t²/n,h²) E.
The exact optimal constant in the maximum-context TV distance estimate from the anti-constant edge F=conv(always 01, always 10) is therefore
  K_opt(n,t)=max(n/t²,1/h²).
This is the unrestricted nonsynchronous and nonsymmetric case of the subcritical stability problem. It closes the general n≥3 conjecture reduced to a switch in [PR10](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/10), not just the exact-zero face and n=3 cases in [PR12](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/12). It does not solve the separate nonsynchronous chord problem or five robustness optima; the n=2 unrestricted extension is false by PR11.

If matched agreements w_ii=w are independent of i, then for every n≥2 and every 0<t<1/n (no assumption on O, no equal-marginal or diagonal-00 condition),
  W_t >= min(t²/2,h²) E,
with exact optimal constant max(2/t²,1/h²). This improves the prior uniform-agreement lower-half/zero-face results.

## 1. A dimension-independent robust virtual-context packing inequality
Work first with binary projections P_k,Q_l on a complex Hilbert space, cross-commuting for all indices. This suffices for arbitrary binary POVMs by the two separate auxiliary-qubit dilations in [PR1](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md). All operator inequalities are valid for arbitrary positive states (or GNS vectors).

Let K be any set of ordinary matched indices; let A,B be any additional Alice/Bob projections (not necessarily distinct from the ordinary settings), satisfying cross commutation. Define
  X=sum_{k in K}P_k, Y=sum_{k in K}Q_k, R=sum_{k in K}P_k Q_k,
  O_int=XY-R=sum_{k,l in K,k!=l}P_k Q_l, H00=(I-A)(I-B).
The following operator inequality is valid:
  R <= O_int + H00 + 4(XB+AY)+4 AB.                         (1)
Equivalently in probabilities for distinct i,j, take K all indices except i,j, A=P_j, B=Q_i, and get
  D-d_i-d_j <= w_ji + O_int^{ij} + 4 O_ext^{ji}+3 c_ji,      (2)
where d_i=c_ii, O_int^{ij}=sum_{k,l outside {i,j},k!=l} c_kl, and O_ext^{ji}=sum_{k outside {i,j}}(c_ki+c_jk). The separate coefficient 3 on c_ji (not 4) is useful for the uniform theorem.

Proof of (1): X,Y are bounded commuting positive operators, R>=0 and R<=X,Y. The homogeneous harmonic upper bound from PR1 gives R<=2XY/(X+Y) with zero on the joint kernel. For completeness the proof uses multipliers Y/(X+Y),X/(X+Y), each 1/2 on the joint kernel; their sum is I. Cauchy-Schwarz on R^(1/2) of the two components, followed by R<=X,Y, gives the bound exactly. It does not require X,Y to be contractions. Consequently
  R-O_int=2R-XY <= 4XY/(X+Y)-XY <= T=f(X,Y),
where f(x,y)=max(0,4xy/(x+y)-xy), zero on either axis. For x,y>=0, f<=1 because 4xy/(x+y)<=2sqrt(xy) and 2sqrt(xy)-xy<=1. Also f<=4x and f<=4y; in particular X^(-1/2) T^(1/2) and Y^(-1/2) T^(1/2) are bounded joint spectral multipliers with value zero on their respective kernels.

We prove
  T <= H=H00+4(XB+AY)+4AB.                                 (3)
For arbitrary v, put xi=T^(1/2)v. Since A,B are commuting projections,
  xi=H00 xi+B xi+A xi-AB xi.
Because B commutes with X, B xi=(XB)^(1/2) B X^(-1/2)xi, and because A commutes with Y the analogous identity holds for A xi. The inverse notation is the bounded multiplier applied to xi as defined above, not an inverse on a kernel. Taking inner products with any psi and applying weighted Cauchy-Schwarz to these four terms gives
  |<xi,psi>|² <= L <psi,H psi>,
  L=||H00 xi||² + (1/4)||B X^(-1/2)xi||²
                 + (1/4)||A Y^(-1/2)xi||² +(1/4)||AB xi||².
Here the coefficient of AB in H is 4, because H00 and AB are the agreement projectors and the additional coefficient on AB in (2) is 3.

Expansion of H00 and AB gives
  ||H00 xi||²+(1/4)||AB xi||²
  =||xi||²-||A xi||²-||B xi||²+(5/4)||AB xi||²
  <=||xi||²-(3/8)(||A xi||²+||B xi||²),
since AB<=A,B. For B use its commutation with X to bound its corresponding contribution above by the positive part of 1/(4X)-3/8 in the quadratic form on xi; for A use Y. This comparison can be read directly on spectral sets X>=epsilon, Y>=epsilon and then passed to the limit using the bounded f/x,f/y multipliers; no unbounded inverse on an arbitrary vector is required. Thus
  L <= <v, f(X,Y)[1+(1/(4X)-3/8)_+ +(1/(4Y)-3/8)_+] v>,     (4)
where the entire scalar product is assigned zero on either axis. The scalar function on the right of (4) is <=1 everywhere, as follows.

For x,y>0 write s=x+y. When s>=4 the product vanishes. Otherwise f=xy(4-s)/s. The cutoff for the two positive parts is x or y=2/3.
* If both x,y>=2/3 the bracket is 1 and f<=1.
* If both x,y<=2/3 the product equals (4-s)(xy/(4s)+1/4). Since xy<=s²/4 this is <=(4-s)(s/16+1/4)=1-s²/16<=1.
* If x<=2/3<=y (or interchange), the product equals y(4-s)/s*(5x/8+1/4). The first factor is 4+x-s-4x/s<=(2-sqrt(x))² by AM-GM. Put u=sqrt(x)<=1. The difference
    1-(5u²/8+1/4)(2-u)² = (u/8)(8-22u+20u²-5u³)
  is nonnegative on [0,1]. Indeed the cubic has Bernstein coefficients [8,2/3,0,1] on [0,1], all nonnegative, by direct expansion in (1-u)^3,3u(1-u)^2,3u²(1-u),u³.
At x=0 or y=0 the convention is consistent with xi supported off both kernels. This proves L<=||v||². Taking the supremum over unit v gives ||T^(1/2)psi||²<=<psi,H psi>, i.e. (3). Combining with R-O_int<=T proves (1).

This proof uses an explicit scalar spectral upper bound and a weighted vector decomposition. It does NOT take the pointwise minimum of commuting operator bounds on noncommuting R. In particular a tempting shortcut R-O_int<=min(X,I)min(Y,I) is false even on O_int=0: two-qubit ordinary projections onto p±=q±=(4/5,±3/5), state proportional to (9,0,0,16) in computational basis, make both offdiag 00 amplitudes vanish, but the proposed capped-product operator has strictly smaller expectation than R. The proof above avoids that invalid step.

## 2. From virtual packing to the general switch
Nonsignaling gives for any distinct i,j the exact identity
  w_i+w_j-w_ij=w_ji+2(d_i+d_j-c_ij-c_ji),                  (5)
where w_i=w_ii. Define O_pair=c_ij+c_ji and O_ext_all as all ordered offdiag terms with exactly one endpoint in {i,j}. Summing (2) over the two orientations of (i,j), using (5), yields
  w_i+w_j >= 2D - 2 O_int^{ij} - 4 O_ext_all^{ij} - 5 O_pair^{ij}.
For counting simplicity we weaken the last coefficient from 5 to 6:
  w_i+w_j >= 2D - 2 O_int^{ij} - 4 O_ext_all^{ij} - 6 O_pair^{ij}. (6)

Here is an exact combinatorial averaging argument. For a subset S of r>=2 indices sum (6) over all unordered pairs in S and divide by r-1. Each w_k in S appears r-1 times, and the constant term becomes rD. For any ordered offdiag edge, the resulting coefficient in the error sum is:
* both endpoints outside S: 2 binom(r,2)/(r-1)=r;
* exactly one endpoint in S: [4(r-1)+2 binom(r-1,2)]/(r-1)=r+2;
* both endpoints in S: [6+8(r-2)+2 binom(r-2,2)]/(r-1)=r+4.
These formulas also hold for r=2 with empty pair classes counted as zero.

For a matched target w_i take S all indices except i, r=n-1. The error coefficient is at most n+3. Hence
  M-(n-1)D+(n+3)O >= w_i.                                 (7)
For an unmatched target w_ij, (2) and (5) give
  w_i+w_j-w_ij >= D+d_i+d_j
                -[O_int^{ij}+4 O_ext^{ji}+2 c_ij+5 c_ji]. (8)
When n>=4 take S all indices except i,j, r=n-2, in the pair averaging. Its error coefficient is n-2 for the two target-pair edges, n for edges with one target endpoint, n+2 for edges with neither. Add (8). The respective total coefficients are at most n+3,n+4,n+3. Dropping nonnegative d_i+d_j proves
  M-(n-1)D+(n+4)O >= w_ij.
For n=3 the remaining sole index k instead has w_k>=d_k, which when added to (8) gives M-2D+5O>=w_ij (O_int empty); (7) is also valid. Thus in all n>=3
  M-(n-1)D+(n+4)O >= E.                                  (9)
In particular (n+4)<(sqrt(n)+1)² for all n>=3, because 2sqrt(n)>3.

## 3. Exact optimal stability throughout the strict-subcritical interval
The PR1 harmonic inequality includes W_(1/n)>=0, equivalently D<=M/n+O. Always E<=M+2O by (5) and positivity, and M<=nE. Set T=nt, Z=n²W_t=T² M/n+(1-2T)D+O. Put T_s=sqrt(n)/(1+sqrt(n)), c_s=T_s²/n=(1-T_s)², so 2T_s-1=(n-1)c_s.

If T<=1/2, use D>=0 and M>=E-2O:
  Z>=T² E/n+(1-2T²/n)O>=T² E/n.
For 1/2<=T<=T_s, use (9) to bound D from above:
  Z>=F_n(T) M + (2T-1)E/(n-1)
       +[1-(n+4)(2T-1)/(n-1)] O,
where F_n(T)=T²/n-(2T-1)/(n-1)>=0 (its sign follows from n(1-T)²-T²). Substitute M>=E-2O. The resulting O coefficient is
  1-(n+2)(2T-1)/(n-1)-2T²/n,
decreasing in T, and at T_s equals 1-(n+4)c_s>0 by (9)'s coefficient comparison. Hence Z>=T² E/n all the way to switch. For T_s<=T<=1 the function Z-(1-T)² E is a polynomial in T with quadratic coefficient M/n-E<=0, hence concave. It is nonnegative at T_s and at T=1 (harmonic critical bound), hence on the full upper interval. This proves the main inequality.

By PR9, dist_TV(p,F)=E. The two sharp witnesses are finite local: Alice always 1 and Bob 1 only at a single setting gives D=O=0,M=E=1,W_t=t²/n; synchronous one-hot (both 0 only at a single setting) gives D=1,O=0,M=n,E=1,W_t=h². Thus the constant max(n/t²,1/h²) is attained by one of these at every t. No improvement is possible even restricting to local correlations.

## 4. Exact uniform matched-agreement constant
Now assume n>=2 and w_i=w for every i. Equation (8) implies for every distinct i,j
  D<=2w-w_ij+5O,
since the extra coefficients in (8) are at most 5 and d_i+d_j>=0. It also holds for n=2 (empty ordinary index set, or directly by (5)). Always E<=2w+2O, w<=E. If E=w, D<=w+O gives the stronger universal W_t>=min(t²,h²)E. Otherwise the maximizing context is unmatched. Use D<=2w-E+5O in Z=T²w+(1-2T)D+O. For T<=1/2, Z>=T² E/2+(1-T²)O. For 1/2<=T<=T_2=2-sqrt(2), f_2(T)=T²-4T+2>=0 and
  Z>=f_2(T)w+(2T-1)E+[1-5(2T-1)]O.
Substitute w>=E/2-O, obtaining Z>=T² E/2+[4-6T-T²]O. The bracket decreases in T and at T_2 equals 1-5(3-2sqrt(2))=10sqrt(2)-14>0, by 200>196. Thus the bound holds through the uniform switch T_2, where T_2²/2=(1-T_2)². For T_2<=T<=1, concavity of Z-(1-T)²E and the critical bound again give the result. Sharp witnesses are the equal mixture of the two complementary-partition strategies with D=O=0,w=1/2,E=1, and the uniform one-hot mixture with D=1,O=0,w=E=1 (PR12). Both are local. Hence max(2/t²,1/h²) is exact for every n>=2 and every subcritical t under uniform matched agreement, no symmetry assumption on the full table.

## 5. Scope, closure and reproducibility
Every inequality above is a finite continuous table functional or maximum of finitely many such functionals. The proof is in the commuting operator model, so it includes arbitrary dimensions, tensor/spatial and finite-dimensional models; by continuity it also includes their closures without requiring approximants to have exact uniform agreement. For POVMs use the joint binary dilation from PR1. All sharp witnesses are local. This is a statement about correlation-table TV distance, not device-level self-testing. Outcome flip gives the corresponding strict-supercritical parameter range near t=1 with the outcome-flipped one-hot witnesses. The previous two-input unrestricted Hardy counterexample remains intact.

Reproduce exact checks with node verify.cjs. Finite arithmetic checks supplement, not replace, the universal spectral/operator proof. Attribution: harmonic operator inequality and model/closure transfer PR1, distance equality PR9, critical and switch reduction PR10, balanced and Hardy scope PR11, three-input/zero-face PR12. Original Gazi et al. arXiv:2610.41448v1 (Oct 30, 2026), Chaturvedi–Pawlowski arXiv:2611.21371v1 (Nov 16, 2026), and parallel-sum references in PR1 remain credited. Primary abstract pages refreshed Dec 11. No matching Feng contribution established from catalogue query; no absolute novelty or priority claimed. No third-party source/data republished. No new catalogue record count. R2 independent admission and matched full dual-kernel native execution remain outstanding.