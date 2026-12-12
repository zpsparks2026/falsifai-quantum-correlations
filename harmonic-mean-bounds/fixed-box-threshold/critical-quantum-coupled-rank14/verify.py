from fractions import Fraction as F
from itertools import combinations
import json
k=F(68391931,100000000);u=1/(12*k*k+2);c=k*k*u
E=[[F(v,10**11) for v in row] for row in [[97793295100,4979598000,344301908],[4979598000,88756979100,8740669],[344301908,8740669,1213087]]]
# contract away from PSD boundary (strict margin against input rounding)
E=[[(1-F(2,10**8))*E[i][j]+(F(1,10**8) if i==j else 0) for j in range(3)] for i in range(3)]
checks=0
def ck(b):
 global checks
 assert b
 checks+=1
def det(A):
 if not A:return F(1)
 return sum((-1)**j*A[0][j]*det([row[:j]+row[j+1:] for row in A[1:]]) for j in range(len(A)))
for A in (E,[[int(i==j)-E[i][j] for j in range(3)] for i in range(3)]):
 for l in range(1,4):
  for I in combinations(range(3),l):ck(det([[A[i][j] for j in I] for i in I])>0)
ck(c>0 and u>0 and 12*c+2*u==1)
B=[[E[i][j] for j in (0,2,1)] for i in (0,2,1)]
m=c*E[0][0]+u*(E[1][1]+E[2][2]);dist=[];probs=[]
for rho,q in [(F(1),F(1,17)),(-F(1,12),F(0))]:
 a=[k*rho,F(1),F(1)]
 r=u*sum(E[i][j]*B[i][j]*a[i]*a[j] for i in range(3) for j in range(3))
 p=[r,m-r,m-r,1-2*m+r];target=[q,F(3,17)-q,F(3,17)-q,F(11,17)+q];ck(all(x>=0 for x in p) and sum(p)==1)
 e=sum(abs(x-y) for x,y in zip(p,target))/2;ck(e<F(1,2464));dist.append(e);probs.append([str(x) for x in p])
ck(F(1,2464)<F(1,2448))
# negative control: a perturbation to a diagonal entry breaks positivity
bad=[r[:] for r in E];bad[2][2]=0;ck(det(bad)<0)
print(json.dumps(dict(checks=checks,TV=[str(x) for x in dist],TV_approx=[float(x) for x in dist],upper_bound='1/2464',probabilities=probs),sort_keys=True))
