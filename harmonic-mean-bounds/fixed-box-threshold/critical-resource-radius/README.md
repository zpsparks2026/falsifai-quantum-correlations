# Explicit noise radius for the critical harmonic-face resource bound

**Zach Sparks — falsIF.ai — December 12, 2026.** GPT-6.2 assisted conventional proof and author-side exact calculations. Scoped research disclosure; not a numerical leaderboard record, priority claim, independently verified result, matched native validation, Lean/Nanoda certification, or Governor release.

## Theorem

Fix n>=3 and t=1/n. Let q be any member of the critical exposed simplex of [PR8](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/72b8a2be8d6b541bb4ab8d52c79822f8ea914af1/harmonic-mean-bounds/fixed-box-threshold/exposed-face/README.md), with weights a,b,c_i on U,V,E_i, respectively. U always outputs 01, V always outputs 10, and E_i outputs 0 on each party precisely at input i. Let m be the number of positive weights and mu their minimum. Write epsilon=max-context total variation distance of a binary table p from q. There is an explicit positive rational radius rho below such that, if epsilon<=rho, every tensor-product realization of p with a single fixed state and fixed families of arbitrary binary POVMs has local dimension at least m on EACH party, even for a mixed state. Every pure-state realization has Schmidt rank at least m. Any finite shared-label local representation also uses at least m labels, even with stochastic local responses. No external uncounted shared randomness selecting measurement families is permitted in the dimension convention.

At the fixed critical Gazi table n=13, the weights are a=b=2/17, c_i=1/17, so m=15, mu=1/17. In particular the exact sufficient radius is

    rho = 1331/972713574423168 > 10^(-12).

Thus the 15-dimensional lower bound of [PR18](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/18) persists throughout this explicit neighborhood (for tables which actually have a realization). No optimal radius, upper bound on noisy-table resource requirements, general robustness optimum, or experimental noise tolerance is asserted. The constant is very conservative. The proof uses no additional measured sequential data; the local readout is an auxiliary POVM constructed mathematically from each hypothesized realization.

## Constants and spectral estimates

Define k=2t(1-t), M=t²+(1-t)², delta=(1-2t)/2, c=t²(1-2t)²/M, I0=1/(c delta), B=8/delta²+1/c, A0=n²(2+I0), R=n(6/k+12B+I0), F=(1+t)². Set

    O0=3n(n-1)(1+B F),
    Q0=2(R+nB),
    L=2 A0 F+8n(n+2)[nB F+3 O0+(2n-1)R F],
    rho=min(mu/4, mu/(16 Q0 F), mu/(16 L)).

The proof uses the three spectral regions of [PR8 STABILITY.md, pinned](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/72b8a2be8d6b541bb4ab8d52c79822f8ea914af1/harmonic-mean-bounds/fixed-box-threshold/exposed-face/STABILITY.md), not the four rectangular regions or large Gram constant of PR10. We recall all required inequalities and prove the new readout argument.

Purify any mixed spatial state, keeping the purification environment separate from the two original local spaces. Apply the independent local binary projection dilations of [PR1, pinned](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md) with auxiliary qubits initialized in zero. We now have a unit vector psi, local projectors P_i,Q_i and cross-party commutation, with exactly the original p. All readout operators below act locally on these dilated spaces, with identity on the purification environment. They will be compressed back to the original local spaces before any dimension inference.

Use A=sum P_i/n, B_op=sum Q_i/n, C=sum P_i Q_i/n, S=nA, T=nB_op. Let W=r+t²w-2td be the harmonic witness, with r the independent-input mean of p00, d the matched p00 mean and w the matched agreement mean. Since W(q)=0, each of r,d,w changes by at most epsilon, and PR1 proves W>=0, we have 0<=W<=F epsilon.

The scalar harmonic proof decomposes its positive operator as g(A,B_op)+kJ where J=H-C>=0. As in PR8, joint spectral projections for s=x+y<=1-delta (central), s>1-delta and x>=y (outer U), and s>1-delta and x<y (outer V) give an orthogonal decomposition psi=xi+u+v. Write g_x,g_u,g_v for the respective expectations of g. They are nonnegative and sum to at most W. The pinned PR8 scalar estimates give
    ||(S-I)xi||²+||(T-I)xi||²<=A0 W;
    <u,(I-A+B_op)u><=B g_u;
    <v,(A+I-B_op)v><=B g_v.
