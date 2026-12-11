# Sharp full-subcritical quantum stability at three inputs and on the exact-zero face at every n>=3

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 assisted conventional proof. Independently reviewable scoped mathematical result; author-side arithmetic, no matched native receipt, independent verification, Lean/Nanoda certificate, Governor release, catalogue record, or priority claim.

## Definitions and statements
For a binary commuting-operator POVM table with n settings per party, put c_ij=p(00|i,j), w_ij=p(00|i,j)+p(11|i,j), d_i=c_ii, w_i=w_ii, D=sum_i d_i, M=sum_i w_i, O=sum_{i!=j} c_ij, E=max_ij w_ij, h=1/n-t, and W_t=(D+O)/n²+t² M/n-2tD/n. Let F be the anti-constant local edge (convex hull of the constant 01 and 10 tables). For arbitrary nonsignaling tables, max-context TV distance to F equals E (pinned public PR9). We consider 0<t<1/n.

A. For n=3, with arbitrary binary quantum correlations, no synchrony, symmetry, uniformity or zero-face restriction, the exact optimum of E/W_t for W_t>0 is max(3/t²,1/h²).
B. For every n>=3, under the exact-zero offdiagonal 00 premise O=0, the exact optimum over quantum correlations is max(n/t²,1/h²). Premise applies to the limiting table, not to approximants.
C. Under the weaker-than-balanced condition w_i=w for all i, the exact optimum over local correlations for every n>=2, and over quantum correlations on O=0 for every n>=2, is max(2/t²,1/h²). The same exact optimum holds without O=0 for quantum correlations with n=2 and uniform matched agreement. The general unrestricted quantum case for n>=4 and uniform quantum case for n>=3 with positive O in the remaining interval are not asserted.
D. A sharp four-context auxiliary inequality: for cross-commuting binary projections R,A (Alice), Q,B (Bob), in any positive normalized state,
  <RQ> <= <(I-A)(I-B)+AB> + C(<RB>+<AQ>+<AB>),
with universal best C=1+sqrt(3). The rational coefficient 3 is sufficient for A. The projection formulation entails the same probability inequality for binary POVMs by the two-ancilla dilation of PR1.

All quantum statements include finite-dimensional tensor, spatial, commuting, and closures thereof, since the proofs use positive operators and finite continuous probability inequalities. For B and C with O=0, passage to closure is separately justified by the weighted inequality below.

## 1. Four-context inequality and its sharp coefficient
Let A,B,R,Q be as in D, psi any vector, xi=RQ psi. Cross-commutation makes RQ, RB, AQ, AB and H00=(I-A)(I-B) orthogonal projections (each separately). Since R xi=Q xi=xi, the identity
 xi=H00 xi+RB xi+AQ xi-AB xi
follows by expanding H00 and using RB xi=B xi, AQ xi=A xi. For C>0, weighted Cauchy-Schwarz applied to <xi,psi> gives
 ||xi||^4 <= [||H00 xi||²+(||B xi||²+||A xi||²)/C+||AB xi||²/(C+1)]
              * [||H00 psi||²+C(||RB psi||²+||AQ psi||²)+(C+1)||AB psi||²].
The first bracket is the expectation on xi of a function of the commuting projections A,B. Its four values in the sectors (A,B)=(0,0),(0,1),(1,0),(1,1) are 1,1/C,1/C,2/C+1/(C+1). Each is <=1 for C>=1+sqrt(3), because C²-2C-2>=0. Cancel ||xi||² (the zero case is trivial) to get D for every vector. No dimension or tensor assumption is used.

Sharpness: on two qubits choose A=B=|1><1| on their respective factors, R=|r><r| and Q=|q><q| with r=(a,b), q=(c,d), all four coordinates positive and normalized. Let v=r tensor q and H=H00+C(RB+AQ)+(C+1)AB. The four vectors |00>, r tensor |1>, |1> tensor q, |11> are a basis; H is positive definite. In this basis v has coefficients ac,d,b,-bd. Thus <v,H^{-1}v>=a²c²+(b²+d²)/C+b²d²/(C+1). For C>0 below 1+sqrt(3), this tends to 2/C+1/(C+1)>1 as b²,d² tend to 1 from below. For sufficiently large rational slopes the vector psi=H^{-1}v has <psi,(H-vv*)psi>=z-z²<0 where z=<v,H^{-1}v>. For C<=0 the violation at C=2 also suffices by monotonicity in C. An exact C=2 control uses r=q=(1,2)/sqrt(5) and unnormalized psi=(3,23,23,-4); the normalized witness residual H-RQ is -316/27075. Thus the coefficient is sharp; this auxiliary sharpness is not a claim of the best coefficient of O in the three-input switch.

## 2. Three-input universal switch
The table identity (nonsignaling)
 w_i+w_j-w_ij=w_ji+2(d_i+d_j-c_ij-c_ji)
