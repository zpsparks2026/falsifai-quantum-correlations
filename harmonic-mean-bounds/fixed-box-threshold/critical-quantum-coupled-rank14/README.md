# Core–outer coupled rank-14 realization strictly improves the constructive upper endpoint

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted discovery and exact author-side validation. Independent review, native validation and formal certification pending. Scoped public research note; no Governor release, catalogue record or optimality claim.

For the fixed critical 13-input Gazi box q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, there is a fixed-state pure Schmidt-rank-14 realization with both local dimensions 14, fixed binary POVMs and no external flag, whose maximum-context TV distance is strictly less than 1/2464 < 1/2448. The latter is the previously published upper construction in [PR25](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/25). This provides a strict same-scope constructive improvement, not a larger guaranteed preservation radius. The lower bound in [PR29](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/29) remains 1/13708. The distance-infimum bracket is now [1/13708,1/2464], with strict upper inequality; ratio at most 13708/2464. The exact restricted-amplitude optimum in PR27 is not contradicted: the present physical model does not impose the rank-12 scalar-amplitude hypothesis.

## State and effects

Use the real 12-dimensional simplex carrier V=1-perp in R^13 and unit vectors w_i=(13 e_i-1)/sqrt(156), as in PR25. Their overlaps are 1 on the diagonal and -1/12 otherwise. Append two orthonormal vectors U,V_out. For any orthonormal basis f_l of the simplex carrier, put

    k=68391931/100000000; u=1/(12 k^2+2); c=k^2 u;
    psi=sqrt(c) sum_l f_l tensor f_l + sqrt(u)(U tensor U + V_out tensor V_out).

The state is normalized and all fourteen Schmidt coefficients are positive. At each setting i, let W_i:R^3 -> R^14 be the isometry with columns (w_i,U,V_out). All constructions extend complex-linearly. Define the symmetric rational matrix E0 by the integer matrix

    97793295100  4979598000  344301908
     4979598000 88756979100    8740669
      344301908     8740669    1213087

divided by 10^11. Put E=(1-2/10^8)E0+I_3/10^8 and let B be E with the last two rows and columns interchanged. The exact checker verifies all seven nonempty principal minors of each of E and I_3-E strictly positive. Hence 0<E<I_3, and the same holds for B by permutation. Alice's zero effect is W_i E W_i^T, Bob's is W_j B W_j^T. On the orthogonal complement of the isometry range each zero effect is zero; its complementary outcome is the identity minus the zero effect. These are fixed positive contractions. No extra dimension is used.

## Exact probabilities and distance

Let D=diag(sqrt(c) I_12,sqrt(u),sqrt(u)) be the real coefficient matrix of psi. Expansion in the common local bases gives <psi|A tensor C|psi>=Tr(D A D C^T) for any effects A,C. The local zero marginals are both m=c E_11+u(E_22+E_33), using one-based matrix indices. The cross-carrier matrix W_i^T D W_j equals sqrt(u) diag(k rho,1,1), with rho=<w_i,w_j>. Consequently the 00 probability is

    r=u sum_(a,b=1)^3 E_ab B_ab z_a z_b,  z=(k rho,1,1).

The four probabilities are (r,m-r,m-r,1-2m+r). This establishes the formula in all 169 contexts, with exactly two symmetry types. All probabilities are rational despite the algebraic state. The exact checker computes the full two tables, nonnegativity, normalization, and half-l1 distance from q. The distances are respectively

    1312785713036398025714168444472062447632976760263/3235502675213468110000000000000000000000000000000000
    10502467063159696339787539374136351253351962582193/25884021401707744880000000000000000000000000000000

(approximately 0.0004057439739096444 and 0.000405750980505169). Both are strictly less than 1/2464 by exact arithmetic. This completes the physical witness and comparison.

## Reproduction and limitations

Run python3 verify.py (standard library only, Fraction exact arithmetic). Actual author-side run: 21 assertions, including strict effect and complementary-effect positivity, state normalization, both table types, exact strict improvement, and a deliberately invalid effect control. Removing the final diagonal entry makes its determinant negative. The source SHA256 of the executed file is 9b77e460bed5fa51781c545a3e84a18252d6c7c9d578512c2216446923d1bba9. Floating-point values in output are for readability only. A seeded SciPy SLSQP epigraph search over real symmetric 3x3 effects with rotated eigenbasis, common outer weights and Bob's swapped effect identified the candidate; rational rounding and strict contraction followed by exact checks provide the proof. The search is not evidence of optimality. The gain over the known upper witness is small but demonstrates a genuinely non-block-diagonal route outside the earlier construction. We do not infer an unrestricted optimum or any new entropy result.

Attribution: Gazi et al., arXiv:2610.41448 (Oct 30 2026); Chaturvedi and Pawlowski, arXiv:2611.21371 (Nov 16 2026); both abstracts recovered, full primary text comparison not independently refreshed in this run. PR25 supplies the simplex carrier and prior exact witness, PR27 the separate restricted model theorem, PR29 the full-scope lower bound. No external same-scope Feng contribution found in search, no exhaustive novelty claim. The current Tao catalogue has no matching Gazi entry found and requires human review of AI-assisted submissions; no catalogue submission/acceptance or independent certification claimed. No third-party restricted materials redistributed. No protected merge. Actual native R2 admission and full dual-kernel execution still outstanding.
