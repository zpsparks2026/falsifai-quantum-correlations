"""Author-side exact information bound using the joint spectral budget of PR29."""
from fractions import Fraction as F
from math import isqrt
import json
checks=0
SQ=10**9;LG=10**12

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

def bound(den,step=20):
 e=F(1,den);outer=max(F(0),F(2,17)-F(49,10)*root(e)[1]-9*e)
 base=[F(0)]+[root(m*(F(1,17)-e))[0] for m in range(1,14)]
 L=root(e)[1];sqrt156=root(F(156))[1];log14=log2(F(14))[1]
 top=isqrt(238*step*step)+1;check(F(top,step)**2>238)
 worst=F(100);worst_j=None
 for j in range(top):
  lo=F(j,step);hi=F(j+1,step)
  if lo*lo>238:continue
  b=root(238-lo*lo)[1]
  core=[max(F(0),v-hi*L)**2 for v in base]
  pref=[F(0)]
  for k in range(1,15):
   m=15-k
   pref.append(1-min([F(1)]+[core[m-r]+r*outer for r in range(max(0,m-13),min(2,m)+1)]))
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
  d=e*min(202+(sqrt156+b)**2,449+2*sqrt156*b-lo*lo)
  check(0<d<F(14,15))
  net=H-entropy(d,True)-entropy(1-d,True)-d*log14
  if net<worst:worst=net;worst_j=j
 return dict(den=den,step=step,intervals=top,worst_interval_index=worst_j,information_floor_1e6=worst.numerator*10**6//worst.denominator),worst

if __name__=='__main__':
 import sys
 den=int(sys.argv[1]) if len(sys.argv)>1 else 18300
 step=int(sys.argv[2]) if len(sys.argv)>2 else 100
 result,worst=bound(den,step)
 check(worst>F(16,5))
 control,control_worst=bound(18000,20)
 check(control_worst<F(16,5))
 print(json.dumps(dict(checks=checks,**result,negative_control=control),sort_keys=True))
