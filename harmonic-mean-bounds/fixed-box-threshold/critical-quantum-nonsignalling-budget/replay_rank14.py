from fractions import Fraction as F
import sympy as s
from hashlib import sha256
# Coordinates on carrier: b_i=sqrt(13/12)*(e_i-e_13), i<=12.
# Coordinates of w_i are e_i-1/13 on first 12 entries, plus zero outer.
G=s.diag(s.Rational(13,12)*(s.eye(12)+s.ones(12)),s.eye(2));I=s.eye(14)
k=s.Rational(72927808,10**8);l=s.Rational(113081772,10**8);v=1/(12*k*k+l*l+1)
D=s.diag(*([k]*12),l,1)
raw=[[[95578465200,9457547640,-7467318],[9457547640,79770489500,-63060989],[-7467318,-63060989,49852]],[[99994949600,710644631,-496827],[710644631,5099290,69908558],[-496827,69908558,99999951100]]]
E,B=[s.Matrix(a)/10**11*(1-s.Rational(2,10**8))+s.eye(3)/10**8 for a in raw]
checks=0
def ck(x):
 global checks
 assert x;checks+=1
for A in [E,s.eye(3)-E,B,s.eye(3)-B]:
 L,d=A.LDLdecomposition(hermitian=False);ck(L*d*L.T==A);ck(all(d[i,i]>0 for i in range(3)))
W=[]
for i in range(13):
 M=s.zeros(14,3)
 for j in range(12):M[j,0]=int(i==j)-s.Rational(1,13)
 M[12,1]=1;M[13,2]=1;ck(M.T*G*M==s.eye(3));W.append(M)
A=[M*E*M.T*G for M in W];C=[M*B*M.T*G for M in W]
for X in A+C:ck(X.T*G==G*X)
ck(v*s.trace(D*D)==1)
mx=0
for i,X in enumerate(A):
 for j,Y in enumerate(C):
  a=v*s.trace(D*D*X);b=v*s.trace(D*D*Y);r=v*s.trace(D*X*D*Y)
  p=[r,a-r,b-r,1-a-b+r];q=s.Rational(int(i==j),17);tar=[q,s.Rational(3,17)-q,s.Rational(3,17)-q,s.Rational(11,17)+q];ck(sum(p)==1 and min(p)>=0);tv=sum(abs(x-y) for x,y in zip(p,tar))/2;ck(tv<s.Rational(1,2482));mx=max(mx,tv)
print('checks',checks,'max',mx,'approx',float(mx))