holds for distinct i,j. With n=3 and all i,j,k distinct, D gives
 d_k<=w_ji+3(c_ki+c_jk+c_ji).
For a matched target w_i, apply this to the two orientations of (j,k) with omitted index i and sum. Each of the six offdiagonal probabilities occurs exactly once in the two error sums, giving 2d_i<=w_jk+w_kj+3O. The table identity yields w_j+w_k>=2D-3O-2(c_jk+c_kj)>=2D-5O. Thus M-2D+5O>=w_i.
For an unmatched target w_ij, substitute d_k<=w_ji+3O into the table identity to get w_i+w_j-w_ij>=d_k+2(d_i+d_j)-5O. Add w_k>=d_k. Hence again M-2D+5O>=w_ij. Taking the maximum:
 M-2D+5O>=E.                                                  (1)
This is stronger than the previously sufficient switch coefficient (1+sqrt(3))² because 5<4+2sqrt(3). It follows solely from the four-context inequality and elementary probability identities.

To pass to all t write T=nt and Z=n² W_t=T² M/n+(1-2T)D+O. Always E<=M+2O by the same nonsignaling identity and nonnegativity (matched targets trivial), M<=nE, and D<=M/n+O by the universal harmonic witness W_(1/n)>=0 of PR1. Let T_s=sqrt(n)/(1+sqrt(n)), c_s=T_s²/n=(1-T_s)², 2T_s-1=(n-1)c_s. For n=3 and T<=1/2, Z>=T²(E-2O)/n+O>=T² E/n. For 1/2<=T<=T_s, (1) gives
 Z>=F(T)M+(2T-1)E/2+[1-5(2T-1)/2]O,
 F(T)=T²/3-(2T-1)/2>=0.
Substitute M>=E-2O. The resulting O coefficient is 1-3(2T-1)/2-2T²/3, decreasing on this interval, and at T_s it equals 1-5c_s>0. Hence Z>=T² E/3 on the lower side including switch. For T_s<=T<=1, Z-(1-T)²E is a polynomial in T of quadratic coefficient M/n-E<=0, hence concave. It is nonnegative at T_s by the preceding proof and at T=1 by PR1. It is therefore nonnegative throughout. This proves W_t>=min(t²/3,h²)E.

Sharpness (also used in B): local strategy Alice always outputs 1 and Bob outputs 1 only at a single setting; then D=O=0, M=E=1 and W_t=t²/n. The synchronous deterministic one-hot strategy (both output 0 exactly at the same single setting) has D=1,O=0,M=n,E=1,W_t=h². Both belong to every quantum model. Hence A follows.

## 3. Exact-zero-face packing with a virtual context
We use the weighted form of the already proved harmonic inequality: for a list of matched pairs of (possibly separately relabelled) local settings, and nonnegative weights lambda summing to 1, put r_lambda=sum lambda_k lambda_l c_kl, d_lambda=sum lambda_k c_kk, w_lambda=sum lambda_k w_kk. Then d_lambda²<=r_lambda w_lambda. Indeed in PR1 replace the uniform means A,B,C by the weighted means. They still commute across parties and C<=A,B and I-A-B+C<=I-A,I-B. The spectral proof applies unchanged. Repeated setting labels are allowed; no assumption of distinctness is needed. This inequality is continuous in the finite table, so valid on all closures.

Assume O=0 and fix distinct i,j. Keep the m=n-2 ordinary matched pairs (k,k) outside {i,j}, and add the virtual matched pair (j,i). Every off-diagonal 00 in this reduced list vanishes, and virtual matched 00 also vanishes. For m>0 take weight epsilon>0 on each ordinary pair and 1-m epsilon on the virtual one. Writing D_other=sum_{k outside} d_k, the weighted inequality gives
 epsilon² D_other² <= epsilon² D_other [epsilon sum_{k outside} w_k +(1-m epsilon) w_ji].
If D_other=0 the claimed conclusion holds trivially. Otherwise divide and take epsilon down to zero to obtain
 D-d_i-d_j<=w_ji.                                             (2)
For m=0 this is trivial. No inference that the match projectors commute or their state vectors are orthogonal is used. The limit is a limit in weights on a fixed table, including a closure table.

Apply (2) to both orientations and use the nonsignaling identity with c_ij=c_ji=0. This gives w_i+w_j>=2D for EVERY distinct pair. For n>=3 and a matched target w_i, averaging this pair bound over all pairs among the n-1 other indices gives sum_{k!=i}w_k>=(n-1)D. Hence M-(n-1)D>=w_i.
For unmatched i,j, (2) and the identity give w_i+w_j-w_ij>=D+d_i+d_j. For n>=4 the remaining n-2 indices admit pair averaging, so their w sum is >=(n-2)D, and M-(n-1)D>=w_ij. For n=3 the only remaining index k instead obeys w_k>=d_k, which suffices since D+d_i+d_j+d_k=2D. Thus
 M-(n-1)D>=E                                                 (3)
