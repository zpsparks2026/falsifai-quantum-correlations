# Corollary — single-copy local processing with shared randomness

December 11, 2026 Central. This extends the scope explicitly left unclaimed in the constant-padding note, not its numerical endpoint. No new native evidence or novelty assertion.

Fix any finite effective input sets and any probability distribution on pairs of effective inputs. The three harmonic functionals R (independent pair 00 probability), D (matched 00 probability), W (matched agreement) are linear in the effective correlation table when these weights are fixed. The feasible set R,W,D>=0, D²<=RW is convex and closed. Indeed for any probability mixture indexed by omega, pointwise D_omega<=sqrt(R_omega W_omega) and Cauchy–Schwarz gives

    integral D_omega <= integral sqrt(R_omega W_omega)
                      <= sqrt((integral R_omega)(integral W_omega)).

This proves the harmonic inequality for the mixture, including arbitrary probability integrals. The same argument applies to every fixed choice of effective-input pairing weights; no interchange of component-dependent weights is assumed.

A deterministic single-copy local preprocessing/postprocessing protocol maps each effective local input to one original local input and one of the four deterministic binary output maps (identity, complement, zero effect, one effect). It may choose different maps for different effective inputs, including the same original label. Every such protocol on each of the five support-root tables satisfies the harmonic inequality by the repeated-copy and constant-padding results in this package. A stochastic local protocol with input-independent shared randomness is a mixture of such deterministic protocols: condition on the shared random variable and all local private random coins, sampled as a full finite table of choices for each effective input and each possible local output. No communication, postselection, or outcome-dependent choice of an additional box is used. Consequently every single-copy local operation with shared randomness of this form, and every effective pairing distribution, obeys the harmonic inequality on all five support-root tables.

The original unprocessed uniform diagonal pairing is tight, so this entire one-box local-processing family cannot improve the five original analytic support roots. This does NOT include multiple-copy adaptive wirings, input-dependent correlated randomness, postselection, communication, quantum membership, or exact noise optima. It does not require the root tables to be quantum. The extension uses the elementary closed rotated second-order cone argument above, not a numerical search or a new certificate run. This is author-side conventional proof, independent human review and native certification pending.
