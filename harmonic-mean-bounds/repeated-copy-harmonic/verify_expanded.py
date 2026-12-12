#!/usr/bin/env python3
"""Exact Bernstein cover of repeated-copy harmonic residual at optimized roots.
Python 3 + SymPy. Run without -O. No floating point, no native claim.
"""
import sympy as S
from fractions import Fraction as F
from math import comb
from itertools import product
import json
A,q,s,k,l,z=S.symbols('A q s k l z'); R=S.Rational
rows=[(9,R(81,721),R(97,721),'white',364685),(9,R(81,721),R(97,721),'tv',82815),(10,R(100,964),R(136,964),'tv',141532)]
# Each tensor is indexed k,l,z. Degree 3,2,3 bounds checked rather than assumed.
deg=(3,2,3); inds=list(product(*(range(d+1) for d in deg))); idx={a:i for i,a in enumerate(inds)}
def f(x): return F(int(S.numer(x)),int(S.denom(x)))
def tensor(pol,intervals):
    terms=S.Poly(pol,k,l,z).terms()
    assert all(all(a<=d for a,d in zip(mon,deg)) for mon,_ in terms)
    # Bernstein coeff of x^j on [lo,hi] after affine rescaling.
    mats=[]
    for d,(lo,hi) in zip(deg,intervals):
        mats.append([[sum(F(comb(j,h)*comb(i,h),comb(d,h))*lo**(j-h)*(hi-lo)**h for h in range(min(i,j)+1)) for j in range(d+1)] for i in range(d+1)])
    terms=[(mon,f(c)) for mon,c in terms]
    return tuple(sum(c*mats[0][i][a]*mats[1][j][b]*mats[2][h][e] for (a,b,e),c in terms) for i,j,h in inds)
def split(t,axis):
    left=list(t); right=list(t); d=deg[axis]
    other=[a for a in range(3) if a!=axis]
    for u,v in product(*(range(deg[a]+1) for a in other)):
        key=[0]*3;key[other[0]]=u;key[other[1]]=v
        ids=[]
        for j in range(d+1):key[axis]=j;ids.append(idx[tuple(key)])
        b=[t[i] for i in ids];left[ids[0]]=b[0];right[ids[-1]]=b[-1]
        for j in range(1,d+1):
            b=[(a+c)/2 for a,c in zip(b,b[1:])]
            left[ids[j]]=b[0];right[ids[d-j]]=b[-1]
    return tuple(left),tuple(right)
def sign_interval(poly,lo,hi,strict=False):
    P=S.Poly(poly,z);d=max(0,int(P.degree())) if not P.is_zero else 0
    assert all(sum(f(P.nth(j))*sum(F(comb(j,h)*comb(i,h),comb(d,h))*lo**(j-h)*(hi-lo)**h for h in range(min(i,j)+1)) for j in range(d+1))>0 if strict else sum(f(P.nth(j))*sum(F(comb(j,h)*comb(i,h),comb(d,h))*lo**(j-h)*(hi-lo)**h for h in range(min(i,j)+1)) for j in range(d+1))>=0 for i in range(d+1))

