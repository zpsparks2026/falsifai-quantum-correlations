# Improved critical-face resource radius via projection energy

**Zach Sparks — falsIF.ai — December 12, 2026.** GPT-6.2 assisted conventional proof; author-side exact replay. This addendum improves the sufficient constants of the pinned [PR19 package](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/915ee22fbf5f5c382253bc3524e0f3c95537ecd1/harmonic-mean-bounds/fixed-box-threshold/critical-resource-radius), not an optimal noise threshold or a catalogue record. All fixed-state, fixed-measurement-family, binary POVM, mixed-state and purification conventions of that package apply unchanged.

## Result

For the critical n=13 Gazi table, the previous exact local dimension, pure Schmidt rank and finite shared-label cardinality lower bounds of 15 hold for every realizable table within max-context TV distance

    rho_D = 1/6641138842.

The pure-state entanglement entropy, mixed-state quantum mutual information and discrete shared-variable Shannon entropy, whenever applicable, each remain strictly greater than 16/5 bits throughout

    rho_H = 1/29096171776.

These sufficient radii improve the previous common radius 1331/972713574423168 by factors strictly greater than 110 and 25, respectively. They are distinct sufficient radii; the entropy conclusion is not asserted across the larger dimension radius. No lower bound on mixed-state entanglement, robustness optimum, general nonsynchronous classification, extra measurement observations or device-level self-testing is asserted.

## 1. Sharper witness stability

Let t=1/n and W=r+t²w-2td in the notation of PR19 README.md. Its diagonal-context coefficients for outcomes (00,01,10,11) are (1-n,0,0,1)/n³; its off-diagonal coefficients are (n,0,0,0)/n³. Each vector of coefficients has range exactly 1/n². For two probability vectors at TV distance at most epsilon, the absolute difference of expectations of a function of range M is at most M epsilon: subtract the minimum and use the positive and negative parts of the signed difference, each of total mass at most epsilon. Summing over the n² contexts gives |W(p)-W(q)|<=epsilon. Since W(q)=0 and W(p)>=0 by PR1, replace F=(1+t)² in the PR19 derivations with F=1.

## 2. Coherent projection product energy estimate

For any finite sequence of orthogonal projections T_j on a complex Hilbert space, set v_0=v and v_j=T_j v_{j-1}. Write

    E=sum_j ||(I-T_j)v||²,
    B_loss=||v||²-||v_m||²,
    D=Re <v,v-v_m>.

Orthogonal projection Pythagoras gives B_loss=sum_j ||(I-T_j)v_{j-1}||² and the elementary identity 2D-B_loss=||v-v_m||². In particular D>=0. Telescoping v-v_m=sum_j (I-T_j)v_{j-1} and using self-adjoint idempotency allows the inner product to be taken against (I-T_j)v at each step. Cauchy-Schwarz across the sequence therefore gives D²<=E B_loss<=2 E D. If D=0 the claim is immediate; otherwise divide by D. Thus 2D<=4E.

Let J be the coherent isometry that records all binary projection outcomes, and let the selected word choose exactly the T_j's as correct outcomes. The component of Jv in that word is v_m, so

    ||Jv-|word> tensor v||²=2D<=4E.

This replaces the 4n E bound from PR19 for its 2n-step readout, without requiring projections on the same party to commute. The estimate is closely related to the established quantum union bounds of Jingliang Gao, Phys. Rev. A 92, 052331 (2015), https://doi.org/10.1103/PhysRevA.92.052331, and S. Khabbazi Oskouei, S. Mancini and M. Wilde, Proc. R. Soc. A 475:201800612 (2019), https://doi.org/10.1098/rspa.2018.0612. The elementary proof above is included for the exact coherent form used here; no novelty claim for the projection inequality itself.

## 3. Dimension transfer

