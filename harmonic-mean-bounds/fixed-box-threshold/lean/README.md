# Lean 4 formalization: fixed Gazi et al. equality box, commuting-operator exclusion for n ≥ 14

Machine-checked proof of the exclusion half of the theorem in `../README.md`. Local status only: it has not been through native falsIF.ai admission and has no Governor release.

## Main theorem

`N23.gazi_box_commuting_operator_bound` (in `N23/Hilbert.lean`) says the following. Let `H` be a complex Hilbert space and `n > 0`. Suppose `P Q : Fin n → (H →L[ℂ] H)` are effects (`0 ≤ P i ≤ 1`, `0 ≤ Q j ≤ 1`), with `Commute (P i) (Q j)` for all `i, j`, and `ψ` is a unit vector. Suppose further that

- `Re ⟪ψ, P i Q j ψ⟫ = δᵢⱼ / 17`, and
- `Re ⟪ψ, P i ψ⟫ = Re ⟪ψ, Q j ψ⟫ = 3 / 17`.

Then `n ≤ 13`.

This is the table `p_n^⋆` with `P i`, `Q j` the outcome-0 effects. The hypotheses are the general commuting-operator model:

- arbitrary POVM effects;
- no finite dimensionality, tensor structure or projectivity;
- no commutation assumed within a party.

Matching attainment for `n ≤ 13` is the local model of Gazi et al. and is not formalized here. The step from vector states to closures is the closed-halfspace remark in the note.

## Proof structure (differs from the note)

The note bounds `C` with Borel functional-calculus multipliers. The Lean proof avoids spectral calculus entirely:

1. **Polynomial splitting** (`N23/Main.lean`). The multipliers are integer polynomials `K₁, K₃` in `s = a+b`, `d = b−a`. Both splitting identities are proved by `noncomm_ring`:
   - `(K₁−K₂) c (K₁−K₂) + 2K₁(a−c)K₁ + 2K₂(b−c)K₂ = 2K₁aK₁ + 2K₂bK₂ − 2000² c`, with `K₁ + K₂ = 2000`.
   - The analogous identity with `D₁ = 1 − a − b + c` and `K₃ + K₄ = 1000`.

   Each left side is a sum of conjugations of positive elements. `c` need not commute with anything.
2. **Exact commutative certificate** (`N23/Cert.lean`). With weight `λ = 99/100`:

   `4·DEN·(169ab + 1 − a − b) − α₁·H₁ − α₂·H₂ = 4(13s−2)²(s−1)²G₀ + 4d²(s−1)²G₁ + (4ab)(13s−2)²T₂ + 4(1−a)(1−b)(13s−2)²T₃`

   - `G₀, G₁, T₂, T₃` are degree-20 polynomials with nonnegative Bernstein coefficients on `[0, 2]`.
   - The identity is proved by `ring` in `ℤ[X][X]`.
   - Positivity follows because products of commuting positive elements are positive (`Commute.mul_nonneg`).
3. **Operator inequality.** `N23.witness_nonneg` states `0 ≤ 169ab + 1 − a − b − 24c` in any C⋆-algebra.
4. **Expectation.** Taking the expectation in `ψ` gives `13(13−n)/(17n) ≥ 0`.

## Reproduce

Pins: Lean `v4.36.0`; Mathlib `fc4f59e577feb1a4956671bc04ac18aaaf8cd842` (tag `v4.36.0`).

```
cd lean && lake exe cache get && lake build && lake env lean Axioms.lean
```

Expected output for all three theorems (`cert_identity`, `witness_nonneg`, `gazi_box_commuting_operator_bound`):

```
depends on axioms: [propext, Classical.choice, Quot.sound]
```

There is no `sorry`, `native_decide`, `admit` or custom axiom. A local build takes under a minute after Mathlib.

To regenerate the certificate: `python3 ../lean-certificate/gen_cert.py ../lean-certificate/cert2.json N23/Cert.lean`. It first re-verifies the polynomial identity in exact rational arithmetic, and its output is byte-identical to the committed file.

## Local verification record (2026-12-17)

- `lake build`: success, 6,334 jobs.
- `#print axioms`: standard three only.
- `leanchecker` kernel replay of `N23.Infra`, `N23.Cert`, `N23.Main` and `N23.Hilbert`: all exit 0.
- `nanoda_bin` 0.4.17 independent kernel, on a `lean4export` 3.1.0 export of both main theorems with full dependency cone: 53,493 declarations, no type-checker errors, permitted axioms `propext`, `Classical.choice`, `Quot.sound`.

Authors: Zach Sparks (falsIF.ai). Formalization prepared with Claude Opus 5.5 under his direction.
