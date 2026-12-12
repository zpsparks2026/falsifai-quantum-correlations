"""Exact first variation for constant-containing atoms at five roots; universal double-constant padding identities."""
from fractions import Fraction as F
from math import comb
from itertools import product
import sympy as S
import json
z,t=S.symbols('z t');R=S.Rational
rows=[(14,R(1,17),R(3,17),'white',150516),(14,R(1,17),R(3,17),'tv',35030),(9,R(81,721),R(97,721),'white',364685),(9,R(81,721),R(97,721),'tv',82815),(10,R(100,964),R(136,964),'tv',141532)]
def bern(poly,lo,hi):
 P=S.Poly(S.expand(poly.subs(z,lo+(hi-lo)*t)),t);d=0 if P.is_zero else int(P.degree())
 return [sum(P.nth(j)*R(comb(i,j),comb(d,j)) for j in range(i+1)) for i in range(d+1)]
output=[]
for n,d0,m0,kind,j in rows:
 lo,hi=R(j,10**8),R(j+1,10**8)
 d=d0+(R(1,4)-d0)*z if kind=='white' else d0;e=z/4 if kind=='white' else z;m=m0+(R(1,2)-m0)*z if kind=='white' else m0+z/2
 w=1-2*m+2*d;rr=e+(d-e)/n;F0=rr*w-d*d
 assert F0.subs(z,lo)<0<F0.subs(z,hi);assert min(bern(S.diff(F0,z),0,hi))>0
 # A new map c+t*A: maps +, -, 0, 1; only pairs with at least one constant.
 maps={'plus':(0,1),'minus':(1,-1),'zero':(0,0),'one':(1,0)};r=[]
 for a,b in product(maps,repeat=2):
  if a not in ('zero','one') and b not in ('zero','one'):continue
  ca,ta=maps[a];cb,tb=maps[b];ma=ca+ta*m;mb=cb+tb*m
  D=ca*cb+m*(ta*cb+ca*tb) # one map constant, no underlying joint term
  W=1-ma-mb+2*D;cross=ca*m+ta*rr+cb*m+tb*rr
  # First derivative of F at old baseline toward atom, using rr*w=d*d only at root.
  derivative=w*cross+rr*W-2*d*D-d*d
  bs=bern(derivative,lo,hi);assert min(bs)>0,(n,kind,a,b,bs)
  r.append({'atom':[a,b],'bernstein_checks':len(bs),'minimum':str(min(bs))})
 output.append({'n':n,'kind':kind,'constant_atom_types':len(r),'bernstein_checks':sum(v['bernstein_checks'] for v in r),'types':r})
# Double-constant mixing identity, old pair summary a,b,d,r,w, w=1-a-b+2d.
a,b,d,r,x,y=S.symbols('a b d r x y');w=1-a-b+2*d;I=x+y
for i,j in product((0,1),repeat=2):
 newD=x*d+y*i*j;newW=x*w+y*(1-i-j+2*i*j);newR=x*x*r+x*y*(i*b+j*a)+y*y*i*j
 poly=S.expand(newW*newR-newD**2*I)
 if (i,j)==(1,1): K=r+w*(a+b)-d*d-2*d
 elif (i,j)==(0,0): K=r-d*d
 elif (i,j)==(1,0): K=w*b-d*d
 else: K=w*a-d*d
 assert S.expand(poly-x**3*(r*w-d*d)-x*x*y*K)==0
# K_11*w = (1-w)(w-d)^2 + (rw-d²), no division needed for proof.
assert S.expand(w*(r+w*(a+b)-d*d-2*d)-(1-w)*(w-d)**2-(r*w-d*d))==0
print(json.dumps({'rows':output,'total_constant_atom_bernstein_checks':sum(v['bernstein_checks'] for v in output),'double_constant_symbolic_identities':5},indent=2))
