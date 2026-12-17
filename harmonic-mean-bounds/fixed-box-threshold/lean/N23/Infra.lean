import Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Instances
import Mathlib.Algebra.Polynomial.Eval.Defs
import Mathlib.Algebra.Polynomial.Eval.Coeff
import Mathlib.Analysis.InnerProductSpace.StarOrder
import Mathlib.Analysis.CStarAlgebra.ContinuousLinearMap
import Mathlib.Tactic.Ring
import Mathlib.Tactic.NoncommRing

/-!
# N23 infrastructure: evaluating two-variable integer polynomials at commuting positive contractions

`Φ a b` evaluates `ℤ[X][Y]` at `X ↦ a`, `Y ↦ b` in a C⋆-algebra when `a` and `b` commute.
Positivity of images is closed under sums, products, natural multiples and powers.
-/

open Polynomial

namespace N23

variable {A : Type*} [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A]

/-- inner evaluation `ℤ[X] → A`, `X ↦ a`. -/
noncomputable def φ₁ (a : A) : ℤ[X] →+* A :=
  eval₂RingHom' (Int.castRingHom A) a (fun n => by simpa using (Int.cast_commute n a))

lemma φ₁_commute (a b : A) (hab : Commute a b) (p : ℤ[X]) : Commute (φ₁ a p) b := by
  induction p using Polynomial.induction_on with
  | C n => simp [φ₁]
  | add p q hp hq => simpa [map_add] using hp.add_left hq
  | monomial n z ih =>
    have : φ₁ a (C z * X ^ (n + 1)) = (z : A) * a ^ (n + 1) := by
      rw [map_mul, map_pow]; simp [φ₁]
    rw [this]
    exact (Int.cast_commute z b).mul_left (hab.pow_left _)

/-- outer evaluation `ℤ[X][Y] → A`, `C X ↦ a`, `Y ↦ b`. -/
noncomputable def Φ (a b : A) (hab : Commute a b) : ℤ[X][X] →+* A :=
  eval₂RingHom' (φ₁ a) b (φ₁_commute a b hab)

variable (a b : A) (hab : Commute a b)

@[simp] lemma Φ_xa : Φ a b hab (C X) = a := by simp [Φ, φ₁]
@[simp] lemma Φ_xb : Φ a b hab X = b := by simp [Φ]

lemma Φ_commute (p q : ℤ[X][X]) : Commute (Φ a b hab p) (Φ a b hab q) := by
  show Φ a b hab p * Φ a b hab q = Φ a b hab q * Φ a b hab p
  rw [← map_mul, ← map_mul, mul_comm]

/-- `Pos p` : the image of `p` is a positive element. -/
def Pos (p : ℤ[X][X]) : Prop := 0 ≤ Φ a b hab p

variable {a b hab}

lemma Pos.add {p q : ℤ[X][X]} (hp : Pos a b hab p) (hq : Pos a b hab q) : Pos a b hab (p + q) := by
  unfold Pos at *; rw [map_add]; exact add_nonneg hp hq

lemma Pos.mul {p q : ℤ[X][X]} (hp : Pos a b hab p) (hq : Pos a b hab q) : Pos a b hab (p * q) := by
  unfold Pos at *; rw [map_mul]; exact Commute.mul_nonneg hp hq (Φ_commute a b hab p q)

lemma Pos.pow {p : ℤ[X][X]} (hp : Pos a b hab p) : ∀ n : ℕ, Pos a b hab (p ^ n)
  | 0 => by unfold Pos; simp
  | n + 1 => by rw [pow_succ]; exact (Pos.pow hp n).mul hp

lemma Pos.natCast (n : ℕ) : Pos a b hab (n : ℤ[X][X]) := by
  unfold Pos; simp

lemma Pos.nsmul {p : ℤ[X][X]} (n : ℕ) (hp : Pos a b hab p) : Pos a b hab ((n : ℤ[X][X]) * p) :=
  (Pos.natCast n).mul hp

/-- images of integer polynomials in commuting self-adjoint elements are self-adjoint. -/
lemma Φ_selfAdjoint (ha : IsSelfAdjoint a) (hb : IsSelfAdjoint b) (p : ℤ[X][X]) :
    IsSelfAdjoint (Φ a b hab p) := by
  have inner : ∀ r : ℤ[X], IsSelfAdjoint (φ₁ a r) := by
    intro r
    induction r using Polynomial.induction_on with
    | C n => simp [φ₁]
    | add p q hp hq => simpa [map_add] using hp.add hq
    | monomial n z _ =>
      have : φ₁ a (C z * X ^ (n + 1)) = (z : A) * a ^ (n + 1) := by
        rw [map_mul, map_pow]; simp [φ₁]
      rw [this]
      exact (IsSelfAdjoint.commute_iff (by simp) (ha.pow _)).mp (Int.cast_commute z _)
  induction p using Polynomial.induction_on with
  | C r => simpa [Φ] using inner r
  | add p q hp hq => simpa [map_add] using hp.add hq
  | monomial n r _ =>
    have : Φ a b hab (C r * X ^ (n + 1)) = φ₁ a r * b ^ (n + 1) := by
      rw [map_mul, map_pow]; simp [Φ]
    rw [this]
    exact (IsSelfAdjoint.commute_iff (inner r) (hb.pow _)).mp ((φ₁_commute a b hab r).pow_right _)

lemma Pos.sq (ha : IsSelfAdjoint a) (hb : IsSelfAdjoint b) (p : ℤ[X][X]) : Pos a b hab (p ^ 2) := by
  unfold Pos; rw [map_pow, _root_.sq]
  have h := Φ_selfAdjoint (hab := hab) ha hb p
  simpa [h.star_eq] using star_mul_self_nonneg (Φ a b hab p)

end N23
