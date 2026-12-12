# Joint spectral error budget improves the quantum dimension radius

Zach Sparks — falsIF.ai — December 12, 2026. GPT-6.2 assisted conventional proof and author-side exact rational computation. Independent human and native validation pending.

For the fixed 13-input Gazi table q(00,01,10,11|i,j)=(delta_ij,3-delta_ij,3-delta_ij,11+delta_ij)/17, any spatial binary POVM correlation at maximum-context total variation distance at most 1/13708 has both local Hilbert-space dimensions at least 15, and any pure realization has Schmidt rank at least 15. A fixed state and fixed measurement family are assumed, without an external free shared flag. This improves the identical-scope [PR28](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/28) radius 1/16119 by 16119/13708>1.175. The distance-infimum bracket is now [1/13708,1/2448], ratio <5.60, using the explicit [PR25](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/25) upper construction. No optimal unrestricted threshold, catalogue record or mixed-state entanglement requirement is asserted.

## 1. One spectral budget instead of two

Use the actual PR26 soft spectral readout, [frozen full proof](https://github.com/zpsparks2026/falsifai-quantum-correlations/tree/5806385f54fb02a8022edcb7a50929e8f4e25bae/harmonic-mean-bounds/fixed-box-threshold/critical-quantum-soft-spectral), including its dilation/compression, state and measurement conventions. Let S,T be the sums of the 13 cross-party commuting local projections, with scalar spectral coordinates in [0,13], x=S/13, y=T/13, s=x+y, D=s(2-s), t0=1/13, k=2t0(1-t0), lambda0=144/145. Put h(x,y)=2xy/(x+y) with h(0,0)=0, H_harm=lambda0 h(x,y)+(1-lambda0)(x+y-1+h(1-x,1-y)), and g=xy+t0²(1-x-y)-k H_harm. The PR1 harmonic witness gives <g><=epsilon, where epsilon is the actual max-context TV distance. All expectations are in the dilated vector state, and all auxiliary POVMs are compressed separately to the original local spaces.

As in PR26, L(u)=(1-u)^3 on [0,1], zero above 1; H(u)=0 below 1 and H(u)=1-[(1-z)^2(1+2z)+(1-z)^3(1+3z)]/2 for z=(u-1)/12 on [1,13]. Write F=1-L-H, a=F(S)F(T), b0=ST, and B_bad=1-a-H(S)L(T)-L(S)H(T). All flags are nonnegative and sum to one. In addition to the previous separately certified bounds B_bad<=202g, (sqrt(a)-sqrt(b0))²<=238g, we prove the joint scalar inequality

    B_bad + (sqrt(a)-sqrt(b0))² <= 293g.       (J)

Proof: with Hn=H_harm D and G=gD, the exact polynomial inequality

    (293G - B_bad D)(a²+6ab0+b0²)
       - (a-b0)²(a+b0)D >= 0

is certified on all eight parameterized triangles of the square [0,13]^2. Specifically Hn=2 lambda0 xy(2-s)+(1-lambda0)((s-1)D+2(1-s+xy)s). The verifier substitutes S=1+A r,T=1+B r z and S=1+A r z,T=1+B r for A,B in {-1,12}, r,z in [0,1]. Each rectangle is the union of these two triangles by taking the maximum of its normalized coordinates as r. For each resulting polynomial P(r,z)=sum c_ab r^a z^b of degrees m,n, the Bernstein coefficient indexed i,j is sum_{a<=i,b<=j} c_ab binom(i,a)binom(j,b)/(binom(m,a)binom(n,b)). This is an exact change of basis, obtained from the binomial theorem; all basis functions are nonnegative on the square. The verifier checks all 2140 rational coefficients nonnegative, without subdividing or sampling. For D>0 and a+b0>0, divide by the strictly positive factors and use sqrt(ab0)>=2ab0/(a+b0), or equivalently (sqrt(a)-sqrt(b0))² <= (a-b0)²(a+b0)/(a²+6ab0+b0²). All other points follow by continuity, since S,T>0 and S+T<26 are dense in the square, and there b0>0 and D>0. This proves (J), including its boundary. The same rational polynomial certificate with 292 in place of 293 fails at S=1/1000,T=13; this negative control is about the chosen rational certificate.

## 2. Shared error allocation

Let e=1/13708, epsilon<=e, and u=sqrt(1/17-e)>0. Use the PR26 15-outcome local POVMs, with 13 core labels and two outer labels. The direct core block map K has components P_i Q_j, and its normalized soft version K'=K sqrt(F(S)/S) sqrt(F(T)/T) (continuous extension of the bounded ratio at zero). The equality ||(K'-K)psi||²=<(sqrt(a)-sqrt(b0))²> follows from K* K=ST and joint spectral calculus. Let a_i sqrt(e) be the individual diagonal block error norms and b sqrt(e) the norm of all offdiagonal block errors. Write A2=sum_i a_i² and hbad=<B_bad>. Direct-sum orthogonality and the joint inequality now give simultaneously

    A2+b²<=238,      hbad/e+A2+b²<=293.

