import N23.Main
import Mathlib.Analysis.InnerProductSpace.Positive

/-!
# N23: the fixed Gazi et al. equality box is outside the commuting-operator set for `N ≥ 14`

Box: `p(00|i,j) = δᵢⱼ/17`, `p(A=0|i) = p(B=0|j) = 3/17`, inputs `i, j ∈ Fin N`.
A commuting-operator model consists of effects `0 ≤ Pᵢ ≤ 1`, `0 ≤ Qⱼ ≤ 1` on a complex Hilbert
space with `[Pᵢ, Qⱼ] = 0` for all `i, j`, and a unit vector `ψ`. (General POVM effects are
allowed; no finite-dimensionality, tensor structure or projectivity is assumed.)

Applying `witness_nonneg` to `A = avg Pᵢ`, `B = avg Qⱼ`, `C = avg PᵢQᵢ` and taking the
expectation in `ψ` gives `13 (13 - N) / (17 N) ≥ 0`, hence `N ≤ 13`.
-/

open scoped InnerProductSpace ComplexOrder
open ContinuousLinearMap Finset

namespace N23

variable {H : Type*} [NormedAddCommGroup H] [InnerProductSpace ℂ H] [CompleteSpace H]

/-- the real expectation functional `T ↦ Re ⟪ψ, T ψ⟫`. -/
noncomputable def expect (ψ : H) : (H →L[ℂ] H) →ₗ[ℝ] ℝ where
  toFun T := (⟪ψ, T ψ⟫_ℂ).re
  map_add' S T := by simp [inner_add_right]
  map_smul' r T := by
    simp only [ContinuousLinearMap.coe_smul', Pi.smul_apply, RingHom.id_apply, smul_eq_mul]
    rw [← Complex.coe_smul, inner_smul_right, Complex.re_ofReal_mul]

lemma expect_nonneg (ψ : H) {T : H →L[ℂ] H} (hT : 0 ≤ T) : 0 ≤ expect ψ T := by
  have h := (nonneg_iff_isPositive.mp hT).inner_nonneg_right ψ
  exact (Complex.nonneg_iff.mp h).1

lemma expect_one (ψ : H) (hψ : ‖ψ‖ = 1) : expect ψ 1 = 1 := by
  simp only [expect, LinearMap.coe_mk, AddHom.coe_mk, ContinuousLinearMap.one_apply]
  rw [inner_self_eq_norm_sq_to_K, hψ]; simp

lemma ofNat_mul_eq_smul {A : Type*} [Ring A] [Algebra ℝ A] (k : ℕ) [k.AtLeastTwo] (x : A) :
    (OfNat.ofNat k : A) * x = (OfNat.ofNat k : ℝ) • x := by
  rw [Algebra.smul_def, map_ofNat]

/-- **N23 exclusion.** The fixed Gazi et al. equality box with `N` inputs per party has a
commuting-operator realisation only if `N ≤ 13`. -/
theorem gazi_box_commuting_operator_bound (n : ℕ) (hn : 0 < n)
    (P Q : Fin n → H →L[ℂ] H)
    (hP0 : ∀ i, 0 ≤ P i) (hP1 : ∀ i, P i ≤ 1) (hQ0 : ∀ j, 0 ≤ Q j) (hQ1 : ∀ j, Q j ≤ 1)
    (hPQ : ∀ i j, Commute (P i) (Q j))
    (ψ : H) (hψ : ‖ψ‖ = 1)
    (hcorr : ∀ i j, (⟪ψ, (P i * Q j) ψ⟫_ℂ).re = if i = j then 1 / 17 else 0)
    (hPm : ∀ i, (⟪ψ, P i ψ⟫_ℂ).re = 3 / 17) (hQm : ∀ j, (⟪ψ, Q j ψ⟫_ℂ).re = 3 / 17) :
    n ≤ 13 := by
  set r : ℝ := (n : ℝ)⁻¹ with hr
  have hnR : (n : ℝ) ≠ 0 := by positivity
  have hr0 : 0 ≤ r := by positivity
  set a : H →L[ℂ] H := r • ∑ i, P i
  set b : H →L[ℂ] H := r • ∑ j, Q j
  set c : H →L[ℂ] H := r • ∑ i, P i * Q i
  have hnsum : r • (∑ _i : Fin n, (1 : H →L[ℂ] H)) = 1 := by
    rw [sum_const, card_univ, Fintype.card_fin, ← Nat.cast_smul_eq_nsmul ℝ, smul_smul,
      hr, inv_mul_cancel₀ hnR, one_smul]
  -- hypotheses of `witness_nonneg`
  have hab : Commute a b :=
    ((Commute.sum_left _ _ _ fun i _ => Commute.sum_right _ _ _ fun j _ => hPQ i j).smul_left r).smul_right r
  have ha0 : 0 ≤ a := smul_nonneg hr0 (sum_nonneg fun i _ => hP0 i)
  have hb0 : 0 ≤ b := smul_nonneg hr0 (sum_nonneg fun j _ => hQ0 j)
  have ha1 : a ≤ 1 := by
    rw [← hnsum]; exact smul_le_smul_of_nonneg_left (sum_le_sum fun i _ => hP1 i) hr0
  have hb1 : b ≤ 1 := by
    rw [← hnsum]; exact smul_le_smul_of_nonneg_left (sum_le_sum fun j _ => hQ1 j) hr0
  have hc0 : 0 ≤ c :=
    smul_nonneg hr0 (sum_nonneg fun i _ => Commute.mul_nonneg (hP0 i) (hQ0 i) (hPQ i i))
  have hca : c ≤ a := by
    refine smul_le_smul_of_nonneg_left (sum_le_sum fun i _ => ?_) hr0
    have : 0 ≤ P i * (1 - Q i) :=
      Commute.mul_nonneg (hP0 i) (sub_nonneg.mpr (hQ1 i)) ((Commute.one_right _).sub_right (hPQ i i))
    rw [mul_sub, mul_one] at this; exact sub_nonneg.mp this
  have hcb : c ≤ b := by
    refine smul_le_smul_of_nonneg_left (sum_le_sum fun i _ => ?_) hr0
    have : 0 ≤ (1 - P i) * Q i :=
      Commute.mul_nonneg (sub_nonneg.mpr (hP1 i)) (hQ0 i) ((Commute.one_left _).sub_left (hPQ i i))
    rw [sub_mul, one_mul] at this; exact sub_nonneg.mp this
  have hD : 0 ≤ 1 - a - b + c := by
    have e : 1 - a - b + c = r • ∑ i, (1 - P i) * (1 - Q i) := by
      have e1 : ∀ i, (1 - P i) * (1 - Q i) = 1 - P i - Q i + P i * Q i := fun i => by noncomm_ring
      simp only [e1, sum_add_distrib, sum_sub_distrib, smul_add, smul_sub, hnsum]; rfl
    rw [e]
    exact smul_nonneg hr0 (sum_nonneg fun i _ => Commute.mul_nonneg (sub_nonneg.mpr (hP1 i))
      (sub_nonneg.mpr (hQ1 i)) ((Commute.one_right _).sub_right ((Commute.one_left _).sub_left (hPQ i i))))
  have hW := witness_nonneg hab ha0 ha1 hb0 hb1 hc0 hca hcb hD
  -- expectation
  have hE := expect_nonneg ψ hW
  have eP : ∀ i, expect ψ (P i) = 3 / 17 := hPm
  have eQ : ∀ j, expect ψ (Q j) = 3 / 17 := hQm
  have ePQ : ∀ i j, expect ψ (P i * Q j) = if i = j then 1 / 17 else 0 := hcorr
  have Ea : expect ψ a = 3 / 17 := by
    simp only [a, map_smul, map_sum, eP, sum_const, card_univ, Fintype.card_fin, nsmul_eq_mul,
      smul_eq_mul, hr]; field_simp
  have Eb : expect ψ b = 3 / 17 := by
    simp only [b, map_smul, map_sum, eQ, sum_const, card_univ, Fintype.card_fin, nsmul_eq_mul,
      smul_eq_mul, hr]; field_simp
  have Ec : expect ψ c = 1 / 17 := by
    simp only [c, map_smul, map_sum, ePQ, eq_self_iff_true, ite_true, sum_const, card_univ, Fintype.card_fin,
      nsmul_eq_mul, smul_eq_mul, hr]; field_simp
  have Eab : expect ψ (a * b) = 1 / (17 * n) := by
    have : a * b = (r * r) • ∑ i, ∑ j, P i * Q j := by
      simp only [a, b, smul_mul_smul_comm, sum_mul_sum]
    rw [this, map_smul, map_sum]
    simp only [map_sum, ePQ, sum_ite_eq, mem_univ, ite_true, sum_const, card_univ,
      Fintype.card_fin, nsmul_eq_mul, smul_eq_mul, hr]
    field_simp
  rw [map_sub, map_sub, map_sub, map_add, Ea, Eb, expect_one ψ hψ,
    ofNat_mul_eq_smul 169, ofNat_mul_eq_smul 24, map_smul, map_smul, Eab, Ec,
    smul_eq_mul, smul_eq_mul] at hE
  by_contra hlt
  push Not at hlt
  have h14 : (14 : ℝ) ≤ n := by exact_mod_cast hlt
  have hpos : (0 : ℝ) < n := by positivity
  have hb : (1 : ℝ) / (17 * n) ≤ 1 / (17 * 14) :=
    one_div_le_one_div_of_le (by norm_num) (by linarith)
  nlinarith [hb]

end N23
