# Addendum — repeated-copy signs at the fixed-14 roots

Zach Sparks — falsIF.ai — December 11, 2026 Central. GPT-6.2-assisted author-side mathematical derivation and exact arithmetic. No native receipt, independent human verification, kernel certificate, Governor release, new robustness endpoint, priority or catalogue claim.

## Theorem

For both fixed-14 Gazi support tables at their analytic white-noise and maximum-context TV roots, the uniform harmonic bound still holds after arbitrary weighted re-pairing and arbitrary outcome signs **on each occurrence** of either original input. In particular repeated original labels can be assigned conflicting signs. For all five support roots, the uniform unflipped diagonal coupling has nonnegative first variation against every sign-expanded pair atom, strictly positive except for its own unflipped diagonal atoms. The first-variation statement alone is not a global theorem for optimized 9 or optimized 10.

Use the main note's table parameters, root definitions and signed-residual formula. Now let lambda be an arbitrary probability distribution on (i,epsilon,j,eta), where epsilon,eta are independently selected signs in {-1,+1} for each occurrence. Define signed row/column vectors x_i=sum lambda epsilon and y_j=sum lambda eta (sums over the other variables). The same exact D,R,W formulas hold because the paired correlator is (b+g delta_ij)epsilon eta and the independent-pair mean uses the two signed marginals. Classify masses p,q,r,s as same-sign diagonal, opposite-sign diagonal, same-sign offdiagonal, opposite-sign offdiagonal. All formulas P,Q,A,B,H,delta,C and G from the main note therefore remain valid. In particular the signed-norm envelope E1 remains valid without any fixed-sign assumption, since the norm of each signed pair difference is unchanged.

## Replacement for E3, valid with conflicting signs

Split the pair distribution into same-sign part A and opposite-sign part B, and denote their signed row/column vectors x_A,y_A,x_B,y_B. The unsigned AA overlap is at least A² L_n(p/A) by the [sharp coupling lemma](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/14), with zero interpretation for A=0. Write A_+,A_- for the ++ and -- same-sign masses. The two negative overlap terms between these nonnegative row and column vectors are each at most A_+ A_-, so the signed AA overlap is at least A²L_n(p/A)-4A_+A_- = A²L_n(p/A)-(A²-P²), using P=|A_+-A_-|.

For a B pair (i,epsilon,j,-epsilon), its cross-overlap contribution per unit mass is epsilon(y_A,i-x_A,j). If i=j, the absolute difference is at most r because every A diagonal pair cancels and each A offdiagonal pair contributes at most one. If i!=j, the absolute difference is at most A because each A pair contributes epsilon'(indicator - indicator), of magnitude at most one. Hence the cross-overlap sum is at least -qr-sA. The BB signed overlap is at least -(B²+q²)/2 by the unsigned upper coupling envelope. Thus

    Z >= A² L_n(p/A) -(A²-P²)-qr-sA-(B²+q²)/2.      (E5)

When r>=2p/(n-2), its first term is p²/(n-2). This proof does not assume that conflicting occurrences of an original index have consistent signs. The original E2 must NOT be used in that setting: equal ++ and -- masses on a single diagonal pair give p=1, P=Z=0, violating the old p²/n lower bound.

## Exact universal certificate for fixed 14

As in the main proof set X=P²/A² when A>0 and zero otherwise. On r<=p/6 use E1, and on r>=p/6 use E5. In the latter region the homogeneous lower polynomial is

    G(X,p²/12-A²(1-X)-qr-sA-(B²+q²)/2).

Check endpoints X=0,1. For the two respective cones substitute p=U+V,r=V/6 and p=U,r=U/6+V, with all U,V,q,s>=0. The included verify_copy.py checks every nonzero cubic coefficient over the exact rational root brackets with nonnegative Bernstein coefficients; 237 coefficient checks for white, 235 for TV. The two cones cover the entire mass simplex, including endpoints. This is the full universal algebraic step, not a finite search over pairings.

## First variation at all five roots

At the unflipped uniform diagonal coupling H=c, S=T=1, R_cor=J=b+g/n. The gradient of the homogeneous-on-simplex residual along a new pair atom (i,epsilon,j,eta), before subtracting the baseline derivative, is

    2(J-c)epsilon eta h +2(1+c)(epsilon+eta)J-C(epsilon+eta),

where h=c on the original diagonal and b otherwise, and C=4u² at the root. Subtract the derivative of any unflipped diagonal atom to obtain the first variation along the segment from the uniform coupling toward that atom. The exact verifier proves each of the eight sign/diagonal types is nonnegative on all five root brackets, with strict positivity for all types except the unflipped original diagonal. The omitted active tangent directions among those original diagonal atoms have zero first variation; this is not a global certificate on the sign-expanded simplex.

Run Python 3 with SymPy 1.14.0: python verify_copy.py (without -O). It checks 666 exact Bernstein coefficients across all five roots and one negative scope control. The separate author-side replay_copy.py checks the envelopes on 10,000 exact expanded-sign integer couplings, 4,000 fixed-14 rational-above-root residuals, and 44,000 exact assertions total (includes a further exploratory lower envelope defined in the private ledger). No finite checks substitute for the proof. Prior attribution and publication disclosures remain those of the main note. No stronger numerical endpoint or exact optimized-root robustness optimum is established by this addendum. The other three roots' repeated-copy family remains open.