on O=0 for every n>=3.
With O=0, E<=M<=nE. For T<=1/2 the lower bound follows as before. For T>=1/2 substitute D<=(M-E)/(n-1) into Z, to get Z>=F_n(T)M+(2T-1)E/(n-1), where F_n=T²/n-(2T-1)/(n-1) is nonnegative up to T_s and nonpositive after T_s (because n(1-T)²-T² has this sign). Use M>=E on the first interval, M<=nE on the second, obtaining exactly min(T²/n,(1-T)²)E. Sharp witnesses from section 2 have O=0. This proves B.

## 4. Uniform matched-agreement constants
For a local deterministic table identify Alice/Bob zero-setting sets A0,B0. Then D=|A0 intersection B0|, O=|A0||B0|-D and w_ij is the equality indicator of the two output bits. For distinct i,j,
 D+w_ij-w_i-w_j<=O.                                           (4)
Proof: if O>=D+1 this is immediate. For D>=3, O>=D(D-1)>=D+1. For D=2 and O<D+1 necessarily both sets equal the two-point intersection; all matched agreements are 1, so (4) holds. For D=1,O=0 both sets equal the singleton, similarly. For D=1,O=1, a violation needs w_ij=1,w_i=w_j=0, i.e. opposite anti-output orientations at i,j, so both sets have at least two elements (the intersection element is distinct), implying O>=3, contradiction. For D=0, a positive left side likewise requires w_ij=1 and w_i=w_j=0, which forces c_ij+c_ji>=1, so O>=1. This exhausts cases. By linearity (4) holds for all local mixtures.

On the quantum zero face, (2) and the table identity yield the stronger D+w_ij-w_i-w_j<=-(d_i+d_j)<=0 for all distinct i,j. For n=2 and arbitrary quantum/non-signaling table the table identity directly gives D+w_ij-w_i-w_j=-D-w_ji+2(c_ij+c_ji)<=2O (since i,j exhaust the settings). Thus in all cases of C we have D<=2w-w_ij+b O for i!=j, where w_i=w, b=1 local, b=0 quantum O=0, b=2 arbitrary n=2. Also E<=2w+2O, w<=E. If E is matched or w=E, the universal bound W_t>=min(t²,h²)w follows from D<=w+O and D>=0. If E is unmatched and E>w, use D<=2w-E+2O in all cases (O>=0). Then for T<=1/2, Z>=T² w+O>=T²E/2+(1-T²)O. For 1/2<=T<=T_2=2-sqrt(2), Z>=f(T)w+(2T-1)E+(3-4T)O, with f(T)=T²-4T+2>=0. Using w>=E/2-O, obtain Z>=T²E/2+(1-T²)O. At T_2, T_2²/2=(1-T_2)². For T_2<=T<=1, Z-(1-T)²E is concave (quadratic coefficient w-E<=0), nonnegative at T_2 and at T=1 by PR1; hence nonnegative throughout. This proves the uniform bound.
For sharpness in the lower branch use two deterministic strategies with equal weights as in PR11: partition settings into nonempty J,J^c. In the first strategy Alice always outputs 1, Bob outputs 1 precisely on J; in the second Bob always outputs 1, Alice outputs 1 precisely on J^c. Then every w_i=1/2, D=O=0 and E=1, so W_t=t²/2. In the upper branch use uniform mixture of the n synchronous deterministic one-hot strategies; w_i=1, D=1,O=0,E=1 and W_t=h². These are local in all scopes. This proves C.

## 5. Reproduction, attribution and limits
Run node verify.cjs. The verifier checks actual tensor-projector probabilities with rational states and effects, exact switch and full-interval inequalities, deterministic enumeration, zero-face examples including padded Hardy, uniform mixtures, sharp endpoint constructions, and exact coefficient negative control. It supplements the universal conventional proof; finite tests are not a replacement. The proof makes no claim of the unrestricted n>=4 switch, the five distinct robustness optima, or the full R2 formal certificate. No third-party source or data is redistributed.

Pinned antecedents: [PR1 harmonic proof and commuting POVM model](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md), [PR9 exact anti-constant-edge distance](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/9), [PR10 critical and near-critical bounds](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/10), [PR11 balanced/uniform lower-half and Hardy obstruction](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/11). Credit original Gazi et al. arXiv:2610.41448v1 (Oct 30, 2026) and Chaturvedi–Pawlowski arXiv:2611.21371v1 (Nov 16, 2026), both abstract pages checked Dec 11, and parallel-sum operator antecedents cited in PR1. The weighted matching argument is an explicit consequence of the same operator inequality; no absolute novelty claim or matching same-scope external result established. Catalogue contribution rules require human verification, and the result is parameterized/scoped rather than an additional catalogue record. Native falsIF.ai full R2 claim-matched admission and execution remain outstanding.
