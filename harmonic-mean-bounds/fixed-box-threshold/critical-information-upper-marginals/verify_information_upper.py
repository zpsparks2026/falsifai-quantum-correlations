"""Exact information bound extending PR31, pinned 12e1c5c5992107cd881b956427a7503d17aad90d.
No numerical optimizer or floating arithmetic. Run without -O.
"""
from fractions import Fraction as F
from math import isqrt
import json
checks=0
SQ=10**9; LG=10**12
K=F(155,169); E=237*K; C=288*K; BAD=252*K; O=22*K

def check(v):
 global checks
 assert v
 checks+=1

def root(v):
 j=isqrt(v.numerator*SQ*SQ//v.denominator);l=F(j,SQ);u=F(j+1,SQ)
 check(l*l<=v<u*u);return l,u

def ln_unit(y):
 check(1<=y<=2);z=(y-1)/(y+1);z2=z*z;term=z;tot=F(0)
 for j in range(18):tot+=term/(2*j+1);term*=z2
 l=2*tot;u=l+2*term/(37*(1-z2))
 return F(l.numerator*LG//l.denominator,LG),F(-(-u.numerator*LG//u.denominator),LG)

L2=ln_unit(F(2))
def log2(x):
 check(x>=1);j=0
 while x>2:x/=2;j+=1
 l,u=ln_unit(x);l=j+l/L2[1];u=j+u/L2[0]
 return F(l.numerator*LG//l.denominator,LG),F(-(-u.numerator*LG//u.denominator),LG)

def entropy(p,upper=False):
 return F(0) if p==0 else p*log2(1/p)[int(upper)]

def bound(den,step=100,use_upper=True):
 e=F(1,den);rootO=root(O*e)[1]
 outer=max(F(0),F(2,17)-rootO-(1+K*F(169,24))*e)
 ou=F(2,17)+e+rootO
 base=[F(0)]+[root(m*(F(1,17)-e))[0] for m in range(1,14)]
 up=[F(0)]+[root(m*(F(1,17)+e))[1] for m in range(1,14)]
 L=root(e)[1];sqrt156=root(F(156))[1];log14=log2(F(14))[1]
 top=isqrt(E.numerator*step*step//E.denominator)+1;check(F(top,step)**2>E)
 worst=F(100);worst_j=None
 for j in range(top):
  lo=F(j,step);hi=F(j+1,step)
  if lo*lo>E:continue
  b=root(E-lo*lo)[1]
  core=[max(F(0),v-hi*L)**2 for v in base]
  cu=[F(0)]+[(v+hi*L)**2 for v in up[1:]]
  d=e*min(BAD+(sqrt156+b)**2,156+C+2*sqrt156*b-lo*lo)
  check(0<d<F(14,15))
  pref=[F(0)]
  for k in range(1,15):
   m=15-k
   old=1-min([F(1)]+[core[m-r]+r*outer for r in range(max(0,m-13),min(2,m)+1)])
   new=d+max(cu[k-r]+r*ou for r in range(max(0,k-13),min(2,k)+1))
   pref.append(min(old,new) if use_upper else old)
  pref.append(F(1))
  def slope(i,j):return (pref[j]-pref[i])/(j-i)
  hull=[]
  for i in range(16):
   while len(hull)>1 and slope(hull[-2],hull[-1])<slope(hull[-1],i):hull.pop()
   hull.append(i)
  v=[]
  for i,jj in zip(hull,hull[1:]):v.extend([slope(i,jj)]*(jj-i))
  check(len(v)==15 and sum(v)==1 and all(v[i]>=v[i+1] for i in range(14)) and v[-1]>=0)
  for i in range(15):check(sum(v[:i+1])>=pref[i+1])
  H=sum(entropy(p) for p in v)
  net=H-entropy(d,True)-entropy(1-d,True)-d*log14
  if net<worst:worst=net;worst_j=j
 return dict(den=den,step=step,intervals=top,worst_interval_index=worst_j,information_floor_1e6=worst.numerator*10**6//worst.denominator),worst

if __name__=='__main__':
 result,worst=bound(13600,100)
 print(result,flush=True)
 check(worst>F(16,5))
 control,cw=bound(13000,20)
 check(cw<F(16,5))
 old,ow=bound(13600,20,False)
 check(ow<F(16,5))
 print(json.dumps(dict(checks=checks,**result,negative_control=control,without_upper_control=old),sort_keys=True))