def certify(n,d0,m0,kind,j):
    lo,hi=F(j,10**8),F(j+1,10**8)
    d=d0+(R(1,4)-d0)*z if kind=='white' else d0;e=z/4 if kind=='white' else z;m=m0+(R(1,2)-m0)*z if kind=='white' else m0+z/2
    b=1-4*m+4*e;c=1-4*m+4*d;g=c-b;C=(1+c)*(1-c+2*b+2*g/n)
    root=S.expand((e+(d-e)/n)*(1-2*m+2*d)-d*d)
    assert root.subs(z,lo)<0<root.subs(z,hi); assert root.subs(z,0)<0
    sign_interval(S.diff(root,z),F(0),hi,True)
    assert S.expand(C-4*(2*m-1)**2-16*root)==0
    for poly in [b,g,1-c,m-d,m-e,1-2*m+d,1-2*m+e,d,e]:sign_interval(poly,lo,hi)
    p=(1-k)*A;r=k*A;T=l*A;P=A-T;B=q+s;I=A+B;delta=r+s;M=T/2;H=c*(p-q)+b*(r-s);BB=(B**2+q**2)/2;cross=q*r+s*A+BB
    E1=P**2/n-q*q-R(3,2)*q*delta-delta**2/2
    E5=p*p/(n-2)-(A*A-P*P)-cross
    E8=(p*p-2*p*T)/n-T*T/4-r*T-cross
    E9=-(A*A-P*P)/2-cross
    E10p=p*p/(2*n)-2*M*(A-M)+M*(p-M)-cross
    E10r=p*p/(2*n)-2*M*(A-M)+M*(r-M)-cross
    env={'E1':E1,'E5':E5,'E8':E8,'E9':E9,'E10p':E10p,'E10r':E10r,'mix13':(E1+3*E5)/4,'mix11':(E1+E5)/2,'mix31':(3*E1+E5)/4,'mix18':(E1+E8)/2,'mix38':(3*E1+E8)/4,'mix83':(E1+3*E8)/4}
    polys={name:S.Poly(S.expand((I+H)*(I*I-H*I+2*b*(P*P-B*B)+2*g*Z)-C*P*P*I),A,q,s) for name,Z in env.items()}
    mons=sorted(set(mon for pol in polys.values() for mon,_ in pol.terms()));assert all(sum(mon)==3 for mon in mons)
    # explicit negative control: E1 alone fails on this exact point (k=1,l=0,A=1,B=0) for n=9,10.
    assert polys['E1'].as_expr().subs({A:1,q:0,s:0,k:1,l:0,z:hi})<0
    # split cover at hypotheses for E5 and E10.
    bounds=[F(0),F(2,n),F(1,2),F(1)]; leaves=[]; visited=0; max_depth=0
    for left,right in zip(bounds,bounds[1:]):
        names=['E1','E8','E9','mix18','mix38','mix83']+(['E5','mix13','mix11','mix31'] if left>=F(2,n) else [])+(['E10p'] if left>=F(1,2) else ['E10r'])
        tensors={name:tuple(tensor(polys[name].coeff_monomial(mon),[(left,right),(F(0),F(1)),(lo,hi)]) for mon in mons) for name in names}
        stack=[(left,right,F(0),F(1),0,tensors)]
        while stack:
            ka,kb,la,lb,depth,tt=stack.pop();visited+=1;max_depth=max(max_depth,depth)
            good=next((name for name,ts in tt.items() if all(min(t)>=0 for t in ts)),None)
            if good:
                leaves.append({'k':[str(ka),str(kb)],'l':[str(la),str(lb)],'envelope':good,'coefficients':len(mons)*len(inds)});continue
            if depth>=18:raise RuntimeError(('uncovered',n,kind,ka,kb,la,lb,[(name,min(min(t) for t in ts)) for name,ts in tt.items()]))
            axis=0 if (kb-ka)>=(lb-la) else 1; tl={};tr={}
            for name,ts in tt.items():
                spl=[split(t,axis) for t in ts];tl[name]=tuple(a for a,b in spl);tr[name]=tuple(b for a,b in spl)
            if axis==0:
                mid=(ka+kb)/2;stack.extend([(mid,kb,la,lb,depth+1,tr),(ka,mid,la,lb,depth+1,tl)])
            else:
                mid=(la+lb)/2;stack.extend([(ka,kb,mid,lb,depth+1,tr),(ka,kb,la,mid,depth+1,tl)])
    return {'n':n,'metric':kind,'root_bracket':[str(lo),str(hi)],'cells':leaves,'visited':visited,'max_depth':max_depth,'accepted_bernstein_checks':sum(x['coefficients'] for x in leaves),'negative_controls':1}
if __name__=='__main__':
    result=[]
    for row in rows:
        x=certify(*row);result.append(x)
        print(f"{x['n']} {x['metric']}: {len(x['cells'])} cells, {x['accepted_bernstein_checks']} checks",file=__import__('sys').stderr,flush=True)
    print(json.dumps({'rows':result,'total_accepted_bernstein_checks':sum(x['accepted_bernstein_checks'] for x in result)},indent=2))
