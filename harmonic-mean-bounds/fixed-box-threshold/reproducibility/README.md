# Standalone exact supplemental replays for N23

Zach Sparks / falsIF.ai; GPT-6.2-assisted packaging, 19 December 2026 Central. Source: [consolidated proof](https://github.com/zpsparks2026/falsifai-quantum-correlations/blob/18d5ac8cd5a56f6e712b7160f1b04cc8b7e1ef5f/harmonic-mean-bounds/fixed-box-threshold/CONSOLIDATED.md), blob 1297b59fa238937983503ff57a56cfa1b6a63f73. No new numerical claim.

Run from this directory with Python 3, without `-O` (assertions are proof checks):

```sh
python3 verify_q2.py
python3 verify_affine.py
python3 verify_one_sided.py
python3 verify_small_primal.py
```

The first three scripts and JSON are literal fenced-block extractions (including final newline); respective line ranges 154–206, 290–372, 399–478 and 255–286 in the pinned consolidated Markdown. Historical outputs are separate transcriptions from lines 210–214, 377–379 and 483–486, NOT fresh logs. The historical one-sided output came from a longer implementation; its formatting and some diagnostic lines differ from the abbreviated equivalent script. The small-primal script reuses the preceding exact basis and Bareiss functions with the denominator-1000 assignment, not a new proof claim. All four scripts require only the standard library; the affine JSON must be in the working directory. The original main theorem verifier is ../verify.cjs.

This packaging session checked extraction and JSON parsing and separately replayed the small primal's full block congruence with bounded exact integer arithmetic (225 basis, 182 null columns, 120 cross-group checks, all 13 standard copies and 5/7 residual scalings; Bareiss determinants using BigInt). The standalone small-primal Python script was subsequently reconstructed locally byte-identical to the committed Git blob c2afa481255dc17d6e4ffb013e024fcb54835d39 (SHA-256 d1acb5b072d834a8f974e8f4eb7370b755ecd8ec2fbae413e232e18d4299d535) and actually executed: all 225 exact leading principal pivots positive, 182 null columns, pivot SHA-256 e28aec5bf1234aed1bd7552d923840a59e2ece9a8e743b02f3107ee484b446b3. See small_primal_fresh_output.txt. The other three extracted Python scripts have not been newly executed in this session; local DNS access to the raw public source failed. Historical results are not native receipts. See the consolidated source for the mathematical transfer, attribution and limitations. [Catalogue N23](https://openquantumproblems.com/p/N23) remains Claimed solved, not full Lean certified or peer reviewed. The separate historical partial Lean development is pinned at 70a107a28972c681386cca0d383cfe1de86211b8. No Governor release or native R2 admission is asserted.
