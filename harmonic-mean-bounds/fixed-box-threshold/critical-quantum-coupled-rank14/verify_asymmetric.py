from fractions import Fraction as F
from itertools import combinations
import json
k=F(72927808,10**8);l=F(113081772,10**8);v=1/(12*k*k+l*l+1);u=l*l*v;c=k*k*v
raw=[[[95578465200,9457547640,-7467318],[9457547640,79770489500,-63060989],[-7467318,-63060989,49852]],[[99994949600,710644631,-496827],[710644631,5099290,69908558],[-496827,69908558,99999951100]]]
E,B=[[[F(a[i][j],10**11)*(1-F(2,10**8))+(F(1,10**8) if i==j else 0) for j in range(3)] for i in range(3)] for a in raw]
checks=0
def ck(b):
 global checks
 assert b
 checks+=1
def det(A):
 if not A:return F(1)
 return sum((-1)**j*A[0][j]*det([r[:j]+r[j+1:] for r in A[1:]]) for j in range(len(A)))
for A in (E,B):
 for M in (A,[[int(i==j)-A[i][j] for j in range(3)] for i in range(3)]):
  for n in range(1,4):
   for I in combinations(range(3),n):ck(det([[M[i][j] for j in I] for i in I])>0)
ck(c>0 and u>0 and v>0 and 12*c+u+v==1)
a,b=[sum(w*M[i][i] for i,w in enumerate((c,u,v))) for M in (E,B)]
dist=[]
for rho,q in [(F(1),F(1,17)),(-F(1,12),F(0))]:
 z=[k*rho,l,F(1)]
 r=v*sum(E[i][j]*B[i][j]*z[i]*z[j] for i in range(3) for j in range(3))
 p=[r,a-r,b-r,1-a-b+r];target=[q,F(3,17)-q,F(3,17)-q,F(11,17)+q];ck(all(x>=0 for x in p) and sum(p)==1)
 d=sum(abs(x-y) for x,y in zip(p,target))/2;ck(d<F(1,2482));dist.append(d)
ck(F(1,2482)<F(1,2464)<F(1,2448))
bad=[r[:] for r in E];bad[2][2]=0;ck(det(bad)<0)
print(json.dumps(dict(checks=checks,TV=[str(x) for x in dist],TV_approx=[float(x) for x in dist],upper_bound='1/2482'),sort_keys=True))
