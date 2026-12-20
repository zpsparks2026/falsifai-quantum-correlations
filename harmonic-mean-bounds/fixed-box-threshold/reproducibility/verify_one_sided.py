from itertools import combinations, product
from collections import Counter
from fractions import Fraction
from hashlib import sha256
D=100000
values=[176685,148199,5215,134890,-5371,131324,117868,121317,117392,104412]
reps=[((),(0,1)),((0,1),()),((0,1),(0,1)),((0,1,0),()),((0,1,0),(0,)),((0,1,0,1),()),((0,1,0,2),()),((0,1,2),()),((0,1,2,0),()),((0,1,2,3),())]
rows=[('V',[0,1,0,0,-1],6204870618120040129330620),('P',[1],15984293975384177315383875),('K',[1],21549196322369779788147150),('V',[13,2,-2,0,-16],339741485248168873841790),('V',[405,75,-60,11,-512],1056929052225657723840),('T',[2048,-672,-159,43,-688],3631654749076448928),('V',[25,35,-1,-3,-64],33228186147261727394430),('T',[256,-100,-21,7,-69],278478036515795131892),('T',[512,-200,-42,13,-138],256754253036383069234),('V',[24,7,-2,-1,-32],182583968257264305186000),('V',[188,57,-19,-7,-256],2133268379524880699850)]
def orbit(a,b):
 def mask(a,b):
  s=a+b
  return len(a),len(b),sum(1<<k for k,(i,j) in enumerate(combinations(range(len(s)),2)) if s[i]==s[j])
 return min(mask(a,b),mask(a[::-1],b[::-1]))
def red(s):
 t=[]
 for x in s:
  if not t or t[-1]!=x:t.append(x)
 return tuple(t)
def key(u,v):return orbit(*(red(a[::-1]+b) for a,b in zip(u,v)))
def basis(n):
 I=((),());A=[((i,),()) for i in range(n)];B=[((),(i,)) for i in range(n)]
 AA=[((i,j),()) for i,j in product(range(n),repeat=2) if i!=j]
 C=[((i,),(i,)) for i in range(n)]
 Z=[((i,),(j,)) for i,j in product(range(n),repeat=2) if i!=j]
 W=[I]+A+B+AA+C;allW=W+Z
 assert len(set(allW))==len(allW)==1+3*n+2*n*(n-1)
 F={orbit((),()):17,orbit((0,),()):3,orbit((),(0,)):3,orbit((0,),(0,)):1}
 for z in Z:
  for w in allW:
   k=key(z,w);assert F.get(k,0)==0;F[k]=0
 K=[[key(u,v) for v in W] for u in W]
 U={key(u,v) for u in allW for v in allW}-F.keys()
 assert U=={orbit(*p) for p in reps}
 assert all(K[i][j]==K[j][i] for i in range(len(W)) for j in range(len(W)))
 return W,Z,K,F,U
def pd(G):
 M=[r[:] for r in G];prev=1;out=[]
 for k in range(len(M)):
  p=M[k][k]
  if p<=0:return False,out
  out.append(p)
  for i in range(k+1,len(M)):
   for j in range(i,len(M)):
    q,r=divmod(p*M[i][j]-M[k][i]*M[k][j],prev)
    assert r==0
    M[i][j]=M[j][i]=q
  prev=p
 return True,out
W,Z,K,F,U=basis(14);assign={orbit(*p):v for p,v in zip(reps,values)}
G=[[F[k]*D if k in F else assign[k] for k in r] for r in K]
ok,pivots=pd(G);assert ok and len(pivots)==225
digest=sha256('\n'.join(map(str,pivots)).encode()).hexdigest()
assert digest=='e34c0e3d59e96ad923e4aab1455a4d0145fd36a9d0f56e65318566da51796d19'
bad=[r[:4] for r in G[:4]];bad[1][2]=bad[2][1]=4*D;assert not pd(bad)[0]
print('n14',len(W),'positive pivots',len(pivots),'null',len(Z),'free',len(U),'pairs',(len(W)+len(Z))**2,'pivot_sha256',digest)
W,Z,K,F,U=basis(15)
alpha=lambda i:int(i==0)-int(i==1)
beta={(0,1):1,(1,0):1,(2,3):1,(3,2):1,(0,2):-1,(2,0):-1,(1,3):-1,(3,1):-1}
gamma={(0,1):1,(1,2):1,(2,0):1,(1,0):-1,(2,1):-1,(0,2):-1}
def coords(w,t):
 a,b=w;A=len(a)==1 and not b;B=len(b)==1 and not a;AA=len(a)==2 and not b;C=len(a)==len(b)==1
 if t=='T':return [int(not a and not b),int(A),int(B),int(AA),int(C)]
 if t=='V':return [alpha(a[0]) if A else 0,alpha(b[0]) if B else 0,alpha(a[0]) if AA else 0,alpha(a[1]) if AA else 0,alpha(a[0]) if C else 0]
 return [(beta if t=='P' else gamma).get(a,0) if AA else 0]
total=Counter();norm=terms=0
for t,c,w in rows:
 assert w>0
 v=[sum(x*y for x,y in zip(c,coords(u,t))) for u in W]
 support=[(i,x) for i,x in enumerate(v) if x];rr=Counter()
 for i,x in support:
  for j,y in support:rr[K[i][j]]+=x*y;terms+=1
 assert any(rr[k]!=0 for k in U) # drop-one-square control
 for k,x in rr.items():total[k]+=w*x
 norm+=w*sum(x*x for x in v)
assert all(total[k]==0 for k in U)
num=sum(total[k]*v for k,v in F.items())
assert num==-20576016485494970177414680
gap=Fraction(-num,17*norm)
assert gap==Fraction(514400412137374254435367,1529478810041910018840335471)
print('n15',len(W),'null',len(Z),'free',len(U),'pairs',(len(W)+len(Z))**2,'terms',terms,'squares',len(rows),'negative numerator',num,'normalized gap',gap)