Use the same spectral decomposition and flag vectors as PR19, with constants B,A0,R from its README.md. After setting F=1, define

    O0=3n(n-1)(1+B), Q0=2(R+nB),
    E0=nB+3O0+(2n-1)R,
    a=ceil sqrt(A0), b=ceil sqrt(4(n+2)E0),
    q0=ceil sqrt(Q0), d0=a+b.

PR19 gives decomposition squared error <=A0 epsilon, sum of flag projector energies <=E0 epsilon, and each active flag norm >=sqrt(mu-epsilon)-sqrt(Q0 epsilon), where mu is the smallest positive target weight (assuming epsilon<=mu). By Section 2 applied to each flag and Cauchy over the n+2 flags, the readout norm distance from Phi=sum_l |l,l> tensor v_l is at most

    sqrt(A0 epsilon)+sqrt(4(n+2)E0 epsilon)<=d0 sqrt(epsilon).

The squared mismatch probability outside the matched-label subspace is not the relevant quantity: the probability itself is at most d0² epsilon. The square root of each active matched-label probability is at least sqrt(mu-epsilon)-(q0+d0)sqrt(epsilon). For

    epsilon<=mu/[1+(2d0+q0+1)²],

we have sqrt(mu-epsilon)>=(2d0+q0+1)sqrt(epsilon). If epsilon>0, this gives every active matched probability strictly larger than d0² epsilon, hence strictly larger than the total mismatch probability. At epsilon=0 each active matched probability is its positive target weight and mismatch is zero. Thus the sum of conditional failure probabilities over all active labels is strictly less than one. The conditional trace argument in PR19 then yields dimension at least the number of active labels, on each original local space after compression. The same argument transfers to pure Schmidt rank and finite shared-label cardinality as proved there.

## 4. Entropy transfer

In PR19 ENTROPY.md, C1=18(R+nB)F+2(n+2) can be replaced by 18(R+nB)+2(n+2) by Section 1. Let h=ceil sqrt(C1). The same normalized ideal flag construction gives readout distance at most (d0+h)sqrt(epsilon). Thus for epsilon<=1/[256(d0+h)²], the grouped joint law has TV distance at most 1/16 from the ideal flag law and mismatch probability at most d0² epsilon<=1/256. PR19's entropy continuity, prediction and local information transfer arguments apply verbatim. For n=13 they give the same exact strict lower bound

    6443651/2010624 > 16/5 bits.

This uses no quantum entropy continuity bound depending on dimension.

## 5. Exact constants and reproduction

At n=13, mu=1/17, A0=108124848/1331, E0=7906935595/5324, Q0=258488035/2662, C1=2326472175/2662. Their rational square-root ceilings are a=286, b=9440 (for 60 E0), q0=312, h=935, d0=9726. Substitution gives the two radii in the result. All denominators and comparisons are exact.

Run `node verify_energy.cjs`. This extends the prior pinned author-side verifier with the coefficient-range checks, exact per-flag projection product loss and Cauchy identities, improved radius and root enclosures, four additional n=13 fixtures and exact strict boundary comparisons. It reports 8721 assertions on 53 fixtures, including 49 genuinely noncommuting fixtures, 10 inside the new dimension radius and two explicit negative-control examples (a single orthogonal projection refutes coherent factor one, and the nonprojection -I refutes the projection loss/Cauchy argument if its hypothesis is dropped). The controls check the stated exact scalar counterexample values; not an automated mutation search. The total includes inherited checks and must not be added to previous totals as new independent assertions. Fixtures are finite author-side checks; the universal proof is Sections 1–4, not sampling. The original PR19 files are unchanged. No third-party code or data is redistributed.

No new same-scope competitor was identified in limited catalogue/Feng search; no exhaustive literature priority or optimality claim. Original source comparison and attributions in PR1, PR8, PR18 and PR19 apply. No new native execution, matched receipt, independent human verification, full Lean/Nanoda certification, Governor release or catalogue submission. Human-authorized scoped public research proof; not a claimed record.
