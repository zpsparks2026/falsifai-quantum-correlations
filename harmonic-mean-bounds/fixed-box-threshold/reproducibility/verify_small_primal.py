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

# Smaller assignment from the final section of CONSOLIDATED.md.
D=1000
values=[1767,1482,52,1349,-54,1313,1179,1213,1174,1044]
W,Z,K,F,U=basis(14);assign={orbit(*p):v for p,v in zip(reps,values)}
G=[[F[k]*D if k in F else assign[k] for k in r] for r in K]
ok,pivots=pd(G);assert ok and len(pivots)==225
print('smaller assignment: 225 positive pivots, 182 null columns')
print('pivot_sha256',sha256('\n'.join(map(str,pivots)).encode()).hexdigest())
