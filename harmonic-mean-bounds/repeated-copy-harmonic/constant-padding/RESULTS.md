# Constant-padding exact outputs

verify_constant_cover.py SHA256 896ecbac9f1b81a88ac320b8ef452128539f69503b1d3480de73167adbd11d55; blob 6389c3a85d6d75cfa3e5265bcab136e466d2fa88.
replay_constant_cover.py SHA256 bea8b4c8e479021ddd8948ee0fe4e6e9e139c942e84d879761d9232ca994c200; blob 77cba6cd09e6e8144bb372a129db3d4c97b33121.
constant_exact.py SHA256 c2f9c765322060294320de6f936dbfbc6896b3377d9ae44d025df9f9eacfc569; blob 029611477e8b36ea073376248d8bb601d5d6614e.
constant_cover.json SHA256 eff0107ced8cbc95aae1ed9e99dad640abfbc1c034f3b7d8a64ed25b3932599b; blob 7ac08f3744e89a2e8f3fd93bdc55ea8158168ed8. Complete stdout encoded gzip+base64 in constant_cover.json.gz.b64.
constant_exact.json SHA256 4821d965034edbbaf659aaa85bc697c7ea0488ee33350c92e9aa31385639c57d; blob fcd2d7f5714942534e60ef87d90b51f5523811b7. Complete stdout encoded gzip+base64 in constant_exact.json.gz.b64.
replay_constant_cover.json SHA256 02ef931e5cc2ae03dffc1a3d438a6ca75bdb7816a27d487ebde3192befda1fb6; blob bf7ac11576f55e7b09411da3b8708e50eb980ac5.
To decompress the output archives, use gzip.decompress(base64.b64decode(Path(filename).read_text())).

Numerical discovery (not a proof): 120 active-set SLSQP starts, 92 converged under specified criterion; 28 did not. All five minimum residuals at numerical rounding of zero: -4.3368e-19, -7.9797e-17, -1.7347e-18, -1.1102e-16, -1.7347e-18 respectively. Constant-containing first derivatives positive numerically, then proved exactly. Seed 20261212. Raw exploratory stdout SHA256 d898fe2323450a43a62ff527c7c1f43ee49dbcb522d2519edd6f90ef335fb5f4; full numerical file not transferred to remote; proof outputs fully archived. Failure: entrywise positivity disproved, comparison-matrix certificate solves it. No native run or new numerical record.
