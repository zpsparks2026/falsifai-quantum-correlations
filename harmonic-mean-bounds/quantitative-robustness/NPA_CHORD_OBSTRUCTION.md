# Technical note: exact length-two NPA obstruction to the first-gap chord

Zach Sparks — falsIF.ai — December 11, 2026. Author-side AI-assisted mathematical development and code using GPT-6.2 under the author's direction.

This note addresses a proof strategy for the open exact robustness thresholds, not a new robustness bound. The [previous row-factorization addendum](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/4e8d151108db376690277f469be09ca12bcf01fa/harmonic-mean-bounds/quantitative-robustness/ROW_FACTORIZATION_ADDENDUM.md) remains unchanged.

## 1. Exact result and scope

Let P_i,Q_i be binary outcome projections, with all cross-party pairs commuting, and write A=sum P_i, B=sum Q_i, D=sum P_i Q_i. The first-gap chord candidate, scaled by a positive constant, is

H_n = n I - A - B + (n-1) A B - (2n-3) D.

The full quantum/commuting-operator inequality H_n>=0 remains open in this research. We exhibit exact **feasible degree-two NPA pseudo-moments** (all words of length at most two index the moment matrix, including both same-party and cross-party words) with

| n | Exact normalized pseudo-expectation of H_n |
|---|---:|
| 4 | -25/11276 |
| 9 | -46755/9504308 |

Both moment matrices are strictly positive definite after eliminating binary-outcome complements and other algebraically redundant words. Thus the indicated length-two relaxation cannot prove the conjectured zero lower bound at either n. These are not quantum strategies, not physical counterexamples to H_n>=0, not computed relaxation optima, and not new robustness thresholds. The n=9 case concerns the first-gap route for the two optimized-nine-input robustness cases.

## 2. Exact moment construction

Use the real projection-word basis W of all reduced pairs (a,b) of Alice and Bob words with total length <=2, with adjacent equal same-party letters collapsed and all Alice letters placed before Bob letters. There are 49 words for n=4 and 244 for n=9. The reduced product w* v is obtained by reversing each word of w, concatenating the corresponding words of v, and collapsing adjacent repetitions. All products have degree <=4.

Define three real moment functionals.

(1) M0 is the sum of endpoint Gram matrices. Include the n+2 deterministic pairs: all P zero/all Q one; all P one/all Q zero; and each matched pair P_j=Q_j=1 with every other projection zero. Include a simplex Gram matrix on the hyperplane perpendicular to the all-ones vector in R^n. Let Pi=I-J/n, J the all-ones matrix, and p_i=n/(n-1) Pi e_i e_i^T Pi. These are rank-one projections with sum n/(n-1) I on that hyperplane. Use the unnormalized entangled vector represented by Pi, so the evaluation of a word (a,b) is the flattened matrix p_a Pi p_b^T. The resulting rational endpoint matrix E has one column per word; M0=E^T E. Each endpoint has H_n expectation zero, and M0(1)=2n+1.

(2) M_y is a real signed functional, constant on simultaneous setting relabeling, party swap and adjoint orbits. Canonicalize an orbit by relabeling indices in order of first occurrence (Alice then Bob), and taking the lexicographic minimum over the original pair, swapped pair, adjoint pair and swapped adjoint pair. Write a=-n(n-2), b=n, c=(n-2)(n-1)(2n-1). The only nonzero values are:

| canonical word pair | value |
|---|---:|
| (),() | c |
| (),(0,1) | a |
| (),(0,1,0) | a |
| (),(0,1,2) | b |
| (),(0,1,2,0) | b |
| (0),(0,1) | a |
| (0),(0,1,0) | a |
| (0),(0,1,2) | b |
| (0),(1) | a |
| (0),(1,2) | b |
| (0,1),(0,1) | a |
| (0,1),(0,2) | b |

Set each matrix entry to the value at the orbit of w* v. The functional need not itself be positive.

