# Asymmetric coupled witness: strict upper endpoint below 1/2482

December 12, 2026 — Zach Sparks / falsIF.ai, GPT-6.2 assisted. Same scope and limitations as README.md; this addendum supersedes only its upper bound, preserving the initial symmetric construction for provenance.

Use the same 12-dimensional simplex carrier and two outer coordinates, with squared Schmidt weights c on each of 12 basis vectors and u,v on the two outer vectors. Set k=72927808/10^8, l=113081772/10^8, v=1/(12k^2+l^2+1), u=l^2 v, c=k^2 v. These are strictly positive and normalize the state. Use independent rational 3x3 effects E and B, each obtained from its respective integer matrix in verify_asymmetric.py by division by 10^11, contraction by 1-2/10^8 and addition of I/10^8. The two integer matrices are fully specified in the checker. All 28 nonempty principal minors of E, I-E, B and I-B are strictly positive. Hence both parties' effects W_i E W_i^T and W_j B W_j^T are positive contractions on the actual 14-dimensional local spaces; both complement effects are valid.

The proof of the probability formula is unchanged, except W_i^T D W_j=sqrt(v) diag(k rho,l,1). Alice and Bob's respective marginals a,b are the weighted diagonal sums of E,B with weights (c,u,v). Thus r=v sum E_ij B_ij z_i z_j, z=(k rho,l,1), and p=(r,a-r,b-r,1-a-b+r). The two exact total variation distances are

    1685044015673632469415481729933/4182824370320829500000000000000000
    104263413578405992253463543529583811666961699302247/258812257913601325312500000000000000000000000000000000

approximately 0.00040284837862900443 and 0.00040285345995169983. Each is strictly less than 1/2482, which is strictly less than 1/2464 and 1/2448. This gives the same-scope constructive distance bracket [1/13708,1/2482], strict at the upper endpoint, with no claim that its lower endpoint is optimal. The restricted amplitude theorem and entropy bounds remain unchanged.

The expanded floating search used 20 seeded SLSQP starts, independent real symmetric effect eigenbases and unequal outer weights, seed 17, maxiter 450, ftol 1e-13; its best approximate objective was 0.00040284885021686374. It does not certify optimality. Run python3 verify_asymmetric.py for the exact witness, including all positive minors, normalization and both entire table types, strict rational inequalities, and a rejected invalid-effect control. Actual local run passed 35 checks. Source SHA256 16d86ec08e691010dc21279f008d526b2185b99069d38d81f5415d980fada048. No native receipt, catalogue admission, independent verification, priority claim or Governor release.
