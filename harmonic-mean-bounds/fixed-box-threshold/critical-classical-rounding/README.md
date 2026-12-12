# Stronger classical shared-resource stability via a deterministic witness gap

**Zach Sparks — falsIF.ai — December 12, 2026.** GPT-6.2 assisted conventional proof and author-side exact verification. This scoped result is not a catalogue record, optimal noise threshold, independent human review, matched native receipt, Lean/Nanoda certification, or Governor release.

## Theorem

Consider the fixed n=13 Gazi equality table, with outcomes (00,01,10,11) at settings i,j having probabilities (delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17. Let p be any local table represented by a shared discrete variable K and arbitrary stochastic local responses which are conditionally independent given K. Let epsilon be the maximum across settings of total variation distance from the fixed table. Then:

* If epsilon <= 1/74716, K has at least 15 positive-probability labels.
* If epsilon <= 1/492240, the Shannon entropy of K is strictly greater than 16/5 bits.

These improve the sufficient **classical shared-variable** radii of [PR20, pinned](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/66381c83c497cf2f8f653121b3e0e07b1a1f9797) by factors greater than 88885 and 59109 respectively. They do not improve its quantum dimension, Schmidt-rank, entanglement entropy or quantum mutual-information radii. They are not optimality claims. A continuously distributed shared variable is not assigned a discrete Shannon entropy.

## 1. Exact integer separation of local deterministic words

Use the affine witness W=r+w/n²-2d/n from [PR1, pinned](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/6c48867e242843759e74fc481d4657c69e2dc2da/harmonic-mean-bounds/fixed-box-threshold/README.md), where r is the uniform independent-setting 00 probability, d is the uniform matched-setting 00 probability, and w is the uniform matched-setting agreement probability. For deterministic local response words let a,b be the numbers of settings with Alice/Bob output 0 and c the intersection size. Then

    g=n³W=nab+n-a-b-2(n-1)c.

This integer is nonnegative for every n>=3. By symmetry assume a<=b. If a=0, g=n-b, with equality exactly at b=n. Otherwise c<=a and b>=a, giving

    g >= (na-1)b+n-(2n-1)a >= n(a-1)².

Equality at zero therefore forces a=b=c=1 (the coefficients of b and -c are strict). Reversing the roles covers the other unilateral case. Thus the only zero-witness deterministic pairs are U (Alice always 0, Bob always 1), V (Alice always 1, Bob always 0), and E_i (both output 0 only on i). All other pairs have g>=1. The gap is exactly one, as a=0,b=n-1,c=0 attains it.

The ideal words are all distinct on each party when n>=3. This agrees with the critical face in [PR8, pinned](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/72b8a2be8d6b541bb4ab8d52c79822f8ea914af1/harmonic-mean-bounds/fixed-box-threshold/exposed-face). For n=13 the target q is the mixture with weights 1/17 on each E_i and 2/17 each on U,V, and W(q)=0.

## 2. Round each shared label without introducing new shared labels

Given K=k, independently draw a full local response word on each side, with the prescribed Bernoulli response at every setting. This auxiliary classical construction reproduces each original conditional product table and imposes no assumption of access to multiple settings in an experiment. It uses independent private randomness, not additional counted shared labels. Write alpha_i and beta_i for the conditional probabilities of the ideal words on each side, indexed by the common ideal pair label i. The probability of drawing an ideal pair is M=sum_i alpha_i beta_i. Both marginal ideal-word probability sums are at most one.

Choose l(k) maximizing alpha_i, with fixed tie-breaking. Since M<=alpha_l and M-alpha_l beta_l<=1-alpha_l, it follows that

    1-alpha_l beta_l <= 2(1-M).

This elementary bound requires conditional independence of the two words. Replace the conditional table for k by the deterministic vertex l(k); by the explicit coupling of word draws, the maximum-context TV cost is at most 1-alpha_l beta_l. Hence averaging over K, the rounded ideal table qhat differs from p by at most 2 E[1-M]. Its label variable L=l(K) is a deterministic function of the original K. The argument also holds for countably many shared labels, and the choice is measurable because the candidate label set is finite.

The integer gap from Section 1 implies E[1-M]<=n³ W(p). The witness coefficient range in each setting context is 1/n²: diagonal coefficients (1-n,0,0,1)/n³, off-diagonal (n,0,0,0)/n³. As each context differs by TV<=epsilon, and the target has W=0, 0<=W(p)<=epsilon. Thus

    max-context TV(qhat,q) <= (1+2n³)epsilon.

Each vertex weight can be recovered from a single event at matched inputs: E_i from 00 at i,i, U from 01 and V from 10 at any matched pair. Therefore every coordinate of the rounded weight vector differs from the corresponding target weight by at most C epsilon, where C=1+2n³.

## 3. Cardinality and entropy

At n=13, C=4395. If epsilon<=1/74716 then C epsilon<1/17 (since 17 C=74715). Every ideal weight in qhat is strictly positive, including all thirteen E_i and both unilateral labels. Hence L takes fifteen values, which requires at least fifteen distinct original positive-probability K labels. Counting the independently generated words instead of the original labels would be invalid; the deterministic mapping is the crucial transfer.

For entropy, put w and what for the target and rounded fifteen-component weight vectors. Their TV distance tau is at most 7 C epsilon: the positive and negative difference sets each sum in absolute value to tau, and the smaller set has at most seven indices (zero differences only reduce that bound). For epsilon<=1/492240=1/(16*7*C), tau<=1/16.

For finite alphabets the elementary maximal coupling of the two weight laws has mismatch probability tau. Conditional entropy given the other coupled label is at most h2(tau)+tau log2(14), by conditioning on the mismatch indicator. Thus H(what)>=H(w)-h2(1/16)-(1/16)log2(14); the penalty is monotone up to tau=1/16. Since L is a deterministic function of K, H(K)>=H(L)=H(what), also when H(K) is infinite.

Here H(w)=log2(17)-4/17. The exact integer comparison 17^12>2*16^12 gives log2(17)>4+1/12. The elementary inequality ln(1+x)<=x and ln 2>2/3 (for example the positive atanh(1/3) series) give h2(1/16)<1/4+3/32=11/32. Also log2(14)<4, hence the total penalty is strictly less than 19/32. Consequently

    H(K)>4+1/12-4/17-19/32=5311/1632>16/5.

No quantum transfer of this product-word proof is claimed.

## Reproduction and provenance

Run `node verify.cjs` for exact integer arithmetic checks. The script checks every feasible size/overlap triple for n=3..40, rational word-matching probability grids, perturbed n=13 stochastic product mixtures, 14-label merged controls, exact radii and entropy inequalities. It also includes scalar checks of the gap example and the counterexample to dropping conditional independence (a uniformly correlated ideal diagonal law). The recorded total is 169492 assertions, including 135736 feasible triples, 11933 rational matching-law cases, 61 table fixtures, 21 within the cardinality radius, and 22 controls. Finite replay is not the universal proof; Sections 1–3 are. The exact original radius proof and its larger quantum scope remain in PR20.

Original fixed box and comparison: Gazi et al., [arXiv:2610.41448v1](https://arxiv.org/abs/2610.41448v1), October 30, 2026; Chaturvedi–Pawłowski, [arXiv:2611.21371v1](https://arxiv.org/abs/2611.21371v1), November 16, 2026. Both HTML primary texts accessible on December 12, 2026. PR1, PR8, PR18–20 supply the original harmonic witness, exposed-face result, exact resource theorem and preceding sufficient constants. Related resource-convention context: Gribling–de Laat–Laurent, [Math. Program. DOI 10.1007/s10107-018-1287-z](https://doi.org/10.1007/s10107-018-1287-z). The deterministic decomposition and entropy coupling are standard. No absolute novelty claim; limited same-scope competitor search, no matching Feng/catalogue contribution located. No third-party code or data redistributed. No new native execution, admission, matched receipt, Governor release, catalogue submission or independent verification. The original 13/14-input theorem and frozen R2 certification candidate are unchanged.