On the central region x+y-2H<=I0 g. On either outer region H<=2B g and 0<=J<=H everywhere. By the three-term squared triangle inequality, applied to J^(1/2)xi=J^(1/2)(psi-u-v),
    <xi,J xi><=3(W/k+2B(g_u+g_v)).
Consequently
    Dsync=sum_i ||(P_i-Q_i)xi||²
          =n<xi,(A+B_op-2C)xi><=R W.
No commutation of J or individual same-party effects with the joint spectral projections is used.

## Direct core off-diagonal control and approximate flags

Let O=sum_{i!=j}||P_i Q_j xi||². Since every q00 off the diagonal is zero, sum_{i!=j}||P_i Q_j psi||²<=n(n-1)epsilon. On u, ||P_i Q_j u||²<=||Q_j u||², and the sum is at most n(n-1)B g_u. On v the analogous bound is n(n-1)B g_v using P_i. From xi=psi-u-v and the three-term squared triangle inequality, obtain
    O<=3n(n-1)(epsilon+B W)<=O0 epsilon.
This avoids a table-level Gram rounding argument, and relies on closeness to the specified face table.

Define approximate flag vectors v_U=u, v_V=v and v_i=chi_i=P_i xi. They need not be mutually orthogonal. We have
    e=psi-u-v-sum_i chi_i=(I-S)xi,
    ||e||²<=A0 W.
The ideal binary projector values for each label are those defining U,V,E_i (value 1 for outcome 0). For a label l write E_l for the sum of squared deviations of the 2n projectors from these ideal scalar values on v_l. On u and v the sum E_U+E_V is at most nB(g_u+g_v), by the preceding outer inequalities and projectivity.

For chi_i, P_i chi_i=chi_i. If j!=i, use P_j P_i xi=P_j Q_i xi+P_j(P_i-Q_i)xi and the squared two-term triangle inequality. Summing all these Alice wrong-setting squares gives at most 2O+2(n-1)Dsync. On Bob's side, Q_i chi_i-chi_i=P_i(Q_i-P_i)xi, and Q_j chi_i=P_i Q_j xi for j!=i. This bounds the Bob sum by Dsync+O. Therefore
    sum_l E_l<=nB W+3O+(2n-1)Dsync
              <=[nB F+3O0+(2n-1)R F]epsilon.

Every positive target label has a quantitatively nonzero approximate flag. At a matched input i, ||P_i Q_i psi||>=sqrt(c_i-epsilon), whenever c_i>=epsilon. Since P_i Q_i is a projector and ||chi_i||>=||P_i Q_i xi||, subtract the u,v contributions; their sum has squared norm at most 2nB(g_u+g_v). For label U at any matched input, ||P_i(I-Q_i)psi||>=sqrt(a-epsilon). The u contribution has norm at most ||u||, the v contribution squared is at most nB g_v, and the central contribution squared is at most Dsync (P_i(I-Q_i)xi=P_i(P_i-Q_i)xi). The triangle bound for the latter two terms is sqrt(2(R+nB)W). Interchange the parties for V. Thus uniformly for every label with target weight w_l>=mu and epsilon<=mu,
    ||v_l||>=sqrt(mu-epsilon)-sqrt(Q0 W).

## Coherent local readout and compression

For each party, sequentially apply the isometry v -> |0> P_i v+|1>(I-P_i)v (use Q_i on Bob), recording a fresh orthogonal output bit at each setting. The joint map J_read is an isometry with two n-bit registers. These sequences define local POVMs (Kraus products); they are a mathematical consequence of the hypothesized measurements, not new assumptions on p or on available data. For a given label, each party's ideal output word is distinct from the other labels' words because n>=3. Denote by |l,l> the pair of ideal words, and let unused words count as failure. For a particular v_l compare the actual sequence of 2n isometries with the ideal scalar word-appending isometries. A single step on v_l has squared difference twice the corresponding squared projector deviation. Telescope the sequence, choosing ideal maps before the differing step and actual maps after it, so every subsequent map preserves the error norm and every preceding map merely appends the ideal bit. Cauchy over the 2n steps gives
    ||J_read v_l-|l,l> tensor v_l||²<=4n E_l.
For the actual unit vector psi, use the decomposition error e and Cauchy over n+2 flags:
    ||J_read psi-sum_l |l,l> tensor v_l||²
       <=2||e||²+2(n+2) sum_l 4n E_l
       <=L epsilon.
