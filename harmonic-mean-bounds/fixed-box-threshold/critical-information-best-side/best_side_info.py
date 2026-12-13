"""Exact interval certificate using inherited PR31/32 scalar inequalities.
No new scalar inequality. Python 3, standard library; run without -O.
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

def bound(den,step=30,rstep=5,cross=True,outer_only=True,bsteps=2):
 e=F(1,den);ro=root(O)[1];L=root(e)[1];rootO=root(O*e)[1]
 base=[F(0)]+[root(m*(F(1,17)-e))[0] for m in range(1,14)]
 up=[F(0)]+[root(m*(F(1,17)+e))[1] for m in range(1,14)]
 sqrt156lo,sqrt156=root(F(156));log14=log2(F(14))[1]
 roots12=[F(0)]+[root(F(12*j))[1] for j in range(1,14)]
 check(bsteps>=1)
 z=F(1,160);w=F(1,1536)
 cuw=log2(1/z)[1];cbw=log2(1/w)[1]
 nc=log2(1+12*z+2*w)[1];no=log2(1+14*w)[1]
 check(0<w<z<1 and 0<cuw<cbw)
 check(cuw*sqrt156lo>(cbw-cuw)*root(E)[1])
 rtop=isqrt(O.numerator*rstep*rstep//O.denominator)+1;check(F(rtop,rstep)**2>O)
 worst=F(100);worst_idx=None;cells=0
 for i in range(rtop):
  rl=F(i,rstep);rh=min(F(i+1,rstep),ro)
  EE=min(E,256*K-rl*rl);CC=min(C,294*K-rl*rl);BB=min(BAD,253*K-rl*rl)
  check(EE>0 and CC>0 and BB>0)
  outer=max(F(0),F(2,17)-rh*L-(1+K*F(169,24))*e)
  Lout=[F(0),outer,max(2*outer,F(4,17)-min(rootO,2*rh*L)-(1+2*K*F(169,24))*e)]
  ou=F(2,17)+e+rh*L
  Uout=[F(0),ou,min(2*ou,F(4,17)+e+rootO)]
  check(0<=Lout[2]<=1)
  normal=(1-Lout[2])*nc+Lout[2]*no
  top=isqrt(EE.numerator*step*step//EE.denominator)+1;check(F(top,step)**2>EE)
  for j in range(top):
   lo=F(j,step);hi=F(j+1,step)
   if lo*lo>EE:continue
   a2=lo*lo;bmax2=EE-a2
   core=[max(F(0),v-hi*L)**2 for v in base]
   cu=[F(0)]+[(v+hi*L)**2 for v in up[1:]]
   for k0 in range(bsteps):
    blo2=bmax2*F(k0,bsteps);b2=bmax2*F(k0+1,bsteps);b=root(b2)[1]
    check(0<=blo2<=b2<=bmax2)
    d=e*min(BB+(sqrt156+b)**2,156+CC+2*sqrt156*b-a2)
    check(0<d<F(14,15))
    outer_mismatch=min(d,e*BB,e*(CC-a2-blo2),e*(339*K-2*rl*rl-a2-blo2)/2)
    dj=[outer_mismatch]+[min(d,e*(BB+(roots12[j0]+b)**2),e*(12*j0+CC+2*roots12[j0]*b-a2)) for j0 in range(1,14)]
    check(all(0<=p<=d for p in dj))
    check(0<=outer_mismatch<=d)
    pref=[F(0)]+[max(min(F(1),(dj[k-r] if outer_only else d)+cu[k-r]+Uout[r],1-core[13-k+r]-Lout[2-r]) for r in range(max(0,k-13),min(2,k)+1)) for k in range(1,15)]+[F(1)]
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
    fano=entropy(d,True)+entropy(1-d,True)+d*log14
    # Weighted mismatch costs, using b^2 <= EE-a2. The quadratic
    # with negative b^2 coefficient is increasing throughout this range,
    # as checked above; evaluate at exact endpoint with outward root.
    cost=e*min(cuw*(sqrt156+b)**2+cbw*BB,
               156*cuw+cbw*(CC-a2)+2*cuw*sqrt156*b-(cbw-cuw)*b2)
    ce=normal+cost
    net=H-(min(fano,ce) if cross else fano)
    if net<worst:worst=net;worst_idx=(i,j,k0)
    cells+=1
 return dict(den=den,step=step,rstep=rstep,bsteps=bsteps,cells=cells,worst_idx=worst_idx,information_floor_1e6=worst.numerator*10**6//worst.denominator),worst
if __name__=='__main__':
 den=int(sys.argv[1]) if len(sys.argv)>1 else 11550
 result,worst=bound(den);print(json.dumps(dict(checks=checks,**result),sort_keys=True),flush=True)
 check(worst>F(16,5))
 control,cw=bound(den,10,2,True,False,1);check(cw<F(16,5))
 print(json.dumps(dict(checks=checks,**result,without_subset_control=control),sort_keys=True))
