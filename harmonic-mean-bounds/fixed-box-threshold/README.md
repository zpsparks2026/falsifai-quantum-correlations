# An exact quantum membership threshold for the fixed Gazi et al. equality box

**Zach Sparks — falsIF.ai — December 10, 2026**

Public research note, version 1. AI-assisted research and manuscript preparation using GPT-6.2 under Zach Sparks's direction. Independent third-party verification and full formal certification pending; not a peer-reviewed paper, a certified catalogue record or a Governor-released result.

## Theorem and comparison

For a positive integer \(n\), let \(i,j=0,\ldots,n-1\), and define the binary-output table
$$
p_n^\star(00,01,10,11\mid i,j)=\frac1{17}(\delta_{ij},3-\delta_{ij},3-\delta_{ij},11+\delta_{ij}).
$$
**Theorem.** This fixed table is local if and only if \(n\le13\). It belongs to each of the finite-dimensional quantum, spatial quantum, closure of finite-dimensional quantum, and commuting-operator quantum sets if and only if \(n\le13\). Here quantum measurements may be arbitrary binary POVMs; the commuting model requires only cross-party commutation. The result is specific to this fixed family, not an optimization over arbitrary nonsynchronous correlations.

Gazi et al. [1], Table 2, Proposition 1 and Corollary 2, established local attainment through 13 and exclusion from 18 in v1, leaving 14–17 unresolved. Chaturvedi and Pawłowski [2], Supplement S5.1 (S44), established an exact-zero-face inequality which on the fixed table is \((n+2)/17\le1\) for \(n\ge2\), excluding 16 and above. Thus the additional exclusions here relative to [2] are 14 and 15; attainment is inherited from [1]. Related information-causality work [3] concerns a different operational witness. No absolute priority or minimum dimension claim is made.

## Operator proof

Let \(P_i,Q_j\) be positive contractions on a complex Hilbert space, with \(P_iQ_j=Q_jP_i\) for every \(i,j\). The outcomes are represented by these effects and their complements. Set
$$
 A=\frac1n\sum_iP_i,\quad B=\frac1n\sum_iQ_i,\quad C=\frac1n\sum_iP_iQ_i.
$$
Then \(A,B\) commute and \(0\le C\le A,B\): each \(P_iQ_i\) is positive and dominated by both effects. Similarly \(D_1=I-A-B+C\) is the average of the positive commuting products \((I-P_i)(I-Q_i)\), and \(0\le D_1\le I-A,I-B\).

**Harmonic upper bound.** For commuting positive contractions \(A,B\) and \(0\le C\le A,B\), define \(h(x,y)=2xy/(x+y)\), with value zero at \((0,0)\). Use the joint spectral measure to define bounded Borel multipliers \(B/(A+B)\) and \(A/(A+B)\), both assigned the value \(1/2\) on the joint kernel. These are bounded between 0 and 1 and sum to the identity. For any vector \(v\), let their respective images be \(v_1,v_2\). Then
$$
\begin{aligned}
\langle v,Cv\rangle
&=\|C^{1/2}(v_1+v_2)\|^2\\
&\le2\langle v_1,Cv_1\rangle+2\langle v_2,Cv_2\rangle\\
&\le2\langle v_1,Av_1\rangle+2\langle v_2,Bv_2\rangle
=\langle v,h(A,B)v\rangle .
\end{aligned}
$$
The final equality follows pointwise from \(2xy^2/(x+y)^2+2yx^2/(x+y)^2=2xy/(x+y)\); all terms vanish on the joint kernel. Thus \(C\le h(A,B)\). Applying the same argument to \(D_1,I-A,I-B\) gives \(C\le A+B-I+h(I-A,I-B)\). This is standard variational parallel-sum reasoning [4], with the argument supplied here.

**Affine witness.** For \(0\le t\le1\) put
$$
k=2t(1-t),\quad M=t^2+(1-t)^2,\quad \lambda=(1-t)^2/M.
$$
The convex combination \(H=\lambda h(A,B)+(1-\lambda)(A+B-I+h(I-A,I-B))\) dominates \(C\). We prove \(AB+t^2(I-A-B)-kH\ge0\) by joint spectral calculus. For \(x,y\in[0,1]\) put \(s=x+y,\ p=xy\). At \(s=0,2\) the spectral expression is respectively \(t^2,(1-t)^2\). For \(0<s<2\) it is
$$
g(s,p)=p+t^2(1-s)-k\left[\frac{2\lambda p}{s}+(1-\lambda)\left(s-1+\frac{2(1-s+p)}{2-s}\right)\right].
$$
For fixed \(s\), \(g\) is affine in \(p\) on \(\max(0,s-1)\le p\le s^2/4\). At \(p=s^2/4\) its value is \((s/2-t)^2\). For the lower endpoints:
$$
\begin{aligned}
g(s,0)&=(1-s)\left[t^2-k(1-\lambda)\frac{s}{2-s}\right], &&0<s\le1,\\
g(s,s-1)&=(s-1)\left[1-t^2-k(2\lambda/s+1-\lambda)\right], &&1\le s<2.
\end{aligned}
$$
Both are nonnegative: \(s/(2-s)\le1\) in the first range, \(2\lambda/s+1-\lambda\le1+\lambda\) in the second, and
$$
t^2-k(1-\lambda)=\frac{t^2(1-2t)^2}{M},\quad
1-t^2-k(1+\lambda)=\frac{(1-t)^2(1-2t)^2}{M}.
$$
Hence \(g\ge0\) everywhere on the joint spectrum. Adding \(k(H-C)\ge0\) proves the operator inequality
$$
L_t=AB+t^2(I-A-B)-2t(1-t)C\ge0.
$$
In a normalized positive state write \(a=\langle A\rangle,b=\langle B\rangle,d=\langle C\rangle,r=\langle AB\rangle,w=1-a-b+2d\). Positivity gives \(w=d+\langle D_1\rangle\ge d\ge0\). The operator inequality holds in every state, including arbitrary (not necessarily normal) states on the generated unital C*-algebra, either by positivity or its GNS vector representation. Thus \(r+t^2w-2td\ge0\) for every \(t\in[0,1]\). Taking \(t=d/w\) if \(w>0\) and using \(d=0\) if \(w=0\), gives \(d^2\le rw\).