This uses (J) in the actual state, not the sum of independent worst-case constants. The same PR26 estimates give matched core masses d_i with sqrt(d_i)>=u-a_i sqrt(e), matched outer masses each >=2/17-(49/10)sqrt(e)-9e, and total mismatch

    m<=hbad+e(sqrt(156)+b)²
      <=e[449+2sqrt(156)b-A2].

Here the 156 unmatched original contexts each have 00 probability <=e; the inequality follows from the triangle inequality on the unmatched core blocks, then (J). The coarse mismatch and the unmatched core contribution are disjoint. The exact inequality 238e<u² ensures each core diagonal mass is strictly positive.

## 3. Dimension bound

For conditioning in either direction, write n_i for the mismatch mass in the corresponding column or row, so sum n_i=m. The [PR28](https://github.com/zpsparks2026/falsifai-quantum-correlations/pull/28) universal dual bound is

    n/(d+n) <= ell*n + (max(0,1-sqrt(ell*d)))²  (ell>0,d>0,n>=0).

Indeed, if ell*d>=1 the penalty is zero and n/(d+n)<=n/d. Otherwise the inequality follows from d/(d+n)+ell(d+n)>=2sqrt(ell*d). Choose t=3859/4000, ell=t²/u² and r=e/u². Exact rational comparison, squaring the positive gap, shows both outer diagonal lower bounds exceed 1/ell, so outer penalties vanish. The core penalties sum to at most 13(1-t)²+2t(1-t)sqrt(r) sum_i a_i+t²r A2. The last term cancels the negative A2 term in ell*m. Thus the sum of conditional failure probabilities is at most

    449 t²r+13(1-t)²
       +2sqrt(156)t²r b+2t(1-t)sqrt(r) sqrt(13 A2)
    <= B+sqrt(V),
    B=449 t²r+13(1-t)²,
    V=4t²*238*r*(156t²r+13(1-t)²),

by Cauchy-Schwarz and A2+b²<=238. The verifier proves B<1 and (1-B)²-V=235301248860740147/5998191392000000000000>0. The exact outward rational enclosure is 1711302799146333/1711375000000000<1. This bound includes all continuous error allocations and the closed endpoint. Denominator 13707 fails this chosen certificate, not necessarily the actual dimension theorem.

Condition on Bob's auxiliary outcome i to obtain an Alice state sigma_i of trace one. In finite Alice dimension d_A, sigma_i<=I. For the compressed Alice POVM effects M_i, the sum of conditional successes satisfies 15-sum failures=sum Tr(M_i sigma_i)<=sum Tr(M_i)=d_A. Thus d_A>14 and d_A>=15. Swap parties for d_B. Infinite-dimensional cases are immediate for the respective party, and for a pure state of finite Schmidt rank first compress to the Schmidt supports, preserving joint probabilities. The compressed auxiliary readout requires neither additional physical dimensions nor measuring a purifying environment. This is the same physical scope as PR28.

## 4. Reproduction, provenance and limitations

Run python3 verify.py with SymPy 1.14.0 (actual author-side Python 3.13.5). The run passed 2146 exact assertions, of which 2140 are Bernstein coefficients; the other checks include exact endpoint comparisons and two rejected mutations. Source SHA256 f12e40f6f71125eb9b86a5ec34f71c1baec8807ba05148eb85a3913208f363ea; results SHA256 27bb35896bf411e9627b0882fcc7cf7f32e6dbfba7a1e354ad218b7650cf07ac. This source is a simplified adaptation of the author's PR26 certificate, requiring no subdivisions for this new polynomial. Finite checks certify the entire scalar domain by the stated basis argument; the physical transfer is the proof above and the pinned PR26/PR28 proofs.

Attribution: Gazi et al., arXiv:2610.41448v1; Chaturvedi–Pawłowski, arXiv:2611.21371v1; PR1 supplies the exact fixed-box threshold and harmonic witness. Related dimension/PSD-rank methods: Sikora, Varvitsiotis and Wei, arXiv:1507.00213 and 1606.03878; Lee, Wei and de Wolf, arXiv:1407.4308. No claim of novelty of the dimension discrimination argument, no exhaustive priority audit, and no claim of a stronger same-scope Feng result or of having beaten one. Fresh public searches returned the related dimension literature but not the original primary articles; pinned mathematical comparison preserved. This is a same-scope improvement over the author's public PR28, not a recognized leaderboard record. PR26 entropy bound and PR25 constructive upper endpoint remain unchanged. Native independent admission, full R2 Lean/Nanoda execution, Governor disposition and human verification remain outstanding. Current Tao CONTRIBUTING requires human verification of AI-assisted information; no catalogue submission or acceptance is claimed. No restricted materials redistributed, no protected merge.
