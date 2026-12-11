from fractions import Fraction as F
from math import isqrt
import json
rows=[(14,'white',7733,7735,100000,343),(14,'TV',7695,7697,100000,344),(9,'white',117,119,1000,203),(9,'TV',117,119,1000,203),(10,'TV',1122,1124,10000,308)]
result=[]
for n,kind,tl,th,td,old in rows:
 l,h=F(tl,td),F(th,td); al,ah=n*l,n*h; bl,bh=1-1/al,1-1/ah; gl,gh=n-1/bl,n-1/bh
 gap={9:(F(1,9),F(1,8)),10:(F(1,9),F(9,80)),14:(F(1,13),F(13,168))}[n]
 assert gap[0]<l<h<gap[1]
 c=bl*(1-n*bh) if n==9 else gl*(1-gh)
 assert c>0
 u=n+2*n*n/bl
 b=F(n*n)/(al*al)*(bh+n*bh*bh*u*u if n==9 else (1-gl)/bl+n*u*u/bl+n*(n-1)*u**4)
 K=c*(al-1)/80
 D=isqrt(13*n-1)+1
 assert D*D>=13*n
 x=min(l/80,K/(2*b*n*(1+3*D)))
 c0=l*l*(1-2*h)**2
 W=c0*x*x
 E=1
 while not 4*F(1,10**E)<W: E+=1
 assert E<old and W>0
 # independent direct polynomial and fractional linear brackets as in frozen proof
 q,m=(F(1,17),F(3,17)) if n==14 else (F(n*n,17*n*n-80*n+64),F(3*n*n-18*n+16,17*n*n-80*n+64))
 w=1-2*m+2*q;r=q/n
 dv,wv,rv=(F(1,4)-q,F(1,2)-w,F(1,4)-r) if kind=='white' else (F(0),F(-1),1-F(1,n))
 vl,vh={(14,'white'):(1505,1506),(14,'TV'):(350,351),(9,'white'):(3646,3647),(9,'TV'):(828,829),(10,'TV'):(1415,1416)}[n,kind]
 lo,hi=F(vl,10**6),F(vh,10**6)
 A=rv*wv-dv*dv;B=r*wv+rv*w-2*q*dv;C=r*w-q*q
 f=lambda v:A*v*v+B*v+C
 t=lambda v:(q+dv*v)/(w+wv*v)
 assert f(lo)<0<f(hi) and B>0 and B+2*A*hi>0 and A<0
 assert w+wv*hi>0 and l<min(t(lo),t(hi))<=max(t(lo),t(hi))<h
 assert q-hi-F(1,10**E)>F(1,20)
 result.append(dict(n=n,kind=kind,oldE=old,newE=E,improvement_orders=old-E,D=D,x=str(x),W=str(W),W_approx=float(W),larger_decimal_step_not_certified=not 4*F(1,10**(E-1))<W))
# Pointwise grid replay; not a universal proof. Endpoint handling included.
checks=0
for t in [F(7733,100000),F(1547,20000),F(1539,20000),F(7697,100000),F(117,1000),F(119,1000),F(561,5000),F(281,2500),F(1,8),F(1,1000)]:
 k=2*t*(1-t);M=t*t+(1-t)**2;lam=(1-t)**2/M;c0=t*t*(1-2*t)**2/M
 harm=lambda x,y:2*x*y/(x+y) if x+y else F(0)
 assert 0<c0<=F(1,64) and k>=c0
 for i in range(41):
  for j in range(41):
   x,y=F(i,40),F(j,40);s=x+y
   H=lam*harm(x,y)+(1-lam)*(s-1+harm(1-x,1-y));g=x*y+t*t*(1-s)-k*H
   assert 0<=H<=s/2 and g>=0
   if s<=F(1,2):
    assert c0*(x-t)**2<=g and c0*(y-t)**2<=g and c0*(s-2*H)<=g
   else: assert c0*H<=2*g
   checks+=1
print(json.dumps(dict(rows=result,pointwise_grid_checks=checks,scope='independent exact arithmetic and finite scalar checks only; analytic proof separately required; no native execution'),indent=2))
