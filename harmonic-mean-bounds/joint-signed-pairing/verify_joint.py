#!/usr/bin/env python3
"""Exact coefficient and rational root checks for the joint signed-coupling proof.
Requires SymPy. No floating point, no quantum membership claim or native receipt.
"""
import sympy as S
from math import comb
import json
p,q,r,s,u,v,z,t=S.symbols('p q r s u v z t')
R=S.Rational
rows=[(14,R(1,17),R(3,17),'white',150516),(14,R(1,17),R(3,17),'tv',35030),(9,R(81,721),R(97,721),'white',364685),(9,R(81,721),R(97,721),'tv',82815),(10,R(100,964),R(136,964),'tv',141532)]
# Root brackets [k/10^8,(k+1)/10^8]. All polynomial signs via exact Bernstein.

def bern(poly,lo,hi):
    a=S.Poly(S.expand(poly.subs(z,lo+(hi-lo)*t)),t)
    d=int(a.degree()) if not a.is_zero else 0
    return [sum(a.nth(j)*R(comb(i,j),comb(d,j)) for j in range(i+1)) for i in range(d+1)]

def check(poly,lo,hi):
    bs=bern(poly,lo,hi)
    assert min(bs)>=0,(poly,bs)
    return len(bs),min(bs)

out=[]
for n,d0,m0,kind,k in rows:
    lo,hi=R(k,10**8),R(k+1,10**8)
    d=d0+(R(1,4)-d0)*z if kind=='white' else d0
    e=z/4 if kind=='white' else z
    m=m0+(R(1,2)-m0)*z if kind=='white' else m0+z/2
    a=2*m-1;b=1-4*m+4*e;c=1-4*m+4*d;g=c-b
    root=S.expand((e+(d-e)/n)*(1-2*m+2*d)-d*d)
    assert root.subs(z,lo)<0<root.subs(z,hi)
    assert root.subs(z,0)<0
    # Increasing throughout [0,hi] implies unique first root.
    assert min(bern(S.diff(root,z),0,hi))>0
    C=(1+c)*(1-c+2*b+2*g/n)
    I=p+q+r+s; A=p+r; B=q+s; H=c*(p-q)+b*(r-s);delta=r+s
    def F(j,Z):return (I+H)*(I*I-H*I+2*b*(j*A*A-B*B)+2*g*Z)-C*j*A*A*I
    F1=[F(j,j*A*A/n-q*q-R(3,2)*q*delta-delta**2/2) for j in [0,1]]
    F2=F(1,p*p/n-r*B-(B*B+q*q)/2)
    F3=[F(j,p*p/(n-2)-r*B-(B*B+q*q)/2-r*A*(1-j)) for j in [0,1]]
    # Valid table, ordered correlators, monotonicity for F2.
    constraints=[b,c-b,1-c,m-d,m-e,1-2*m+d,1-2*m+e,d,e,C-(1+b)*(b+c)]
    count=0
    for X in constraints:
        h,_=check(X,lo,hi);count+=h
    assert S.expand(16*root-(C-4*a*a))==0
    polys=[]
    if n==14:
        polys += [('small'+str(j),F1[j],{p:u+v,r:v/6}) for j in [0,1]]
        polys += [('large'+str(j),F3[j],{p:u,r:u/6+v}) for j in [0,1]]
    else:
        polys += [('small'+str(j),F1[j],{p:u+v,r:v/2}) for j in [0,1]]
        polys += [('middle'+str(j),(F1[j]+3*F3[j])/4,{p:u+v,r:u/2+3*v/4}) for j in [0,1]]
        polys += [('large',F2,{p:u,r:3*u/4+v})]
        assert R(1,2)>=R(2,n-2)
    details=[]
    for label,X,sub in polys:
        P=S.Poly(S.expand(X.subs(sub,simultaneous=True)),u,v,q,s)
        assert all(sum(mon)==3 for mon,_ in P.terms())
        num=0;small=None
        for mon,coef in P.terms():
            h,mn=check(coef,lo,hi);num+=h
            if mn>0:small=mn if small is None else min(small,mn)
        details.append({'cone':label,'nonzero_monomials':len(P.terms()),'bernstein_checks':num,'minimum_strictly_positive_bernstein':str(small)})
        count+=num
    # Deliberately use F1 across whole cone without partition; must fail.
    bad=S.Poly(S.expand(F1[1]),p,q,r,s).coeff_monomial(r**3)
    assert max(bern(bad,lo,hi))<0
    out.append({'n':n,'metric':kind,'root_bracket':[str(lo),str(hi)],'checks':count,'negative_control':'unpartitioned F1 r^3 coefficient strictly negative','cones':details})
print(json.dumps({'total_bernstein_checks':sum(row['checks'] for row in out),'rows':out,'root_identities':len(out),'negative_controls':len(out)},indent=2))
