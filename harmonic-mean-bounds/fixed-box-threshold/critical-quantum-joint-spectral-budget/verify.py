"""Exact author-side joint spectral budget certificate; derived from PR26."""
import json
from fractions import Fraction as F
from math import comb,isqrt
import sympy as sp
S,T,r,z=sp.symbols('S T r z')
x,y=S/13,T/13;s=x+y;p=x*y;t=sp.Rational(1,13)
D=s*(2-s);k=2*t*(1-t);lam=sp.Rational(144,145)
Hn=2*lam*p*(2-s)+(1-lam)*((s-1)*D+2*(1-s+p)*s)
G=(p+t*t*(1-s))*D-k*Hn
checks=0
def check(v):
 global checks
 assert v
 checks+=1

def flags(u,side):
 L=(1-u)**3 if side==0 else 0
 q=(u-1)/12
 H=1-((1-q)**2*(1+2*q)+(1-q)**3*(1+3*q))/2 if side==1 else 0
 return L,H,1-L-H

def poly(i,j,C):
 Ls,Hs,Fs=flags(S,i);Lt,Ht,Ft=flags(T,j);a=Fs*Ft;b=S*T
 bad=1-a-Hs*Lt-Ls*Ht
 return (C*G-bad*D)*(a*a+6*a*b+b*b)-(a-b)**2*(a+b)*D

def bernstein(expr):
 P=sp.Poly(expr,r,z);m=P.degree(r);n=P.degree(z);d=P.as_dict()
 for i in range(m+1):
  for j in range(n+1):
   v=sum((F(c)*F(comb(i,a),comb(m,a))*F(comb(j,b),comb(n,b)) for (a,b),c in d.items() if a<=i and b<=j),F(0))
   check(v>=0)
 return (m+1)*(n+1)

C=293;counts={}
for i in range(2):
 for j in range(2):
  for tr in range(2):
   A=(-1,12)[i];B=(-1,12)[j]
   xx=1+A*r*(z if tr else 1);yy=1+B*r*(1 if tr else z)
   counts[f'{i}{j}-{tr}']=bernstein(poly(i,j,C).subs({S:xx,T:yy},simultaneous=True))
check(poly(0,1,C-1).subs({S:sp.Rational(1,1000),T:13})<0)

def constants(den):
 e=F(1,den);u2=F(1,17)-e;rr=e/u2;t=F(3859,4000)
 B=(C+156)*t*t*rr+13*(1-t)**2
 S=4*t*t*238*rr*(156*t*t*rr+13*(1-t)**2)
 gap=F(2,17)-9*e-u2/t**2
 return e,u2,t,B,S,gap

e,u2,t,B,S,g=constants(13708)
check(0<t<=1 and 238*e<u2)
check(g>0 and g*g>F(49,10)**2*e)
check(B<1 and (1-B)**2>S)
scale=10**12;up=F(isqrt(S.numerator*scale**2//S.denominator)+1,scale)
check(up*up>S and B+up<1)
_,_,_,B0,S0,_=constants(13707)
check(B0<1 and (1-B0)**2<S0)
print(json.dumps(dict(checks=checks,C=C,bernstein_counts=counts,coefficients=sum(counts.values()),radius=str(e),t=str(t),B=str(B),S=str(S),margin=str((1-B)**2-S),failure_upper=str(B+up),negative_controls=2),sort_keys=True))