The comparison vector may have norm different from one; it lies in the matched-label register subspace regardless. Hence total probability of any pair not in the listed matched-label pairs, including failure words, is at most L epsilon. Projecting onto a particular matched-label pair shows that its actual joint probability has square root at least ||v_l||-sqrt(L epsilon).

When epsilon<=rho, we have epsilon<=mu/4, Q0 W<=mu/16, L epsilon<=mu/16. For each positive label its joint matched probability is strictly larger than mu/16: its square root is at least
    sqrt(3mu/4)-sqrt(mu)/4-sqrt(mu)/4
    =(sqrt(3)/2-1/2)sqrt(mu)>sqrt(mu)/4.
The strict inequality follows from 3>9/4. This leaves a strict discrimination margin even at the stated sufficient radius.

The joint readout law can be realized by local POVMs on the ORIGINAL local Hilbert spaces: for each output word its POVM effect on the dilated space is the sequential Kraus product adjoint times itself, and compressing this effect by the local embedding v -> v tensor |0> gives a positive effect; these compressed effects sum to the original identity. Independent compression of both parties' effects preserves their joint probabilities on the original state, by the tensor-product embedding and the separate purification environment. Thus we have not counted auxiliary qubits as part of the inferred original dimension. No shared external family-selection variable was introduced.

## Dimension inference

Group each party's readout words into the label l if equal to its unique ideal word, and into a failure outcome otherwise. For an active label l, Bob's marginal probability of l is at least the joint probability of (l,l), hence strictly greater than mu/16. The sum over active labels of the conditional probabilities of Alice failing to output the same l, conditioned on Bob=l, is strictly less than one: the sum of their unnormalized failure probabilities is at most L epsilon<=mu/16, and each conditioning denominator is strictly larger than mu/16. (If that numerator sum is zero, the conclusion holds directly.)

For a finite-dimensional Alice space of dimension d_A, the normalized state sigma_l on Alice conditional on Bob's POVM outcome l is a positive trace-one operator, so sigma_l<=I. If M_l is Alice's compressed readout effect, then
    d_A=Tr(I)>=sum_active Tr(M_l)>=sum_active Tr(M_l sigma_l)>m-1.
Therefore d_A>=m; the infinite-dimensional case is immediate. Reverse the parties for Bob. For a pure-state realization with finite Schmidt rank, first compress the original effects to the two Schmidt support spaces (the table is unchanged), and apply the same theorem. For a local model with finitely many shared labels and stochastic responses, realize its table using a diagonal separable state and diagonal effects with one local basis vector per label. Thus the same lower bound applies to the number of labels. Free external randomness selecting different measurement families would invalidate the fixed-family dimension convention and is explicitly excluded, as in PR18. None of these arguments claims that noisy correlations have an exact flag decomposition or that their minimum dimensions equal m.

## Reproduction, attribution and limits

Run node verify.cjs. The exact BigInt rational replay checks the constants, the spectral decomposition, noncommuting projector fixtures, the direct core off-diagonal and approximate flag inequalities, sequential Kraus readout norm and mismatch estimates, and the strict conditional failure criterion on cases inside the radius. It includes 49 fixtures, 45 with noncommuting same-party measurements, nine inside the radius, 44 with nonzero core off-diagonal mass, and two scope controls. It is author-side finite evidence, not a substitute for the universal argument above. The first tested four-rectangle radius 1331/3808502492466758656 was dominated by the three-region proof, which avoids any bad remainder. Both exact trial sources are retained in the private research ledger. No external source data/code is republished.

The harmonic inequality, scalar localization, exposed simplex and exact resource theorem are inherited from the pinned PR1, PR8 and PR18. See Gazi et al., arXiv:2610.41448v1 (30 Oct 2026), and Chaturvedi–Pawlowski, arXiv:2611.21371v1 (16 Nov 2026), for the original fixed-box and related exact-zero bounds. Standard dimension-witness context includes Sikora–Varvitsiotis–Wei, DOI 10.1103/PhysRevLett.117.060401, and de Vicente, DOI 10.1103/PhysRevA.95.012340, on the important shared-randomness convention. The local conditional trace bound and sequential isometry argument are elementary; no exhaustive novelty or same-scope priority claim is made. Fresh access to the Gazi abstract was obtained; both direct pinned arXiv page requests failed, so no new full-paper comparator audit is asserted. No catalogue submission, new robustness optimum, matched native receipt, independent human verification or kernel certification. Original R2 fixed-box threshold and its exact reviewed-plan digest remain unchanged.
