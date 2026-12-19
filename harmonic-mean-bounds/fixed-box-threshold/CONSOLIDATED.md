# Fixed Gazi equality-box threshold — consolidated research record

Zach Sparks — falsIF.ai — 19 December 2026

This consolidation preserves the original conventional proof and executable supplements without altering their mathematical claims. Original note dated 10 December; pinned public commit [6c48867](https://github.com/zpsparks2026/falsifai-quantum-correlations/commit/6c48867e242843759e74fc481d4657c69e2dc2da) dated 11 December. GPT-6.2 assisted derivations, manuscript preparation and exact computational checks under Zach Sparks's direction.

**Catalogue disposition:** [N23](https://openquantumproblems.com/p/N23), Claimed solved, listed 17 December 2026 after the catalogue maintainer's AI-assisted literature review and replay. [Issue #141 disposition](https://github.com/jpbruneton/open_quantum_problems/issues/141#issuecomment-7814370184) and [dated review report](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-17-literature-update.md). The maintainer reports following the full operator proof without finding a gap, symbolic scalar checks, an independent check of local attainment, numerical tests and independent word-reduction replay of the exact Q2 exclusion. The later noise and one-sided relaxation supplements were not audited in that review. The catalogue does not claim external peer review, a Lean badge or independent external assessment. Full claim-matched native Lean/Nanoda certification and Governor release remain outstanding. No new result, additional record, formal certificate or stronger review status is claimed by this consolidation.

## Reading guide

1. Original fixed-family all-model theorem (13/14 threshold), proof, references and reproducibility. Its historical verification-status text is retained; the December 17 catalogue review above updates the public status.
2. Full integer-word NPA classification: Q1 feasible, Q2 excludes at 14 (maintainer replayed exclusion).
3. Full Q2 affine noise radius 1/4433 and standalone exact verifier (author-side, not maintainer-audited).
4. One-sided partial-word 14/15 threshold and smaller rational primal certificate (author-side, not maintainer-audited).

The original `verify.cjs` and its recorded output are in this same directory, unchanged from the frozen source. Code blocks in the supplementary sections retain their original file names and instructions. All sections reproduce our own previously public contributions; cited external works are linked, not redistributed. Stable source for review; this is not a journal or arXiv submission, a GitHub tagged release, or a protected merge.

---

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


---

Original public source: [December 16 supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1#issuecomment-7780007574). The following is the original author-side text, preserved verbatim for provenance.

## R10 — Exact full integer-word NPA level: Q1 feasible, Q2 excludes (December 16, 2026)

Zach Sparks / falsIF.ai; GPT-6.2-assisted author-side exact computational proof. This supersedes the same-day Q4 and Q3 sufficient exclusion certificates for the fixed Gazi equality box. **For n>=14, the first infeasible full integer word-length NPA level is Q2** (words of length <=2, moments through length four). This is not a statement about intervening partial-word relaxations, general quantum membership, native/kernel certification, independent verification or a separate numerical membership record.

**Q1 feasibility for all n.** Use normalized real Gram matrix (scaled by 17)
```
17      3 e^T     3 e^T
3 e     I+2 J     I
3 e     I         I+2 J
```
with e the all-ones vector and J=ee^T. Rows are 1, A_i, B_j. Its diagonal and cross entries give the required single marginals 3/17 and p(00|i,j)=delta_ij/17. For real coefficients c,a,b, write U=sum(a+b), V=sum(a-b). The scaled quadratic form equals
17(c+3U/17)^2 + ||a+b||² + (8/17)U² + V² >=0.
Thus all full Q1 relations are satisfied, including complements via I-A_i and I-B_j. The given probabilities are valid. This holds for any positive n. At n<=13 actual local attainment is inherited from Gazi et al., so all levels are feasible there.

**Q2 exact infeasibility at n=14.** Suppose a normalized Q2 moment matrix exists on words length <=2 in the self-adjoint projectors A_i,B_j, with cross-party commutation and local idempotency. Average over simultaneous input permutations, party swap, and complex conjugation (real part). These preserve PSD, fixed table, and the word relations. Thus moments are real, invariant under global renaming, party swap, and adjoint reversal. For each off-diagonal A_i B_j the squared norm equals the given zero joint probability. PSD forces its entire row/column to vanish. The full 589-word basis reduces to 407 other words after 182 nulls. The word products have 15 fixed orbits (including zero orbits obtained by null columns) and nine remaining free orbits. We make no assumption on the free moments beyond their existence; a positive linear combination of ten squared degree-two test polynomials below has zero coefficients on every free orbit. Its remaining fixed value is exactly
-31932157261123920387633727392209371576700464 / 17.
This is strictly negative, contradicting PSD. The ten positive integer weights and ten integer vectors are explicit below. Restriction to 14 settings proves exclusion for every larger n. No optimization or floating SDP feasibility tolerance is used in this verification.

Discovery: symmetry-reduced floating eigenvector cuts and LP, integer-rounded vectors, exact rational reconstruction of the positive dual weights. The first aggregate-only degree-two ansatz produced slack 1169/2600 and did not prove exclusion. The full word search did. The proof is the following independently reimplemented exact integer replay, not the numerical discovery. No assertion of minimum partial-word relaxation or absolute novelty; Gazi arXiv:2610.41448v1 and Chaturvedi–Pawłowski arXiv:2611.21371v1 are inherited comparison sources. The pinned unrestricted affine operator proof PR1 remains the global/noisy certificate.

**Executable certificate (Python 3 standard library only).** The compressed bytes are merely a lossless encoding of 4070 signed little-endian 16-bit integers; the explicit SHA-256 is checked before unpacking. Row order defined in code; zero-column and canonical-word reductions verified independently of the floating search.
```python
import base64,zlib,struct,hashlib,itertools as it
from fractions import Fraction
n=14
raw=zlib.decompress(base64.b64decode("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"))
assert hashlib.sha256(raw).hexdigest()=="686c8826d601ebf9da3c944ef6e0a068da012e67292a00c337ff71e5265c2150"
u=struct.unpack("<4070h",raw);V=[u[i:i+407] for i in range(0,len(u),407)]
W=[3896303179750350243966646455686194636773,1064090673039072425735317709746562470820,1138162622892551352889767768858076907440,13833800772460190732408868124074709321596,3624637068736833290132302354881737307772,39841925269283533901433336521148392888018,61164492458846059890642290783114632481436,27340522439150945480563275227231381141528,15868723808107773776240888969518299944560,36825653249985022674867283259111642874388]
assert len(V)==len(W)==10 and all(w>0 for w in W)
def key(word):
 out=[]
 for swap,rev in it.product([0,1],repeat=2):
  w=word[::-1] if rev else word
  seq=[]
  for party in [swap,1-swap]:
   p=[j for b,j in w if b==party]
   seq.append(tuple(j for k,j in enumerate(p) if k==0 or p[k-1]!=j))
  rename={};out.append(tuple(tuple(rename.setdefault(j,len(rename)) for j in p) for p in seq))
 return min(out)
I=();A=[((0,i),) for i in range(n)];B=[((1,i),) for i in range(n)]
AA=[A[i]+A[j] for i in range(n) for j in range(n) if i!=j];BB=[B[i]+B[j] for i in range(n) for j in range(n) if i!=j]
AB=[A[i]+B[i] for i in range(n)];Z=[A[i]+B[j] for i in range(n) for j in range(n) if i!=j]
words=[I]+A+B+AA+BB+AB;allwords=words+Z
assert len(words)==407 and len(allwords)==589
assert all(len(v)==len(words) for v in V)
fixed={key(I):17,key(A[0]):3,key(AB[0]):1}
for z in Z:
 for u in allwords:
  k=key(z[::-1]+u);assert fixed.get(k,0)==0;fixed[k]=0
keys=[[key(u[::-1]+v) for v in words] for u in words]
free=set(k for row in keys for k in row)-fixed.keys();assert len(free)==9
def row(v):
 d={}
 for i,a in enumerate(v):
  if not a:continue
  for j,b in enumerate(v):
   if not b:continue
   k=keys[i][j];d[k]=d.get(k,0)+a*b
 return d
R=[row(v) for v in V];summed={}
for w,r in zip(W,R):
 for k,v in r.items():summed[k]=summed.get(k,0)+w*v
assert all(summed.get(k,0)==0 for k in free)
num=sum(summed.get(k,0)*v for k,v in fixed.items())
assert num==-31932157261123920387633727392209371576700464
norm=sum(w*sum(t*t for t in v) for w,v in zip(W,V))
gap=Fraction(-num,17*norm)
assert gap==Fraction(3991519657640490048454215924026171447087558,66639254749897359395580691549636994323046771567)
assert any(R[0].get(k,0)!=0 for k in free)
assert sum(summed.get(k,0)*(3 if k==key(AB[0]) else v) for k,v in fixed.items())!=num
print("vectors",len(V),"basis",len(words),"null columns",len(Z),"fixed orbit count",len(fixed),"free orbits",len(free))
print("free residuals all zero; all weights positive; controls: 2")
print("negative numerator",num)
print("positive normalized gap",gap)
```
Actual author-side integer replay with the same unpacked vector bytes:
```text
sha256 686c8826d601ebf9da3c944ef6e0a068da012e67292a00c337ff71e5265c2150
vectors 10 basis 407 null columns 182 fixed orbit count 15 free orbits 9
free residuals all zero; all weights positive; controls: 2
negative numerator -31932157261123920387633727392209371576700464
positive normalized gap 3991519657640490048454215924026171447087558/66639254749897359395580691549636994323046771567
```

No native run, independent admission, Lean/Nanoda, Governor release, independent referee verification, or accepted catalogue listing claimed. No new NSF membership record count. The exact threshold was already submitted in external issue #141.

---

Original public source: [December 16 supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1#issuecomment-7785136654). The following is the original author-side text, preserved verbatim for provenance.

## Full-face affine Q2 certificate: >921-fold noise-radius strengthening (2026-12-16)

Zach Sparks — falsIF.ai; GPT-6.2-assisted author-side discovery and exact replay. No third-party or native/kernel certification. Supplement to the fixed Gazi threshold, not a second catalogue record. Prior exact-face and noisy certificate: #issuecomment-7783074299. The earlier radius 1/4084441 required bounding formerly null moments by Cauchy–Schwarz. Here we cancel all unobserved moment classes exactly, without zero or small-moment assumptions. The classical-distance direction considered at intake was already resolved by PR6, so it was not duplicated.

**Theorem.** In the full projector-word NPA Q2 convention (all words of length at most two, moments through degree four), for any n>=14 and any binary probability table q with max-context TV distance <=1/4433 from the fixed Gazi table p*, q is infeasible. No symmetry assumption on q. This is a sufficient radius, not an optimum, not a new membership endpoint. The same conclusion holds at every distance strictly below the exact rational R given below.

**Finite certificate and transfer.** Restrict to 14 settings, average feasible moment matrices over simultaneous setting permutations and party exchange, and take their real part (complex conjugation preserves feasibility). The result is still PSD and normalized, respects projector idempotence and cross-party commutation, and has a table no farther from the invariant p*. Use word pairs of reduced local strings of total length <=2, including the empty word, both local singletons, both local ordered unequal pairs, and ALL 196 cross-party words (589 total). The moment for u* v is determined by reversal of u, concatenation in each party, deletion of adjacent repeated labels, and its orbit under common relabeling, party exchange, and adjoint. A pairwise equality mask of the combined labels, together with the lengths of the two local strings, characterizes common relabeling exactly. Minimize that key over exchange and reversal. These are legitimate equalities in the real symmetrized moment functional; no within-party commutation is imposed. Enumerating 589^2 word pairs gives 24 orbits. Four are observed: empty=1, singleton=a (common zero marginal), matched AB=d, unmatched AB=z. All other 20 remain free, even away from the zero face.

The 19 positive integer weighted real polynomials specified in the following companion reproducibility comment give a sum of PSD quadratic forms. Exact integer expansion cancels **all twenty** unknown coefficients. Thus every symmetrized Q2 table satisfies C+A*a+D*d+Z*z>=0, where
C=73507363117770616691370490326354983148230688112640,
A=-141878710659345214060172100178833392423500372274304,
D=-870339913207949930693375347853384483441204949705216,
Z=12155770981719479628329017201865614299840329035736832.

At p* the value is -G, G=46350872183885089120593312841849947191784368613248/17. Put y=a-3/17, x=d-1/17 and z=unmatched 00. For max-context TV<=e, the matched event {01,10} gives x>=y-e/2; the same unmatched event gives y>=z-e/2; unmatched event {00} gives z<=e. Since A,D<0 and Z+A+D>0, the perturbation satisfies
A*y+D*x+Z*z <= (A+D)*y+Z*z-D*e/2 <= (A+D+Z)*z-(A+2D)*e/2 <= (Z+A/2)*e.
This also proves the exact affine Lipschitz slope is attainable in the ambient nonsignalling table space for sufficiently small e: y=e/2,x=0,z=e. No claim that this perturbation is Q2 feasible.

The open exclusion radius is therefore
R=G/(Z+A/2)=724232377873204517509270513153905424871630759582/3210033400759792490032528587190552488463841256924915 (~0.000225615215624169).
At the closed rational radius 1/4433<R, the strict positive contradiction margin is 31278742535880709508326247725456639494265619333824/75361. Relative to the prior sufficient Q2 radius 1/4084441, this is 4084441/4433 >921 times larger. At 1/4432 the particular sufficient affine estimate fails; that is not a feasibility proof. The restriction argument handles every n>=14, including nonsymmetric perturbations.

Discovery: numerical LP eigenvector cuts in eight structured parity/label-pattern blocks, including previously discarded cross-party words. These blocks need NOT exhaust the representation for a dual certificate to be valid. Rational linear solving generated positive integer square weights. Probes 1/100000, 1/10000 and 1/5000 produced exact certificates (closed radii 1/17401, 1/8698 and 1/4433). Probe 1/3500 did not produce a negative dual in 30 cut rounds; no conclusion about feasibility/optimality. The final proof rests solely on the displayed exact SOS and TV transfer, not the LP. Separate exact Python replay used equality-bitmask orbit keys (discovery used first-occurrence relabeling), checked 1,429,572 weighted products for the final 19 squares, 20 zero unknown coefficients, and 19/19 drop-one-square controls. Native full-project admission, Lean/Nanoda, external catalogue review and Governor scope remain pending. No new expenditure or architecture change.

---

Original public source: [December 16 supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1#issuecomment-7785157855). The following is the original author-side text, preserved verbatim for provenance.

### Exact reproducibility supplement to [full-face affine Q2 theorem](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1#issuecomment-7785136654)
Save the JSON as `cert_1_5000.json` and the Python as `verify_affine.py` in the same directory. Run `python verify_affine.py` (standard library only; no external inputs). Every positive integer weight is stored as a decimal string. JSON whitespace here is compacted from the executed local input; values and order are preserved. The mathematical proof uses exact arithmetic; the final float is display only. Executed local source SHA256 fc82d5987059d14e68353c438b25c5aa23eceffbcb7f758bcbe8bfd7b8c7e453; original formatted local input b74c795327bdeca7a2d9d1d1e4097f0a0de64cea892ed78b5a9d175548e308fb; output 66f8737f76b76f9e771629ef30df0f55aa1e219d23899a26bbb7a180e91d4c1a. Author-side verification, not native or third-party certification.

```json
{
  "n": 14,
  "rows": [
    ["V-", [0,0,0,1], "4788145685935358348348247171342301138528233564441"],
    ["T+", [512,-144,9,-141,0], "62559344952985453414561331613115866744067952"],
    ["V+", [256,-31,4,-512,0], "785866698542081662783659184425732534878779508"],
    ["V-", [16,-1,-1,5], "134437723770383633964959782235670512734343211530"],
    ["V-", [8,-2,1,-5], "21810052533128914369346274580066084327394650228"],
    ["T+", [1024,-249,14,-446,403], "1700632454729619120588830664534094669627728"],
    ["T+", [2048,-722,46,-375,-98], "5077584232666829099147342216813527317862752"],
    ["V+", [63,-4,-4,-128,5], "280494814610453939539522521389788845751289124"],
    ["V+", [253,-16,-14,-512,20], "882673242149977708145437321374286150670866380"],
    ["V+", [86,0,-21,-140,-256], "105179500952890882476783038125014040073609928"],
    ["V-", [8,-1,0,3], "463640173391413851290836233041460304683230777199"],
    ["P+", [13,-64], "67634709525966783032070200514377752852469531988"],
    ["T+", [1024,-308,19,-287,45], "32451278648522587713816716060373296395066416"],
    ["V+", [16,-2,0,-32,5], "104706168848101885675707609282981947958226832100"],
    ["V+", [126,-15,4,-256,43], "1180680130458499297167731519223566127978500160"],
    ["V+", [16,-1,-2,-32,-12], "14811415267646942206981390621400929460697840580"],
    ["V-", [64,-12,14,-35], "645307312534118904683101636317773349322745769"],
    ["V-", [64,-7,0,11], "1542172181770064110970133430965341960037600873"],
    ["K-", [13,-64], "91350776502604486173185725370068653203335471776"]
  ],
  "observables": [
    "73507363117770616691370490326354983148230688112640",
    "-141878710659345214060172100178833392423500372274304",
    "-870339913207949930693375347853384483441204949705216",
    "12155770981719479628329017201865614299840329035736832"
  ],
  "free_residuals": [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  "probe": "1/5000"
}
```

```python
from itertools import product, combinations
from collections import Counter
from fractions import Fraction as F
from pathlib import Path
import json
from functools import lru_cache
n=14
I=((),())
# Pair of reduced party words, independent of discovery's relabeling method.
W=[I]+[((i,),()) for i in range(n)]+[((),(i,)) for i in range(n)]+[((i,j),()) for i in range(n) for j in range(n) if i!=j]+[((),(i,j)) for i in range(n) for j in range(n) if i!=j]+[((i,),(j,)) for i in range(n) for j in range(n)]
assert len(W)==len(set(W))==589

def reduce(s):
    r=[]
    for i in s:
        if not r or r[-1]!=i:r.append(i)
    return tuple(r)
def mul(u,v):return tuple(reduce(x[::-1]+y) for x,y in zip(u,v))
@lru_cache(None)
def orbit(w):
    def mask(a,b):
        z=a+b
        return len(a),len(b),sum((z[i]==z[j])<<k for k,(i,j) in enumerate(combinations(range(len(z)),2)))
    a,b=w
    return min(mask(a,b),mask(b,a),mask(a[::-1],b[::-1]),mask(b[::-1],a[::-1]))
obs=[orbit(w) for w in [I,((0,),()),((0,),(0,)),((0,),(1,))]]
# Enumerate all possible orbits, not just the formerly zero face.
orb={(u,v):orbit(mul(u,v)) for u,v in product(W,repeat=2)}
allkeys=set(orb.values())
assert len(allkeys)==24 and len(set(obs))==4
alpha=lambda i: int(i==0)-int(i==1)
beta={(0,1):1,(1,0):1,(2,3):1,(3,2):1,(0,2):-1,(2,0):-1,(1,3):-1,(3,1):-1}
gamma={(0,1):1,(1,2):1,(2,0):1,(1,0):-1,(2,1):-1,(0,2):-1}

def coordinates(kind,w):
    a,b=w;s=1 if kind[1]=='+' else -1
    L=int(len(a)==1 and not b);R=int(len(b)==1 and not a)
    LL=int(len(a)==2 and not b);RR=int(len(b)==2 and not a)
    D=int(len(a)==len(b)==1 and a==b);Z=int(len(a)==len(b)==1 and a!=b)
    if kind[0]=='T':
        q=[L+s*R,LL+s*RR]
        return [int(w==I)]+q+[D,Z] if s==1 else q
    if kind[0]=='V':
        q=[(alpha(a[0]) if L else 0)+s*(alpha(b[0]) if R else 0)]
        q += [(alpha(a[j]) if LL else 0)+s*(alpha(b[j]) if RR else 0) for j in (0,1)]
        z=alpha(a[0])+s*alpha(b[0]) if Z else 0
        return q+[alpha(a[0]) if D else 0,z] if s==1 else q+[z]
    f=beta if kind[0]=='P' else gamma
    q=[(f.get(a,0) if LL else 0)+s*(f.get(b,0) if RR else 0)]
    return q+[f.get((a[0],b[0]),0) if Z else 0] if kind in ('P+','K-') else q

def replay(path):
    data=json.loads(Path(path).read_text()); rows=data['rows'];total=Counter();parts=[];terms=0
    for k,v,h in rows:
        h=int(h);assert h>0
        p={}
        for w in W:
            c=coordinates(k,w);assert len(c)==len(v)
            value=sum(x*y for x,y in zip(c,v))
            if value:p[w]=value
        C=Counter()
        for (u,a),(v,b) in product(p.items(),repeat=2):
            C[orb[u,v]]+=h*a*b;terms+=1
        total.update(C);parts.append(C)
    assert set(total)<=allkeys
    assert all(total[k]==0 for k in allkeys-set(obs))
    c,a,d,z=[total[k] for k in obs]
    assert [str(v) for v in (c,a,d,z)]==data['observables']
    assert a<0 and d<0 and z+a+d>0
    gap=-(F(c)+F(3*a+d,17));slope=z+F(a,2);radius=gap/slope
    assert gap>0 and slope>0
    # Each removed square must break cancellation or change fixed coefficients.
    bad=sum(any(C[k] for k in allkeys-set(obs)) for C in parts)
    assert bad>0
    m=radius.denominator//radius.numerator+1
    assert gap-slope/F(m)>0 and gap-slope/F(m-1)<=0
    print(path,'squares',len(rows),'products',terms,'all orbits',len(allkeys),'free residuals',len(allkeys-set(obs)),'drop controls',bad)
    print('coefficients',c,a,d,z)
    print('radius (open)',radius,'closed 1/'+str(m),'margin',gap-slope/F(m),'improvement vs old closed radius',float(F(4084441,m)))
    return radius,m
if __name__=='__main__':
    for p in ('cert_1_5000.json',):
        replay(p)
```

Actual output:
```
cert_1_5000.json squares 19 products 1429572 all orbits 24 free residuals 20 drop controls 19
coefficients 73507363117770616691370490326354983148230688112640 -141878710659345214060172100178833392423500372274304 -870339913207949930693375347853384483441204949705216 12155770981719479628329017201865614299840329035736832
radius (open) 724232377873204517509270513153905424871630759582/3210033400759792490032528587190552488463841256924915 closed 1/4433 margin 31278742535880709508326247725456639494265619333824/75361 improvement vs old closed radius 921.3717572749831
```

---

Original public source: [December 16 supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1#issuecomment-7786632655). The following is the original author-side text, preserved verbatim for provenance.

## R10 — Exact asymmetric partial-word NPA threshold, 14/15 inputs (December 16, 2026)

Zach Sparks / falsIF.ai, GPT-6.2-assisted author-side discovery and exact proof replay. Supplement to the existing fixed-box result; not another numerical quantum-membership record or a claim of third-party, native or kernel certification.

**Theorem.** Define the one-sided relaxation by the binary projector word set W={1,A_i,B_i,A_i A_j (i≠j),A_i B_j (all i,j)}, with positive semidefinite normalized Gram matrix, self-adjoint idempotent generators and cross-party commutation in moment identities. Complements are 1−A_i and 1−B_i, and no same-party commutation is imposed. This is the explicitly specified 1+AB+AA partial-word relaxation, not full Q2. For the Gazi et al. fixed equality box (both zero marginals 3/17, matched 00=1/17, unmatched 00=0), it is feasible iff n≤14 for positive integer n. The same is true with Bob rather than Alice extended.

Prior art: Gazi et al. arXiv:2610.41448v1, Oct 30 2026, already prove 1+AB feasibility for every n; we do not claim that result. The previously disclosed full Q2 exclusion at 14 and quantum/local threshold 13 remain unchanged. Targeted searches did not reveal this exact one-sided endpoint; no exhaustive priority claim.

Proof: restrict or simultaneously permute labels (do NOT average over party exchange, which changes the word set). Average a feasible Gram matrix over permutations and conjugation; real symmetric PSD and all identities remain. Represent words as pairs of local strings; reduce adjacent duplicates within each party, and compute u* v by reversing u locally then concatenating. An orbit is determined exactly by both string lengths and equality pattern of the concatenated labels, up to simultaneous reversal of both strings. Off-diagonal A_i B_j vectors have zero squared norm, so their full columns vanish. In the remaining basis [1,A,B,AA,matched AB], the four observed orbit values, scaled by 17, are 17,3,3,1 respectively (the two marginals are different orbit keys). All other fixed orbit values are zero by null columns. There are exactly ten free orbits at n=14,15, enumerated by the verifier. For feasibility at 14, assign the ten rational values shown below to the scaled moments; the resulting 225×225 integer block (scale 100000) has all 225 leading principal determinants strictly positive by exact fraction-free elimination. Append 182 zero columns and divide by 1700000. The complete matrix respects all word equalities and observed probabilities; expanding complementary words as linear combinations preserves PSD and all binary projective identities. Restrict settings to obtain every smaller n. At 15, 11 positive weighted polynomial squares on the 256 nonnull words cancel all ten unknown coefficients, leaving scaled numerator -20576016485494970177414680, impossible for PSD. Restriction then excludes every larger n. Party relabeling gives the BB counterpart. No conclusion about arbitrary other partial word sets. The negative numerator uses moments scaled by 17; the normalized gap is 514400412137374254435367/1529478810041910018840335471.

The following exact standard-library reproduction independently uses equality-bitmask keys rather than the discovery first-occurrence key. No floating point or solver needed. The n=14 elimination pivots are the leading principal minors by the Bareiss identity; positivity is Sylvester's criterion. Exact divisions are asserted.

```python
from itertools import combinations, product
from collections import Counter
from fractions import Fraction
from hashlib import sha256
D=100000
values=[176685,148199,5215,134890,-5371,131324,117868,121317,117392,104412]
reps=[((),(0,1)),((0,1),()),((0,1),(0,1)),((0,1,0),()),((0,1,0),(0,)),((0,1,0,1),()),((0,1,0,2),()),((0,1,2),()),((0,1,2,0),()),((0,1,2,3),())]
rows=[('V',[0,1,0,0,-1],6204870618120040129330620),('P',[1],15984293975384177315383875),('K',[1],21549196322369779788147150),('V',[13,2,-2,0,-16],339741485248168873841790),('V',[405,75,-60,11,-512],1056929052225657723840),('T',[2048,-672,-159,43,-688],3631654749076448928),('V',[25,35,-1,-3,-64],33228186147261727394430),('T',[256,-100,-21,7,-69],278478036515795131892),('T',[512,-200,-42,13,-138],256754253036383069234),('V',[24,7,-2,-1,-32],182583968257264305186000),('V',[188,57,-19,-7,-256],2133268379524880699850)]
def orbit(a,b):
 def mask(a,b):
  s=a+b
  return len(a),len(b),sum(1<<k for k,(i,j) in enumerate(combinations(range(len(s)),2)) if s[i]==s[j])
 return min(mask(a,b),mask(a[::-1],b[::-1]))
def red(s):
 t=[]
 for x in s:
  if not t or t[-1]!=x:t.append(x)
 return tuple(t)
def key(u,v):return orbit(*(red(a[::-1]+b) for a,b in zip(u,v)))
def basis(n):
 I=((),());A=[((i,),()) for i in range(n)];B=[((),(i,)) for i in range(n)]
 AA=[((i,j),()) for i,j in product(range(n),repeat=2) if i!=j]
 C=[((i,),(i,)) for i in range(n)]
 Z=[((i,),(j,)) for i,j in product(range(n),repeat=2) if i!=j]
 W=[I]+A+B+AA+C;allW=W+Z
 assert len(set(allW))==len(allW)==1+3*n+2*n*(n-1)
 F={orbit((),()):17,orbit((0,),()):3,orbit((),(0,)):3,orbit((0,),(0,)):1}
 for z in Z:
  for w in allW:
   k=key(z,w);assert F.get(k,0)==0;F[k]=0
 K=[[key(u,v) for v in W] for u in W]
 U={key(u,v) for u in allW for v in allW}-F.keys()
 assert U=={orbit(*p) for p in reps}
 assert all(K[i][j]==K[j][i] for i in range(len(W)) for j in range(len(W)))
 return W,Z,K,F,U
def pd(G):
 M=[r[:] for r in G];prev=1;out=[]
 for k in range(len(M)):
  p=M[k][k]
  if p<=0:return False,out
  out.append(p)
  for i in range(k+1,len(M)):
   for j in range(i,len(M)):
    q,r=divmod(p*M[i][j]-M[k][i]*M[k][j],prev)
    assert r==0
    M[i][j]=M[j][i]=q
  prev=p
 return True,out
W,Z,K,F,U=basis(14);assign={orbit(*p):v for p,v in zip(reps,values)}
G=[[F[k]*D if k in F else assign[k] for k in r] for r in K]
ok,pivots=pd(G);assert ok and len(pivots)==225
digest=sha256('\n'.join(map(str,pivots)).encode()).hexdigest()
assert digest=='e34c0e3d59e96ad923e4aab1455a4d0145fd36a9d0f56e65318566da51796d19'
bad=[r[:4] for r in G[:4]];bad[1][2]=bad[2][1]=4*D;assert not pd(bad)[0]
print('n14',len(W),'positive pivots',len(pivots),'null',len(Z),'free',len(U),'pairs',(len(W)+len(Z))**2,'pivot_sha256',digest)
W,Z,K,F,U=basis(15)
alpha=lambda i:int(i==0)-int(i==1)
beta={(0,1):1,(1,0):1,(2,3):1,(3,2):1,(0,2):-1,(2,0):-1,(1,3):-1,(3,1):-1}
gamma={(0,1):1,(1,2):1,(2,0):1,(1,0):-1,(2,1):-1,(0,2):-1}
def coords(w,t):
 a,b=w;A=len(a)==1 and not b;B=len(b)==1 and not a;AA=len(a)==2 and not b;C=len(a)==len(b)==1
 if t=='T':return [int(not a and not b),int(A),int(B),int(AA),int(C)]
 if t=='V':return [alpha(a[0]) if A else 0,alpha(b[0]) if B else 0,alpha(a[0]) if AA else 0,alpha(a[1]) if AA else 0,alpha(a[0]) if C else 0]
 return [(beta if t=='P' else gamma).get(a,0) if AA else 0]
total=Counter();norm=terms=0
for t,c,w in rows:
 assert w>0
 v=[sum(x*y for x,y in zip(c,coords(u,t))) for u in W]
 support=[(i,x) for i,x in enumerate(v) if x];rr=Counter()
 for i,x in support:
  for j,y in support:rr[K[i][j]]+=x*y;terms+=1
 assert any(rr[k]!=0 for k in U) # drop-one-square control
 for k,x in rr.items():total[k]+=w*x
 norm+=w*sum(x*x for x in v)
assert all(total[k]==0 for k in U)
num=sum(total[k]*v for k,v in F.items())
assert num==-20576016485494970177414680
gap=Fraction(-num,17*norm)
assert gap==Fraction(514400412137374254435367,1529478810041910018840335471)
print('n15',len(W),'null',len(Z),'free',len(U),'pairs',(len(W)+len(Z))**2,'terms',terms,'squares',len(rows),'negative numerator',num,'normalized gap',gap)
```

Actual full author-side verifier output (the displayed reproduction is an abbreviated equivalent of the executed code, with same inputs):
```
n14 225 positive pivots 225 null 182 free 10 all Gram pairs 165649 pivot_sha256 e34c0e3d59e96ad923e4aab1455a4d0145fd36a9d0f56e65318566da51796d19
n14 negative control rejected
n15 256 null 210 free 10 all Gram pairs 217156 terms 212280 squares 11 free residuals zero
negative numerator -20576016485494970177414680 normalized gap 514400412137374254435367/1529478810041910018840335471 negative controls 11
```

Numerical discovery used simultaneous-label orbit reduction, 4 structured blocks (no party parity), LP integer eigenvector cuts and rational positive-weight reconstruction. Primal rounding at 14 was verified by exact determinants, not by numerical eigenvalues. Additional numerical probes at 16,17,18,20 yielded negative duals but are redundant by restriction. Native full-project admission, Lean/Nanoda and external independent review remain pending. No claim of Governor release, catalogue acceptance, or new spending.

---

Original public source: [December 16 supplement](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1#issuecomment-7786682668). The following is the original author-side text, preserved verbatim for provenance.

## R10 — Smaller exact primal certificate for the 14-input one-sided level (December 16, 2026)

Supplement to [the exact 14/15 partial-word theorem](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/1#issuecomment-7786632655). Zach Sparks / falsIF.ai; GPT-6.2-assisted author-side proof. No new threshold or record. The ten free moment numerators in the SAME representative order may instead be [1767,1482,52,1349,-54,1313,1179,1213,1174,1044] with denominator 1000 (still overall moment scale 17). Exact 225-pivot Bareiss verification also succeeds for these smaller integers. Rounding to denominators 10,20,50,100,200,500 failed numerical PSD screening; no inference about other assignments at those denominators.

For a much smaller exact positivity proof, let G be the integer-scaled 225×225 block using this assignment. Use the following coefficient vectors, with the same coordinates T,V as in the preceding verifier:
- Five constant vectors T, one for each of 1,A,B,AA,matched AB.
- For r=1..13, five V vectors with alpha replaced by h_r=(1 repeated r times, -r, then zeros). There are 65 such vectors.
- On ordered AA labels only, symmetric vectors for every edge (i,j) with 0≤i<j<13 except (0,1), assigning +1 to (i,j), -1 to (0,1), -1 to (i,13),(j,13), +1 to (0,13),(1,13), adding overlapping coefficients and reflecting to both orders. There are 77 vectors.
- On ordered AA labels only, skew vectors for every edge 0≤i<j<13, the directed triangle i→j→13→i with +1 on oriented edges and -1 on reversed edges. There are 78 vectors.

Let B be the 225×225 matrix with these rows. The symmetric and skew families are each independent because their coordinates on nonanchor edges (except (0,1) in symmetric family) form an identity matrix. All 120 off-diagonal block pairs are zero in both BB^T and BGB^T by direct integer multiplication. Constant and standard Euclidean Gram blocks have positive principal minors (base T: 1,14,196,35672,499408; base V: 2,4,104,2688,5376); V block r is scaled by r(r+1)/2. Thus B is invertible.

In BGB^T the T block is
[[17000,42000,42000,269724,14000],[42000,311724,14000,3164434,14000],[42000,14000,363594,0,14000],[269724,3164434,0,35928620,-9828],[14000,14000,14000,-9828,23464]].
Its five leading principal minors are 17000,3535308000,781595640952000,683489126720979086144,218512327132521461218816.
The V block at r=1 is
[[3036,2000,6722,2998,2000],[2000,2466,0,0,2000],[6722,0,50520,38088,108],[2998,0,38088,37416,-1404],[2000,2000,108,-1404,1896]].
Its five leading principal minors are 3036,3486776,64725013176,29411566063488,478793478460416. Each other V block is exactly r(r+1)/2 times this one. The symmetric residual block equals 5 times its Euclidean Gram matrix and the skew residual equals 7 times its Euclidean Gram matrix; both strictly positive definite by independence. Hence BGB^T and G are positive definite, and the complete moment matrix with 182 null columns is PSD. This reduces the determinant obligations to two 5×5 positive blocks and two positive scalars, with explicit congruence identities, rather than treating floating eigensolver output as proof.

Exact reproduction: use the preceding basis(), orbit(), and pd() functions with the smaller assignment; build the stated B using integer coefficients, check the off-block entries and scalar residual identities by matrix multiplication, and check the ten displayed principal minors by pd(). Actual local execution used NumPy object dtype (Python integers), not fixed-width arithmetic or floating eigenvalues. Verified all 120 cross-block pairs for both matrices, all 13 standard copies and all 155 residual independent coordinates. Full 225-dimensional span. A new n15 dual search capped at rounded coordinates 64 did not produce a negative certificate; retain the earlier exact 11-square proof rather than claiming smaller certificates fail universally.

Independent native admission and full R2 Lean/Nanoda remain outstanding; this supplement does not alter that frozen candidate.
