# Joint error allocation improves the quantum dimension radius

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted conventional mathematical proof and author-side exact rational computation. Independent native and human verification pending.

For the fixed critical 13-input Gazi table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, under the same fixed-state, fixed-measurement family convention as PR26, arbitrary binary POVM spatial realizations at maximum-context total variation distance at most 1/16119 have both local dimensions at least 15, and pure realizations have Schmidt rank at least 15. This improves the same-scope PR26 sufficient radius 1/25200 by the exact factor 25200/16119>1.56. The unrestricted distance-infimum bracket for dimension and pure rank is now [1/16119,1/2448] (ratio 16119/2448<6.59). The entropy radius 1/21500 from PR26 remains unchanged. This is not an optimal general radius, catalogue record, independently verified proof, native kernel result, or Governor release.

## 1. Transfer from PR26

Use the exact harmonic witness, local spectral flags, their continuous polynomial certificates, and compressed auxiliary 15-outcome readout R of PR26, frozen head 5806385f54fb02a8022edcb7a50929e8f4e25bae. In particular its Section 3 gives the following simultaneous inequalities, after compressing to the original spaces (including the pure Schmidt supports where appropriate). They do not require a free classical flag, an additional physical dimension, synchrony, or measuring the purifying environment.

Let e=1/16119, D=1/17, u=sqrt(D-e). The distance of the given table is at most e. There are 13 core diagonal probabilities d_i and two outer diagonal probabilities of R, with
    sqrt(d_i) >= u-a_i sqrt(e),
    a_i>=0, b>=0, sum_i a_i^2+b^2<=238,
    total mismatch m<=e[202+(sqrt(156)+b)^2],
    each outer diagonal >= U=2/17-(49/10)sqrt(e)-9e.
Here a_i are the individual normalized norms of diagonal core block errors, and b is the normalized norm of all unmatched core block errors. Orthogonality in the PR26 direct sum gives the stronger simultaneous sum-of-squares constraint, not just a separate estimate for every i. The original proof used the worst single diagonal as a denominator; we instead allocate all errors jointly.

## 2. Conditional discrimination dual

For either direction of conditioning, let n_i>=0 be the mismatch mass in that conditioning column (or row), and d_i the corresponding matched probability. Thus sum n_i=m. All d_i>0 (the rational check 238e<u^2 guarantees this for the core; the outer bound below is positive).

For any lambda>0, d>0, n>=0,
    n/(d+n) <= lambda*n + (max(0,1-sqrt(lambda*d)))^2.
If lambda*d>=1, n/(d+n)<=n/d<=lambda*n. Otherwise subtract lambda*n from the left and use d/(d+n)+lambda(d+n)>=2sqrt(lambda*d), giving the claimed bound. This is a universal inequality, not a sampled fit.

Choose t=193/200 and lambda=t^2/u^2. The exact comparison U>u^2/t^2 (checked by squaring the positive rational gap) shows that the penalty vanishes for both outer labels. For each core label, its penalty is at most
    (1-t+t*a_i*sqrt(e)/u)^2,
since t<=1 and the lower norm estimate holds. Cauchy-Schwarz on the 13 core errors bounds their penalty sum by
    [sqrt(13)(1-t)+t*sqrt((238-b^2)*e)/u]^2.
Consequently the sum of all 15 conditional failure probabilities is at most
    t^2*r[202+(sqrt(156)+b)^2]
      +[sqrt(13)(1-t)+t*sqrt((238-b^2)*r)]^2,
where r=e/u^2. Expanding cancels the b^2 terms. Another Cauchy-Schwarz inequality on (b,sqrt(238-b^2)) gives the uniform bound
    B+sqrt(S),
    B=596*t^2*r+13*(1-t)^2,
    S=4*t^2*238*r*(156*t^2*r+13*(1-t)^2).
For our rational parameters B<1 and (1-B)^2>S. The exact strictly positive squared margin is 3753418812053/103709761600000000. An outward rational upper bound for the total failure is 8050634029202469/8051000000000000 <1. This covers the entire continuous error-allocation domain without interval grids, and applies at the closed radius.

## 3. Dimension and physical scope

In a finite local Hilbert space of dimension d_A, condition on Bob's auxiliary outcome i. The resulting Alice state sigma_i is positive trace-one; hence sigma_i<=I. For the compressed 15-outcome POVM effects M_i, conditional success is Tr(M_i sigma_i)<=Tr(M_i). Summing gives d_A>=sum_i success_i=15-sum_i failure_i>14. The same argument conditioning on Alice proves d_B>=15. Infinite-dimensional cases satisfy the respective dimension inequality automatically; finite-dimensional conditional-state construction only concerns the party being bounded. For pure states of finite Schmidt rank, first compress to their original Schmidt supports, preserving all observed and auxiliary joint probabilities. The bound then proves Schmidt rank>=15. No dimension is borrowed from a dilation or purification, by the cited PR26 transfer. No claim of mixed-state entanglement is made.

## 4. Reproduction and provenance

Run python3 verify.py (standard-library Fraction and integer square roots). The author-side run completed 12,610 exact assertions: 12,600 rational-square-root test instances of the dual inequality, exact parameter and endpoint comparisons, and two negative controls. Denominator 16118 fails this chosen certificate (not an actual counterexample to the physical theorem). Omitting the dual penalty also fails an explicit rational instance. The proof above, together with the complete frozen PR26 inequalities, supplies the universal transfer; sample instances are controls only.

Source: Gazi et al., arXiv:2610.41448v1; Chaturvedi–Pawlowski, arXiv:2611.21371v1. Prior PR1 threshold, PR26 same-scope radius, PR25 upper witness 1/2448. Direct fresh primary abstract retrieval failed; pinned original comparisons and the complete PR26 mathematical source were recovered. No exhaustive novelty or competitor priority claim. Current Tao contribution guidelines require human verification of AI-assisted information; no same-scope Gazi/Feng catalogue entry was found in the current searches. This owner-authorized research post is not a catalogue submission, independent verification, native admission, Lean/Nanoda receipt, or Governor release. All previous public bounds and their attribution remain preserved.
