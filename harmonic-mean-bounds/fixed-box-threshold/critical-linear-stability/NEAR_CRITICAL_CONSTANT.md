# Corollary: exact upper-half quantum stability constant sufficiently near criticality

Zach Sparks — falsIF.ai — December 11, 2026. GPT-6.2 assisted author-side derivation. Scoped conventional consequence of the critical linear stability theorem in this package; no independent or native certification, optimal full-interval claim, record or priority assertion.

Let n>=3, t0=1/n, and K=K_n be the explicit rational constant in README.md. For every 0<h<t0 satisfying K(2h+h²)<=1, set t=t0-h. Then for every commuting binary POVM table,
    W_t >= h² E,
where E=max_{ij}[p(00|i,j)+p(11|i,j)]. Equivalently the exact optimal constant for TV distance to the anti-constant edge at this strict-subcritical parameter is 1/h². In particular the nonempty upper-half interval 0<h<=min(t0/2,1/(3K)) qualifies. The exact constant on the rest of the upper half is not asserted.

Proof: fix a context (i,j) and write w_ij=p00+p11. The identity
    W_t-h² w_ij = W_t0 + f_ij,
    f_ij=2h(d-t0 w)+h²(w-w_ij)
follows by expansion. On the critical simplex F, d=t0 w and w_ij<=w (matched agreement is the total one-hot weight; off-diagonal agreement is at most that weight). Thus f_ij(q)>=0 for every q in F.

The linear functional f_ij has Lipschitz constant at most 2h+h² in maximum-context TV. Indeed its diagonal-average component 2h d+(h²-2h t0)w assigns coefficients 2h(1-t0)+h² to 00, h²-2h t0 to 11, and 0 to 01,10. For 0<h<t0, the minimum is the negative 11 coefficient and the maximum is the 00 coefficient, so the range is exactly 2h. A function of range L differs in expectation by at most L times TV, and averaging over diagonals preserves this bound. The remaining component -h² w_ij has range h².

Choose q in F with distance <=K W_t0 from the preceding theorem. Consequently
    W_t-h² w_ij >= [1-K(2h+h²)] W_t0 >=0.
Taking the maximum over contexts gives the desired inequality. The [exact edge distance theorem of PR9](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/9) gives dist_TV(p,conv(U,V))=E for all binary nonsignaling tables. Each deterministic one-hot vertex E_k has E=1, d=t0, w=1, r=t0², so W_t=h² and attains the bound. This proves sharpness over both quantum and local models. The rational interval stated above satisfies the condition since h<1 and 2h+h²<=3h. Outcome flip gives the corresponding upper critical analogue. This is not the universal nonsynchronous chord or the five unresolved robustness optima.

Verification: the companion exact rational script checks the identity, coefficient ranges, simplex values and sharpness on deterministic vertices for a set of integer n and rational h, including the tiny interval dictated by K. Universal proof is the argument above, not finite checks. All attribution and native-certification disclosures of the main package remain in force.