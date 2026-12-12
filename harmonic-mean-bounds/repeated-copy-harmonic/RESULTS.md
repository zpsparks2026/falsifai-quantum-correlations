# Exact local outputs and audit

verify_expanded.py SHA256 dff5afc7bc91506a1f559f66a7763636cefc654c4c7dbbb245984df0ebfff31e; Git blob 94b9c996407acf880a05026d8b74586cd597f43c.
replay_expanded.py SHA256 fd6bcaf9b1995cc6649410ee269498ba9f3c6830492f633ad12090cca12bc03d; Git blob 9bf928049780cac96a69daf5c27ad744f170584f.
result.json SHA256 529a7a0e45d0194481a721d342a876fb1892b15bf8f9f0e2ea20c97d897f93e0; raw Git blob f6eaecd0ac89aa23984896d5e793a732e5b79989. Archive result.json.gz.b64 contains complete raw stdout (gzip mtime zero, base64).
replay.json SHA256 839af9b4d62adad78dceae39d5211418ad3d8265621ffde88bb990ebb602f6e6; Git blob 2cea7fd59e9b100d56d21e5280fd939d4f068175.
Initial failing cover without E1/E8 mixtures: 9 TV, k interval [109/288,583/1536], l interval [9/1024,5/512], depth 18; no valid envelope accepted the entire rectangle. No theorem counterexample. Initial grid exploration using E1/E5/E8/E9/E10 and mixtures was diagnostic only. Final accepted run: 57/79/8 cells, 27360/37920/3840 coefficient assertions; all three E1-only negative controls passed. Replay: 9000 random signed integer couplings, 27001 assertions (includes an explicit arithmetic endpoint-control inequality), 100 exact tensor split controls, seed 20261211. The controls are author-side, not independent validation. Full exploratory grid stdout not included; complete final proof outputs preserved.
