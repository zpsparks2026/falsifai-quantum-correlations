"""Exact certificate: altered harmonic mixing/soft flags, PR26/29 method."""
import json
import sympy as sp
from math import comb,lcm,isqrt
from fractions import Fraction as F
S,T,r,z=sp.symbols('S T r z'); n=13;t=sp.Rational(1,n);x=S/n;y=T/n;s=x+y;p=x*y
D=s*(2-s);k=2*t*(1-t);lam=sp.Rational(97,100)
Hn=sp.expand(2*lam*p*(2-s)+(1-lam)*((s-1)*D+2*(1-s+p)*s))
G=sp.expand((p+t*t*(1-s))*D-k*Hn)
checks=0
K=F(155,169)
E=237;C=288;O=22;Bbad=252

def ck(v,msg=''):
 global checks
 assert v,msg
 checks+=1

def flags(V,side):
 L=(1-V)**2*(1-3*V/4) if side==0 else 0
 q=(V-1)/12
 H=1-(1-q)**2*(1+2*q) if side==1 else 0
 return L,H,1-L-H

def bern(expr):
 poly=sp.Poly(expr,r,z);m=poly.degree(r);n=poly.degree(z);d=poly.as_dict(); b=[]
 for i in range(m+1):
  row=[]
  for j in range(n+1):
   row.append(sum((F(v)*F(comb(i,a),comb(m,a))*F(comb(j,c),comb(n,c)) for (a,c),v in d.items() if a<=i and c<=j),F(0)))
  b.append(row)
 scale=lcm(*(v.denominator for row in b for v in row))
 return [[v.numerator*(scale//v.denominator) for v in row] for row in b]

def split1(vals):
 m=len(vals)-1;left=[vals[0]<<m];right=[vals[-1]<<m];cur=vals
 for j in range(1,m+1):
  cur=[cur[i]+cur[i+1] for i in range(len(cur)-1)]
  left.append(cur[0]<<(m-j));right.append(cur[-1]<<(m-j))
 return left,right[::-1]

def split(b,axis):
 if axis==0:
  c,d=split(list(map(list,zip(*b))),1)
  return list(map(list,zip(*c))),list(map(list,zip(*d)))
 a,c=zip(*(split1(row) for row in b));return list(a),list(c)

def cert(b,tag):
 stack=[(b,0)];nodes=leaves=depth=coeffs=0
 while stack:
  a,j=stack.pop();nodes+=1;depth=max(depth,j)
  if min(min(row) for row in a)>=0:
   leaves+=1
   for row in a:
    for c in row:ck(c>=0);coeffs+=1
   continue
  ck(j<24,('uncovered',tag,j))
  l,h=split(a,j%2);stack.extend([(h,j+1),(l,j+1)])
 ck(nodes==2*leaves-1)
 return dict(nodes=nodes,leaves=leaves,depth=depth,coeffs=coeffs)

def polys(i,j):
 Ls,Hs,Fs=flags(S,i);Lt,Ht,Ft=flags(T,j);a=Fs*Ft;b=S*T;bad=1-a-Hs*Lt-Ls*Ht
 q=a*a+6*a*b+b*b;v=(a-b)**2*(a+b)*D
 return {'bad':Bbad*G-bad*D,'norm':E*G*q-v,'joint':(C*G-bad*D)*q-v,'outer':O*G*D-(x*D-Hn-Hs*Lt*D)**2}

def scalar():
 ck(t*t>=k*(1-lam) and 1-t*t>=k*(1+lam))
 out={}
 for i in range(2):
  for j in range(2):
   for typ,ex in polys(i,j).items():
    for tr in range(2):
     A=(-1,12)[i];B=(-1,12)[j];xx=1+A*r*(z if tr else 1);yy=1+B*r*(1 if tr else z)
     tag=f'{i}{j}-{typ}-{tr}'
     out[tag]=cert(bern(sp.expand(ex.subs({S:xx,T:yy},simultaneous=True))),tag)
 return out

def dim(den,t0=F(3855,4000)):
 e=F(1,den);u2=F(1,17)-e;r=e/u2;B=(156+C*K)*t0*t0*r+13*(1-t0)**2;V=4*t0*t0*E*K*r*(156*t0*t0*r+13*(1-t0)**2)
 gap=F(2,17)-e*(1+K*F(169,24))-u2/t0**2
 ck(E*K*e<u2 and gap>0 and gap*gap>O*K*e)
 return B,V,(1-B)**2-V
if __name__=='__main__':
 # Nonsignalling coefficient identity from PR2, specialized to n=13.
 a,b,d,z0,e0=sp.symbols('a b d z0 e0')
 delta=156*z0-11*d-a-b
 ck(sp.expand(delta-(143*z0+sp.Rational(11,2)*(a+b-2*d)+sp.Rational(13,2)*(2*z0-a-b)))==0)
 ck(K==F(143+12,169))
 # Sharp NS example: one marginal raised by e, diagonal 00 unchanged,
 # offdiagonal 00 raised by e; both context TVs equal e.
 e=F(1,1000)
 for x0,dx in [(F(1,17),F(0)),(F(0),e)]:
  q=[x0,F(3,17)-x0,F(3,17)-x0,F(11,17)+x0]
  p=[x0+dx,F(3,17)+e-x0-dx,F(3,17)-x0-dx,F(11,17)+x0-e+dx]
  ck(min(p)>=0 and sum(p)==1 and sum(abs(x-y) for x,y in zip(p,q))/2==e)
 ck((156*e-e)/169==K*e)
 o=scalar()
 # Deliberate lower-constant mutation fails at a rational point.
 L,H,F0=flags(S,0);L1,H1,F1=flags(T,1);q0=F0*F1;b0=S*T
 ck((polys(0,1)['joint']-2*G*(q0*q0+6*q0*b0+b0*b0)).subs({S:sp.Rational(1,1000),T:13})<0)
 B,V,margin=dim(12950);ck(B<1 and margin>0)
 B0,V0,m0=dim(12942);ck(B0<1 and m0<0)
 print(json.dumps(dict(checks=checks,constants=[Bbad,E,C,O],scalar_totals={k:sum(v[k] for v in o.values()) for k in ('nodes','leaves','coeffs')},scalar=o,dimension=dict(den=12950,t='3855/4000',B=str(B),V=str(V),margin=str(margin)),negative_controls=2),sort_keys=True))