These are table functionals: \(r\) is the uniform independent-input mean of \(p(00|i,j)\), \(d\) is the matched-input mean of \(p(00|i,i)\), and \(w\) is the matched-input mean of \(p(00|i,i)+p(11|i,i)\). No synchrony or exact-zero hypothesis is needed for this inequality.

## Exact exclusion and model closure

For \(p_n^\star\), \(a=b=3/17,d=1/17,r=1/(17n),w=13/17\). Hence
$$
d^2-rw=\frac{n-13}{289n}.
$$
At the fixed rational \(t=1/13\) the affine witness equals
$$
r+\frac{w}{169}-\frac{2d}{13}=\frac{13-n}{221n}.
$$
It is strictly negative for every \(n\ge14\), contrary to the operator proof. The witness is a finite linear combination of the probability entries, so its nonnegative halfspace is closed in the finite table topology. Every finite-dimensional or spatial quantum correlation is represented by commuting effects on a tensor product; consequently the witness excludes these and their limits as well. In particular the approximately finite-dimensional model is covered without assuming that the approximating tables have off-diagonal zeros.

An equivalent integer-coefficient witness is obtained by defining \(S=\sum_{i,j}p(00|i,j), D=\sum_i p(00|i,i), W=\sum_i p(11|i,i)\):
$$
G_n(p)=169S+n(W-25D)=169n^2(r+w/169-2d/13)\ge0 .
$$
For the fixed table \(G_n(p_n^\star)=13n(13-n)/17\). This is the exact frozen formal-candidate witness, not a new formal-verification claim.

## Attainment

For \(1\le n\le13\), take a uniform shared random variable \(K\in\{0,\ldots,16\}\). Alice outputs 0 exactly on \(\{i,13,14\}\); Bob outputs 0 exactly on \(\{j,15,16\}\). Each set has size 3 and the intersection has size \(\delta_{ij}\); counting both complements gives precisely the four probabilities in the theorem. This is local. Equivalently, the normalized vector \(17^{-1/2}\sum_{k=0}^{16}e_k\otimes e_k\) with local diagonal projections onto those sets is an explicit finite-dimensional spatial realization. All stated models therefore attain the table for these \(n\). This proves the equivalence in every listed model.

## Measurement-convention comparison

The sequential bound in [2] is stated for cross-commuting projectors. Binary commuting effects admit a joint dilation preserving their original probability table: for any positive contraction \(E\),
$$
\mathsf D(E)=\begin{pmatrix}E&\sqrt{E(I-E)}\\ \sqrt{E(I-E)}&I-E\end{pmatrix}
$$
is a self-adjoint projection by block multiplication and functional calculus. Use two separate auxiliary qubits on the original Hilbert space, the first for every Alice effect and the second for every Bob effect. Cross-party block entries commute because the original cross-party effects commute; therefore all lifted cross-party projectors commute. Compressing their products to the two zero auxiliary coordinates gives the original products, including complements, because the two coordinates are independent. The normalized lifted vector reproduces all probabilities. For arbitrary states use GNS first. This justifies comparison of the exact-zero-face projector result to the commuting-effect formulation; the affine witness proved above does not depend on that face.

## Reproducibility and status

Run the included dependency-free BigInt script with `node verify.cjs`. It checks the scalar polynomial endpoint identities by exact coefficient arithmetic, the explicit shared-randomness witness for every \(1\le n\le13\) and all settings/outcomes, endpoint arithmetic and deliberate negative controls. The complete universal argument is the manuscript itself; finite checks are not substitutes for operator or closure proofs.

Historical falsIF.ai native dual-kernel observations of core targets (run 47774666857, archived receipts 16040570845 and 16041325801) were unsigned, observation-only and not a full R2 certificate. The full ten-target R2 formal candidate remains independently unadmitted, uncompiled and unreleased. No new native execution or Governor disposition is asserted by this public note; formal certification and external review remain outstanding. No restricted source data, third-party code or private native artifacts are redistributed. This is an owner-authorized public research disclosure, not an automatic scientific release by falsIF.ai.

## References

1. R. Gazi, B. Chatterjee, J. Karmakar, R. K. Patra, M. Banik, A. D. Bhowmik, *An Unbounded Separation of Almost-Quantum and Commuting-Operator Correlations in Zero-Error Communication*, [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1), 30 October 2026.
2. A. Chaturvedi and M. Pawłowski, *Information Causality Defeats Every Finite NPA Level*, [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), 16 November 2026, Supplement S5.1.
3. A. D. Bhowmik and M. Banik, [arXiv:2610.41444v1](https://arxiv.org/abs/2610.41444v1), related information-causality work.
4. Z. Tarcsay, *On the parallel sum of positive operators, forms, and functionals*, Acta Math. Hungar. 147, 408–426 (2015).
