# Exact full-subcritical stability for balanced correlations, and a two-input obstruction

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 assisted conventional argument and exact author-side arithmetic. Scoped result; no priority, catalogue record, independent review, native matched receipt, Lean/Nanoda certification or Governor release asserted.

## Definitions and results

Let n>=2, p be a commuting binary-POVM correlation table (including smaller quantum models and their closures), a_i=p_A(0|i), b_j=p_B(0|j), c_ij=p(00|i,j), d_i=c_ii, w_ij=p(00|i,j)+p(11|i,j). Write a,b for average zero marginals, d=mean d_i, w=mean w_ii, r=mean_{ij} c_ij, O=sum_{i!=j} c_ij, e=O/n²=r-d/n, E=max_{ij} w_ij. For 0<t<1/n set h=1/n-t, c=min(t²,h²), W_t=r+t²w-2td. The prior [PR9](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/9) proves dist_TV(p,F)=E for F the anti-constant local edge, and the harmonic witness W_s>=0 (all s in [0,1]) is established in [PR1](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1), with actual POVM model and closure.

1. Define Delta=(a-min_i a_i)+(b-min_j b_j)+2(max_i d_i-d). Then W_t>=c(E-Delta) for all such quantum tables. In particular for **balanced** tables (a_i constant, b_j constant, d_i constant, with no offdiagonal symmetry or synchrony premise), the exact optimal edge-distance constant is 1/c over the entire strict subcritical interval, for both local and quantum models.
2. If only w_ii=w for all i, then W_t>=c E/2. Its exact optimal constant on 0<t<=1/(2n) is 2/t², for both local and quantum models. Upper-half optimality in this larger class is not asserted.
3. The conjecture that the general optimal quantum constant equals max(n/t²,1/h²) does NOT extend to n=2. A standard Hardy construction yields an exact violation throughout ((5-sqrt(15))/4,(5-sqrt(10))/6). This does not falsify the n>=3 conjecture or alter PR1 or PR10.

## Proof of balanced and uniform-agreement results

The established identities are
  W_t=t²w+e+(1/n-2t)d for t<=1/(2n);
  W_t=(2nt-1)W_(1/n)+2nh e+h²w for t>=1/(2n).
In either case W_t>=c(w+2O): in the first case 2n²t²<=1/2<=1; in the second 2n²h²<=2nh. This holds in every state because the prior harmonic inequality is universal. Nonsignaling gives w_ij=1-a_i-b_j+2c_ij. On a matched context w_ii-w<=Delta. On an unmatched context w_ij-w<=Delta+2O by c_ij<=O and d>=0. Thus E<=w+Delta+2O and the first result follows. For balanced tables Delta=0. The all-1 table has E=w=1, d=r=0, W_t=t². The uniform mixture of the n deterministic synchronous one-hot tables (both parties output 0 only at the same selected input) is balanced, with E=w=1,d=1/n,r=1/n²,W_t=h². They attain 1/c throughout, as appropriate to the parameter. A local table is also quantum, so both optima follow. No uniform offdiagonal probability assumption was used.

For any distinct i,j the exact identity w_ij+w_ji=w_ii+w_jj+2(c_ij+c_ji-d_i-d_j) implies w_ij<=w_ii+w_jj+2O. Matched contexts are also bounded by the sum of the two largest matched agreements plus 2O. Under uniform matched agreement E<=2w+2O. Thus W_t>=c(w+2O)>=cE/2. Sharpness in the lower half: partition the settings into two nonempty classes J,J^c. Mix with equal weights the deterministic strategies (Alice always 1, Bob outputs 1 exactly on J) and (Bob always 1, Alice outputs 1 exactly on J^c). Every matched agreement is 1/2, r=d=0, and E=1 on any (i,j) in J^c x J. Therefore W_t=t²/2. This proves optimality for the lower half; the upper half remains open in this scope.

All functions here are continuous on the finite table space, and the bounds transfer to closures; balanced and uniform conditions are imposed on the limiting table itself, not on approximating sequences. Sharp local witnesses are finite mixtures and hence in every quantum model. The defect estimate gives a dimension-independent explicit penalty for departing from balanced tables.

## Exact n=2 scope obstruction

Use the normalized real state (|00>+|01>+|10>)/sqrt(3), and on each party use the outcome-0 rank-one projector onto (|0>-|1>)/sqrt(2) at setting 1 and onto |0> at setting 2. The exact four context outcome vectors in order 00,01,10,11, multiplied by 12, are
  (1,1): (1,1,1,9)
  (1,2): (0,2,8,2)
  (2,1): (0,8,2,2)
  (2,2): (4,4,4,0).
These follow by squaring the four tensor measurement amplitudes. The state is normalized, the local rank-one effects and complements sum to the identity, and cross-party commutation follows from tensor factors. Hence D=sum d_i=5/12, M=sum w_ii=7/6, O=0, E=5/6. The prior private switch conjecture is M-(n-1)D+(sqrt(n)+1)^2 O>=E. Its residual for this physical table is exactly -1/12. The prior switch reduction was intended for n>=3; its unrestricted n reading is false.

Here W_t=(5-20t+28t²)/48. Relative to t² E/2 its defect is (5-20t+8t²)/48, negative for (5-sqrt(15))/4<t<=1/(2+sqrt(2)); relative to h² E it is (-5+20t-12t²)/48, negative for 1/(2+sqrt(2))<=t<(5-sqrt(10))/6. The endpoint order follows by squaring positive quantities or by the negative switch residual and continuity of both polynomials. At the rational t=2/7 the lower branch is active and W_t-t² E/2=-1/784. This is an exact finite-dimensional counterexample, not an extrapolation from numerics. This is a Hardy-type construction, not a claim to discover Hardy nonlocality (L. Hardy, Phys. Rev. Lett. 71, 1665 (1993), https://doi.org/10.1103/PhysRevLett.71.1665). Standard construction with relabeling also described at https://qm.qft.org/foundations/hardy-paradox/. The new application here is solely the scope obstruction to this particular conjecture.

## Reproduction and limits

Run node verify.cjs. Exact BigInt verification covers deterministic mixtures, cyclic twirls (which need not be fully permutation invariant), rational tensor projection/state tables and their twirls, both sharp witness families, the explicit Hardy table and 21 rejected controls. Initial verifier had erroneous scaling in its comparison to the desired coefficient; corrected before successful replay. The proof above, not finite checks, establishes the universal statements. This note is independent of the unresolved general n>=3 switch conjecture, five robustness optima, and R2 ten-target native certification. Primary comparison remains Gazi et al. arXiv:2610.41448v1 and Chaturvedi–Pawlowski arXiv:2611.21371v1, both reopened on Dec 11. No matching priority established or claimed; no third-party code/data redistributed. No new catalogue numerical record or independent native validation.
