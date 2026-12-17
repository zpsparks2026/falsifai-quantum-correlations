import N23.Cert

/-!
# N23: the operator inequality behind the fixed Gazi equality-box threshold

For commuting positive contractions `a, b` in a C⋆-algebra and any `c` with
`0 ≤ c`, `c ≤ a`, `c ≤ b`, `0 ≤ 1 - a - b + c` (no commutation assumed for `c`),

  `0 ≤ 169 * (a * b) + 1 - a - b - 24 * c`.

Proof: two splitting identities (conjugations by polynomial multipliers in `a, b`) bound `c`,
and the remaining commutative part is the exact certificate `cert_identity`.
-/

open Polynomial

namespace N23

variable {A : Type*} [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A]

/-- the scaled multipliers of the two splittings. -/
noncomputable def K2 : ℤ[X][X] := 2000 - K1
noncomputable def K4 : ℤ[X][X] := 1000 - K3

/-- commutative parts of the two splittings. -/
noncomputable def H1p : ℤ[X][X] := 2 * (K1 * C X * K1) + 2 * (K2 * X * K2)
noncomputable def H2p : ℤ[X][X] :=
  (K3 - K4) * (1 - C X - X) * (K3 - K4) + 2 * (K3 * X * K3) + 2 * (K4 * C X * K4)

/-- the scaled witness polynomial equals the certificate's positive side. -/
theorem poly_eq :
    (38063308800000000 : ℤ[X][X]) * (169 * (C X * X) + 1 - C X - X)
      - 226096054272 * H1p - 9135194112 * H2p = certRHS := by
  rw [← cert_identity]
  unfold certLHS H1p H2p K2 K4 K1 K3 xs xd
  ring

section
variable {a b : A} {hab : Commute a b}

lemma pos_of_eq {p : ℤ[X][X]} {x : A} (h : Φ a b hab p = x) (hx : 0 ≤ x) : Pos a b hab p := by
  unfold Pos; rw [h]; exact hx

theorem certRHS_pos (ha0 : 0 ≤ a) (ha1 : a ≤ 1) (hb0 : 0 ≤ b) (hb1 : b ≤ 1) :
    Pos a b hab certRHS := by
  have hsa : IsSelfAdjoint a := IsSelfAdjoint.of_nonneg ha0
  have hsb : IsSelfAdjoint b := IsSelfAdjoint.of_nonneg hb0
  have h1a : (0 : A) ≤ 1 - a := sub_nonneg.mpr ha1
  have h1b : (0 : A) ≤ 1 - b := sub_nonneg.mpr hb1
  have hs : Pos a b hab xs := pos_of_eq (x := a + b) (by simp [xs]) (add_nonneg ha0 hb0)
  have h2s : Pos a b hab (2 - xs) := pos_of_eq (x := (1 - a) + (1 - b))
    (by simp only [xs, map_sub, map_add, map_ofNat, Φ_xa, Φ_xb]; rw [← one_add_one_eq_two]; abel) (add_nonneg h1a h1b)
  have hm : Pos a b hab (xs - xd) := pos_of_eq (x := a + a)
    (by simp [xs, xd]; noncomm_ring) (add_nonneg ha0 ha0)
  have hp : Pos a b hab (xs + xd) := pos_of_eq (x := b + b)
    (by simp [xs, xd]; noncomm_ring) (add_nonneg hb0 hb0)
  have hm' : Pos a b hab (2 - xs + xd) := pos_of_eq (x := (1 - a) + (1 - a))
    (by simp only [xs, xd, map_sub, map_add, map_ofNat, Φ_xa, Φ_xb]; rw [← one_add_one_eq_two]; abel) (add_nonneg h1a h1a)
  have hp' : Pos a b hab (2 - xs - xd) := pos_of_eq (x := (1 - b) + (1 - b))
    (by simp only [xs, xd, map_sub, map_add, map_ofNat, Φ_xa, Φ_xb]; rw [← one_add_one_eq_two]; abel) (add_nonneg h1b h1b)
  have q1 := Pos.sq (hab := hab) hsa hsb (13 * xs - 2)
  have q2 := Pos.sq (hab := hab) hsa hsb (xs - 1)
  have q3 := Pos.sq (hab := hab) hsa hsb xd
  unfold certRHS
  refine Pos.add (Pos.add (Pos.add ?_ ?_) ?_) ?_
  · exact Pos.nsmul 4 ((q1.mul q2).mul (G0_pos hs h2s))
  · exact Pos.nsmul 4 ((q3.mul q2).mul (G1_pos hs h2s))
  · exact ((hm.mul hp).mul q1).mul (T2_pos hs h2s)
  · exact ((hm'.mul hp').mul q1).mul (T3_pos hs h2s)

end

lemma nat_mul_nonneg {x : A} (n : ℕ) (hx : 0 ≤ x) : 0 ≤ (n : A) * x := by
  rw [← nsmul_eq_mul]; exact nsmul_nonneg hx n

lemma two_conj_nonneg {x k : A} (hx : 0 ≤ x) (hk : IsSelfAdjoint k) : 0 ≤ 2 * (k * x * k) := by
  rw [two_mul]; have := hk.conjugate_nonneg hx; exact add_nonneg this this

