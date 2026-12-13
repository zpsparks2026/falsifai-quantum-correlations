"""Exact continuous interval information certificate, derived from PR31/32.
Requires the three coupled scalar inequalities verified by coupled_scalar.py,
and the inherited PR31 and joint-outer certificates. Run without -O.
"""
from fractions import Fraction as F
from math import isqrt
import json,sys
checks=0
SQ=10**9; LG=10**15
K=F(155,169);E=237*K;C=288*K;BAD=252*K;O=22*K

def check(v):
 global checks
 assert v
 checks+=1

def root(v):
 j=isqrt(v.numerator*SQ*SQ//v.denominator);l=F(j,SQ);u=F(j+1,SQ)
 check(l*l<=v<u*u);return l,u

# Fixed-point log series: floor recurrence loses <2 integer units per power
# since z^2<=1/9; flooring each quotient loses <1 more. 18 terms,
# times two, lose <108 units; the omitted tail is <1 unit.
check(2*F(1,3)**37/(37*(1-F(1,9)))*LG<1)
def ln_unit(y):
 check(1<=y<=2)
 a=y.numerator-y.denominator;b=y.numerator+y.denominator
 t=LG*a//b; a2=a*a;b2=b*b; total=0
 for j in range(18):
  total+=t//(2*j+1);t=t*a2//b2
 return 2*total,2*total+109
L2=ln_unit(F(2))
def log2(x):
 check(x>=1)
 n=x.numerator;d=x.denominator;j=max(0,n.bit_length()-d.bit_length()-1)
 d<<=j
 while n>2*d:d<<=1;j+=1
 l,u=ln_unit(F(n,d))
 return F(j*LG+l*LG//L2[1],LG),F(j*LG-(-u*LG//L2[0]),LG)
def entropy(p,upper=False):
 return F(0) if p==0 else p*log2(1/p)[int(upper)]

def bound(den,step=50,rstep=5,coupled=True):
 e=F(1,den);ro=root(O)[1];L=root(e)[1];rootO=root(O*e)[1]
 outer=max(F(0),F(2,17)-rootO-(1+K*F(169,24))*e)
 Lout=[F(0),outer,max(2*outer,F(4,17)-rootO-(1+2*K*F(169,24))*e)]
 base=[F(0)]+[root(m*(F(1,17)-e))[0] for m in range(1,14)]
 up=[F(0)]+[root(m*(F(1,17)+e))[1] for m in range(1,14)]
 sqrt156=root(F(156))[1];log14=log2(F(14))[1]
 rtop=isqrt(O.numerator*rstep*rstep//O.denominator)+1;check(F(rtop,rstep)**2>O)
 worst=F(100);worst_idx=None;cells=0
 for i in range(rtop if coupled else 1):
  rl=F(i,rstep);rh=min(F(i+1,rstep),ro) if coupled else ro
  EE=min(E,256*K-rl*rl) if coupled else E
  CC=min(C,294*K-rl*rl) if coupled else C
  BB=min(BAD,253*K-rl*rl) if coupled else BAD
  check(EE>0 and CC>0 and BB>0)
  ou=F(2,17)+e+rh*L
  Uout=[F(0),ou,min(2*ou,F(4,17)+e+rootO)]
  top=isqrt(EE.numerator*step*step//EE.denominator)+1;check(F(top,step)**2>EE)
  for j in range(top):
   lo=F(j,step);hi=F(j+1,step)
   if lo*lo>EE:continue
   b=root(EE-lo*lo)[1]
   core=[max(F(0),v-hi*L)**2 for v in base]
   cu=[F(0)]+[(v+hi*L)**2 for v in up[1:]]
   d=e*min(BB+(sqrt156+b)**2,156+CC+2*sqrt156*b-lo*lo)
   check(0<d<F(14,15))
   pref=[F(0)]+[max(min(F(1),d+cu[k-r]+Uout[r],1-core[13-k+r]-Lout[2-r]) for r in range(max(0,k-13),min(2,k)+1)) for k in range(1,15)]+[F(1)]
   def slope(i,j):return (pref[j]-pref[i])/(j-i)
   hull=[]
   for a in range(16):
    while len(hull)>1 and slope(hull[-2],hull[-1])<slope(hull[-1],a):hull.pop()
    hull.append(a)
   v=[]
   for a,bidx in zip(hull,hull[1:]):v.extend([slope(a,bidx)]*(bidx-a))
   check(len(v)==15 and sum(v)==1 and all(v[i]>=v[i+1] for i in range(14)) and v[-1]>=0)
   for a in range(15):check(sum(v[:a+1])>=pref[a+1])
   H=sum((bidx-a)*entropy(slope(a,bidx)) for a,bidx in zip(hull,hull[1:]))
   net=H-entropy(d,True)-entropy(1-d,True)-d*log14
   if net<worst:worst=net;worst_idx=(i,j)
   cells+=1
 return dict(den=den,step=step,rstep=rstep,cells=cells,worst_idx=worst_idx,information_floor_1e6=worst.numerator*10**6//worst.denominator),worst
if __name__=='__main__':
 den=int(sys.argv[1]) if len(sys.argv)>1 else 13200
 result,worst=bound(den);print(json.dumps(dict(checks=checks,**result),sort_keys=True),flush=True)
 check(worst>F(16,5))
 control,cw=bound(den,50,5,False);check(cw<F(16,5))
 print(json.dumps(dict(checks=checks,**result,without_coupling_control=control),sort_keys=True))