(3) M1 is the regular trace Gram matrix of the direct product of two free products of n copies of Z/2Z, using P_i=(1+g_i)/2, Q_i=(1+h_i)/2 for the involutive generators. The reduced group words are orthonormal in the regular trace, so M1=C^T C, where C expands each projection word in the group-word basis. All coefficients are dyadic. The included checker constructs the integer matrix 4C. M1(1)=1.

Take the linear combination M=M0+eps M_y+delta M1, with

| n | eps | delta |
|---|---:|---:|
| 4 | 1/2500 | 1/250 |
| 9 | 1/125000 | 1/1000 |

All entries are explicitly rational. These coefficients were selected from author-side floating spectral exploration; positivity and the final values are established by exact checks below. Normalize the matrix and functional by its positive empty-word entry. The checker verifies that every entry agrees with all other occurrences of the same reduced word, including adjoints and binary projection idempotence. Complements are I-P_i and I-Q_i, so binary completeness and orthogonality are built in; the four joint outcome probabilities at every context are nonnegative and normalized, as also checked directly.

## 3. Exact positive-definiteness certificate

Run the companion script with Python 3, NumPy and SciPy:

    OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python verify_npa_chord_obstruction.py 4
    OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python verify_npa_chord_obstruction.py 9

The script constructs E with Python Fraction arithmetic, clears its common denominator, constructs 4C exactly, and assembles an integer symmetric matrix M_int=L M. Here L is 1620000 for n=4 and 5184000000 for n=9.

To produce a compact reproducible exact certificate without redistributing a large matrix, it proposes a lower-triangular integer T by rounding one million times the inverse of a floating Cholesky factor of M. Floating arithmetic is used only for this proposal. The proof then uses Python arbitrary-precision integers to check T is triangular with nonzero diagonal and

    min_i [(T M_int T^T)_ii - sum_{j!=i} |(T M_int T^T)_ij|] > 0.

A real symmetric strictly diagonally dominant matrix with positive diagonal is positive definite (Gershgorin or the elementary quadratic-form bound). Congruence by invertible T, and division by positive L and the empty-word entry, preserve positive definiteness. Thus the proof of feasibility is exact, independent of numerical eigenvalue accuracy. If a different numerical library proposes a different T, it must still pass this exact integer check.

Actual author-side execution produced:

| n | Word-pair consistency checks | Distinct reduced words | Integer dominance margin |
|---|---:|---:|---:|
| 4 | 2401 | 865 | 1619923050356758020 |
| 9 | 59536 | 27460 | 5180591771113149643680 |

The script independently evaluates H_n by the exact rational moments and obtains the fractions in Section 1. Both redundant-projection-moment mutation controls were rejected. This is a constructive feasible pseudo-moment certificate, not an inference from finite tests on physical strategies. The complete integer check is essential.

## 4. Consequences and limitations

Any sum of squares of polynomials of degree <=2 in the binary projection quotient would be nonnegative under these normalized positive semidefinite moment matrices. Therefore such an SOS cannot equal H_n at either n. A higher-degree SOS or a different universal analytic route is required if the full chord is true. The calculation does not decide the full commuting-operator inequality, whether a higher level is sufficient, or any exact optimal noise threshold. It also does not establish an external record or priority.

Background: the NPA construction is due to Navascués, Pironio and Acín, [arXiv:0803.4290](https://arxiv.org/abs/0803.4290); projection-sum approaches to synchronous correlation geometry include Dykema–Paulsen–Prakash, [arXiv:1709.05032](https://arxiv.org/abs/1709.05032). The original correlation families are due to Gazi et al., [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1). Chaturvedi–Pawłowski, [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), address different information-causality separations from finite NPA levels; we do not claim this note supersedes their results. Primary abstracts were rechecked December 11; limited searches found no same-scope comparator for this specific chord certificate, not an exhaustive novelty or priority audit.

No third-party code or restricted evidence redistributed. This is an author-side mathematical research note with executable exact rational/integer checks; no new native falsIF.ai run, Governor disposition, Lean/Nanoda certification, independent human verification or catalogue acceptance is claimed. It is an auxiliary result to the existing quantitative robustness package, not an additional catalogue record.