/-- **Main operator inequality** (the `t = 1/13` witness, scaled by `169`). -/
theorem witness_nonneg {a b c : A} (hab : Commute a b)
    (ha0 : 0 ≤ a) (ha1 : a ≤ 1) (hb0 : 0 ≤ b) (hb1 : b ≤ 1)
    (hc0 : 0 ≤ c) (hca : c ≤ a) (hcb : c ≤ b) (hD : 0 ≤ 1 - a - b + c) :
    0 ≤ 169 * (a * b) + 1 - a - b - 24 * c := by
  have hsa : IsSelfAdjoint a := IsSelfAdjoint.of_nonneg ha0
  have hsb : IsSelfAdjoint b := IsSelfAdjoint.of_nonneg hb0
  have hk12 : Φ a b hab K1 + Φ a b hab K2 = 2000 := by
    rw [← map_add, K2, add_sub_cancel, map_ofNat]
  have hk34 : Φ a b hab K3 + Φ a b hab K4 = 1000 := by
    rw [← map_add, K4, add_sub_cancel, map_ofNat]
  set k1 := Φ a b hab K1
  set k2 := Φ a b hab K2
  set k3 := Φ a b hab K3
  set k4 := Φ a b hab K4
  have sk1 : IsSelfAdjoint k1 := Φ_selfAdjoint hsa hsb _
  have sk2 : IsSelfAdjoint k2 := Φ_selfAdjoint hsa hsb _
  have sk3 : IsSelfAdjoint k3 := Φ_selfAdjoint hsa hsb _
  have sk4 : IsSelfAdjoint k4 := Φ_selfAdjoint hsa hsb _
  have sk12 : IsSelfAdjoint (k1 - k2) := sk1.sub sk2
  have sk34 : IsSelfAdjoint (k3 - k4) := sk3.sub sk4
  have hac : (0 : A) ≤ a - c := sub_nonneg.mpr hca
  have hbc : (0 : A) ≤ b - c := sub_nonneg.mpr hcb
  -- first splitting
  set X1 := (k1 - k2) * c * (k1 - k2) + 2 * (k1 * (a - c) * k1) + 2 * (k2 * (b - c) * k2)
  have hX1 : 0 ≤ X1 :=
    add_nonneg (add_nonneg (sk12.conjugate_nonneg hc0) (two_conj_nonneg hac sk1))
      (two_conj_nonneg hbc sk2)
  have eX1 : X1 = Φ a b hab H1p - 4000000 * c := by
    have : X1 = 2 * (k1 * a * k1) + 2 * (k2 * b * k2) - (k1 + k2) * c * (k1 + k2) := by
      simp only [X1]; noncomm_ring
    rw [this, hk12]
    simp only [H1p, map_add, map_mul, map_ofNat, Φ_xa, Φ_xb, k1, k2]
    noncomm_ring
  -- second splitting
  set X2 := (k3 - k4) * (1 - a - b + c) * (k3 - k4) + 2 * (k3 * (b - c) * k3)
    + 2 * (k4 * (a - c) * k4)
  have hX2 : 0 ≤ X2 :=
    add_nonneg (add_nonneg (sk34.conjugate_nonneg hD) (two_conj_nonneg hbc sk3))
      (two_conj_nonneg hac sk4)
  have eX2 : X2 = Φ a b hab H2p - 1000000 * c := by
    have : X2 = (k3 - k4) * (1 - a - b) * (k3 - k4) + 2 * (k3 * b * k3) + 2 * (k4 * a * k4)
        - (k3 + k4) * c * (k3 + k4) := by
      simp only [X2]; noncomm_ring
    rw [this, hk34]
    simp only [H2p, map_add, map_sub, map_mul, map_one, map_ofNat, Φ_xa, Φ_xb, k3, k4]
    noncomm_ring
  -- the certificate
  have hP : 0 ≤ Φ a b hab certRHS := certRHS_pos ha0 ha1 hb0 hb1
  have ePoly := congrArg (Φ a b hab) poly_eq
  simp only [map_sub, map_mul, map_add, map_one, map_ofNat, Φ_xa, Φ_xb] at ePoly
  have key : ((38063308800000000 : ℕ) : A) * (169 * (a * b) + 1 - a - b - 24 * c)
      = Φ a b hab certRHS + ((226096054272 : ℕ) : A) * X1 + ((9135194112 : ℕ) : A) * X2 := by
    rw [← ePoly, eX1, eX2]
    push_cast
    noncomm_ring
  have h4 : 0 ≤ ((38063308800000000 : ℕ) : A) * (169 * (a * b) + 1 - a - b - 24 * c) := by
    rw [key]
    exact add_nonneg (add_nonneg hP (nat_mul_nonneg _ hX1)) (nat_mul_nonneg _ hX2)
  set L := 169 * (a * b) + 1 - a - b - 24 * c
  rw [← nsmul_eq_mul, ← Nat.cast_smul_eq_nsmul ℝ] at h4
  have : L = (1 / (38063308800000000 : ℝ)) • (((38063308800000000 : ℕ) : ℝ) • L) := by
    rw [smul_smul]; norm_num
  rw [this]
  exact smul_nonneg (by norm_num) h4

end N23
