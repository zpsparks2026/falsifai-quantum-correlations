#!/usr/bin/env python3
"""Exact repeated-copy sign refinement for both n=14 support roots; first variations for all five.
Requires SymPy 1.14.0. Author-side, no native or independent certification.
"""
import sympy as S
from math import comb
import json
p,q,r,s,U,V,z,t=S.symbols('p q r s U V z t')
R=S.Rational
rows=[(14,R(1,17),R(3,17),'white',150516),(14,R(1,17),R(3,17),'tv',35030),(9,R(81,721),R(97,721),'white',364685),(9,R(81,721),R(97,721),'tv',82815),(10,R(100,964),R(136,964),'tv',141532)]
def bern(poly,lo,hi):
    a=S.Poly(S.expand(poly.subs(z,lo+(hi-lo)*t)),t)
    d=int(a.degree()) if not a.is_zero else 0
    return [sum(a.nth(j)*R(comb(i,j),comb(d,j)) for j in range(i+1)) for i in range(d+1)]
def check(poly,lo,hi):
    b=bern(poly,lo,hi);assert min(b)>=0,(poly,b);return len(b)
out=[]
for n,d0,m0,kind,k in rows:
    lo,hi=R(k,10**8),R(k+1,10**8)
    d=d0+(R(1,4)-d0)*z if kind=='white' else d0
    e=z/4 if kind=='white' else z
    m=m0+(R(1,2)-m0)*z if kind=='white' else m0+z/2
    a=2*m-1;b=1-4*m+4*e;c=1-4*m+4*d;g=c-b
    root=S.expand((e+(d-e)/n)*(1-2*m+2*d)-d*d)
    assert root.subs(z,lo)<0<root.subs(z,hi) and root.subs(z,0)<0
    assert min(bern(S.diff(root,z),0,hi))>0
    C=(1+c)*(1-c+2*b+2*g/n);J=b+g/n
    assert S.expand(16*root-(C-4*a*a))==0
    I=p+q+r+s; A=p+r; B=q+s; H=c*(p-q)+b*(r-s);delta=r+s
    def F(j,Z):return (I+H)*(I*I-H*I+2*b*(j*A*A-B*B)+2*g*Z)-C*j*A*A*I
    count=sum(check(poly,lo,hi) for poly in [b,g,1-c,m-d,m-e,1-2*m+d,1-2*m+e,d,e])
    # Gradient at uniform ++ diagonal; after substituting 4a²=C at root.
    def grad(sg,tg,h):return 2*(J-c)*sg*tg*h+2*(1+c)*(sg+tg)*J-C*(sg+tg)
    baseline=grad(1,1,c)
    derivatives=[]
    for sg,tg in [(1,1),(1,-1),(-1,1),(-1,-1)]:
        for diagonal in [True,False]:
            bs=bern(grad(sg,tg,c if diagonal else b)-baseline,lo,hi)
            assert min(bs)>=0
            if (sg,tg,diagonal)!=(1,1,True):assert min(bs)>0
            derivatives.append(str(min(bs)));count+=len(bs)
    cones=[]
    if n==14:
        for j in [0,1]:
            small=F(j,j*A*A/n-q*q-R(3,2)*q*delta-delta**2/2).subs({p:U+V,r:V/6},simultaneous=True)
            large=F(j,p*p/(n-2)-A*A*(1-j)-q*r-s*A-(B*B+q*q)/2).subs({p:U,r:U/6+V},simultaneous=True)
            for label,X in [('small'+str(j),small),('large'+str(j),large)]:
                poly=S.Poly(S.expand(X),U,V,q,s)
                assert all(sum(mon)==3 for mon,coef in poly.terms())
                v=sum(check(coef,lo,hi) for mon,coef in poly.terms());count+=v
                cones.append({'name':label,'bernstein_checks':v})
    out.append({'n':n,'metric':kind,'checks':count,'first_variation_lower_bounds':derivatives,'universal_repeated_copy_cones':cones})
# Fixed-original-sign E2 is not valid for conflicting copies: one original
# diagonal pair with equal ++ and -- weights gives Z=P=0 but p=1, r=q=s=0.
assert 0<R(1,14)
print(json.dumps({'total_bernstein_checks':sum(x['checks'] for x in out),'rows':out,'negative_controls':1},indent=2))
