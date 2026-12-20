import base64,zlib,struct,hashlib,itertools as it
from fractions import Fraction
n=14
raw=zlib.decompress(base64.b64decode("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"))
assert hashlib.sha256(raw).hexdigest()=="686c8826d601ebf9da3c944ef6e0a068da012e67292a00c337ff71e5265c2150"
u=struct.unpack("<4070h",raw);V=[u[i:i+407] for i in range(0,len(u),407)]
W=[3896303179750350243966646455686194636773,1064090673039072425735317709746562470820,1138162622892551352889767768858076907440,13833800772460190732408868124074709321596,3624637068736833290132302354881737307772,39841925269283533901433336521148392888018,61164492458846059890642290783114632481436,27340522439150945480563275227231381141528,15868723808107773776240888969518299944560,36825653249985022674867283259111642874388]
assert len(V)==len(W)==10 and all(w>0 for w in W)
def key(word):
 out=[]
 for swap,rev in it.product([0,1],repeat=2):
  w=word[::-1] if rev else word
  seq=[]
  for party in [swap,1-swap]:
   p=[j for b,j in w if b==party]
   seq.append(tuple(j for k,j in enumerate(p) if k==0 or p[k-1]!=j))
  rename={};out.append(tuple(tuple(rename.setdefault(j,len(rename)) for j in p) for p in seq))
 return min(out)
I=();A=[((0,i),) for i in range(n)];B=[((1,i),) for i in range(n)]
AA=[A[i]+A[j] for i in range(n) for j in range(n) if i!=j];BB=[B[i]+B[j] for i in range(n) for j in range(n) if i!=j]
AB=[A[i]+B[i] for i in range(n)];Z=[A[i]+B[j] for i in range(n) for j in range(n) if i!=j]
words=[I]+A+B+AA+BB+AB;allwords=words+Z
assert len(words)==407 and len(allwords)==589
assert all(len(v)==len(words) for v in V)
fixed={key(I):17,key(A[0]):3,key(AB[0]):1}
for z in Z:
 for u in allwords:
  k=key(z[::-1]+u);assert fixed.get(k,0)==0;fixed[k]=0
keys=[[key(u[::-1]+v) for v in words] for u in words]
free=set(k for row in keys for k in row)-fixed.keys();assert len(free)==9
def row(v):
 d={}
 for i,a in enumerate(v):
  if not a:continue
  for j,b in enumerate(v):
   if not b:continue
   k=keys[i][j];d[k]=d.get(k,0)+a*b
 return d
R=[row(v) for v in V];summed={}
for w,r in zip(W,R):
 for k,v in r.items():summed[k]=summed.get(k,0)+w*v
assert all(summed.get(k,0)==0 for k in free)
num=sum(summed.get(k,0)*v for k,v in fixed.items())
assert num==-31932157261123920387633727392209371576700464
norm=sum(w*sum(t*t for t in v) for w,v in zip(W,V))
gap=Fraction(-num,17*norm)
assert gap==Fraction(3991519657640490048454215924026171447087558,66639254749897359395580691549636994323046771567)
assert any(R[0].get(k,0)!=0 for k in free)
assert sum(summed.get(k,0)*(3 if k==key(AB[0]) else v) for k,v in fixed.items())!=num
print("vectors",len(V),"basis",len(words),"null columns",len(Z),"fixed orbit count",len(fixed),"free orbits",len(free))
print("free residuals all zero; all weights positive; controls: 2")
print("negative numerator",num)
print("positive normalized gap",gap)
