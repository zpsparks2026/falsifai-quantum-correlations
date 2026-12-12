"""Exact author-side certificate: Python 3, SymPy; no numerical solver."""
import json
import sympy as sp
from math import comb,lcm,isqrt
from fractions import Fraction as F

S,T,r,z=sp.symbols('S T r z')
n=13;t=sp.Rational(1,n);x=S/n;y=T/n;s=x+y;p=x*y
D=s*(2-s);k=2*t*(1-t);lam=(1-t)**2/(t*t+(1-t)**2)
Hn=sp.expand(2*lam*p*(2-s)+(1-lam)*((s-1)*D+2*(1-s+p)*s))
G=sp.expand((p+t*t*(1-s))*D-k*Hn)
checks=0

def ok(v,msg):
    global checks
    assert v,msg
    checks+=1

def flags(V,side):
    L=(1-V)**3 if side==0 else 0
    q=(V-1)/(n-1)
    H=1-((1-q)**2*(1+2*q)+(1-q)**3*(1+3*q))/2 if side==1 else 0
    return L,H,1-L-H

def bern(expr):
    poly=sp.Poly(expr,r,z);m=poly.degree(r);n=poly.degree(z);d=poly.as_dict()
    b=[]
    for i in range(m+1):
        row=[]
        for j in range(n+1):
            row.append(sum((F(v)*F(comb(i,a),comb(m,a))*F(comb(j,c),comb(n,c)) for (a,c),v in d.items() if a<=i and c<=j),F(0)))
        b.append(row)
    scale=lcm(*(v.denominator for row in b for v in row))
    return [[v.numerator*(scale//v.denominator) for v in row] for row in b]

def split_1d(vals):
    m=len(vals)-1;left=[vals[0]<<m];right=[vals[-1]<<m];cur=vals
    for j in range(1,m+1):
        cur=[cur[i]+cur[i+1] for i in range(len(cur)-1)]
        left.append(cur[0]<<(m-j));right.append(cur[-1]<<(m-j))
    return left,right[::-1]

def split(b,axis):
    if axis==0:
        c,d=split(list(map(list,zip(*b))),1)
        return list(map(list,zip(*c))),list(map(list,zip(*d)))
    a,c=zip(*(split_1d(row) for row in b));return list(a),list(c)

def certify(b,maxdepth=24):
    stack=[(b,0)];nodes=leaves=depth=coeffs=0
    while stack:
        a,j=stack.pop();nodes+=1;depth=max(depth,j)
        if min(min(row) for row in a)>=0:
            leaves+=1
            for row in a:
                for c in row:ok(c>=0,'Bernstein coefficient');coeffs+=1
            continue
        assert j<maxdepth,('uncovered',j)
        l,h=split(a,j%2);stack.extend([(h,j+1),(l,j+1)])
    ok(nodes==2*leaves-1,'complete binary subdivision')
    return dict(nodes=nodes,leaves=leaves,depth=depth,coeffs=coeffs)

def polys(a,b):
    Ls,Hs,As=flags(S,a);Lt,Ht,At=flags(T,b);ab=As*At;st=S*T
    bad=1-ab-Hs*Lt-Ls*Ht
    # Denominators are nonnegative; zero cases follow by continuity or zero numerator.
    return {'bad':202*G-bad*D,
            'norm':238*G*(ab**2+6*ab*st+st**2)-(ab-st)**2*(ab+st)*D,
            'outer':24*G*D-(x*D-Hn-Hs*Lt*D)**2}

def scalar_certificate():
    res={}
    for a in range(2):
        for b in range(2):
            for typ,ex in polys(a,b).items():
                for tr in range(2):
                    A=-1 if a==0 else 12;B=-1 if b==0 else 12
                    xx=1+A*r*(z if tr else 1);yy=1+B*r*(1 if tr else z)
                    coeff=bern(sp.expand(ex.subs({S:xx,T:yy},simultaneous=True)))
                    res[f'{a}{b}-{typ}-{tr}']=certify(coeff)
    # Strictly lower integer constants really fail at explicit rational interior/edge points.
    for typ,a,b,u,v,subtract in [
        ('bad',1,0,sp.Rational(63,20),sp.Rational(0),G),
        ('norm',1,0,sp.Rational(13),sp.Rational(1,100),G*(flags(S,1)[2]**2*flags(T,0)[2]**2+6*flags(S,1)[2]*flags(T,0)[2]*S*T+(S*T)**2)),
        ('outer',1,0,sp.Rational(13),sp.Rational(41,100),G*D)]:
        ok((polys(a,b)[typ]-subtract).subs({S:u,T:v})<0,'reduced constant counterexample '+typ)
    return res

SQ=10**9;LG=10**12

def sqrt_bounds(a):
    j=isqrt(a.numerator*SQ*SQ//a.denominator);l=F(j,SQ);u=F(j+1,SQ)
    ok(l*l<=a<u*u,'sqrt enclosure');return l,u

def ln_unit(y):
    ok(1<=y<=2,'log reduction');z=(y-1)/(y+1);z2=z*z
    term=z;tot=F(0)
    for j in range(18):tot+=term/(2*j+1);term*=z2
    l=2*tot;u=l+2*term/(37*(1-z2))
    return F(l.numerator*LG//l.denominator,LG),F(-(-u.numerator*LG//u.denominator),LG)

L2=ln_unit(F(2))

def log2(x):
    ok(x>=1,'log argument');j=0
    while x>2:x/=2;j+=1
    l,u=ln_unit(x);l=j+l/L2[1];u=j+u/L2[0]
    return F(l.numerator*LG//l.denominator,LG),F(-(-u.numerator*LG//u.denominator),LG)

def entropy_term(p,upper=False):
    if p==0:return F(0)
    return p*log2(1/p)[int(upper)]

def dimension_certificate():
    den=25200;mx=F(0)
    ok(F(1543,100)**2>238,'b coverage')
    for j in range(1543):
        lo=F(j,100);hi=F(j+1,100)
        if lo*lo>238:continue
        a=sqrt_bounds(238-lo*lo)[1]
        err=sqrt_bounds(202+(F(25,2)+hi)**2)[1]
        ub=a+err;mx=max(mx,ub)
        ok(ub*ub<F(den,17)-1,'matched core vs mismatch')
    ok(F(25,2)**2>156 and F(49,10)**2>24,'square-root rational majors')
    ok(202+(F(25,2)+F(1543,100))**2<983,'mismatch bound')
    ok(1+F(169,24)<9,'outer linear loss')
    ok(F(2,17)-F(49,10)*sqrt_bounds(F(1,den))[1]-F(9+983,den)>0,'outer matched vs mismatch')
    return {'den':den,'intervals':1543,'max_upper_ceiling_1e6':-(-mx.numerator*10**6//mx.denominator)}

def entropy_certificate(den=21500):
    e=F(1,den);outer=max(F(0),F(2,17)-F(49,10)*sqrt_bounds(e)[1]-9*e)
    base=[F(0)]+[sqrt_bounds(m*(F(1,17)-e))[0] for m in range(1,14)]
    worst=F(100);worst_j=None
    # b in [0,sqrt(238)] covered by intervals of length 1/20.
    ok(F(309,20)**2>238,'entropy b coverage')
    for j in range(309):
        lo=F(j,20);hi=F(j+1,20)
        if lo*lo>238:continue
        a=sqrt_bounds((238-lo*lo)*e)[1]
        core=[max(F(0),b-a)**2 for b in base]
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
        ok(len(v)==15 and sum(v)==1 and all(v[i]>=v[i+1] for i in range(14)) and v[-1]>=0,'majorizer')
        for i in range(15):ok(sum(v[:i+1])>=pref[i+1],'majorization prefix')
        H=sum(entropy_term(p) for p in v)
        d=(202+(F(25,2)+hi)**2)*e
        ok(0<d<F(14,15),'Fano monotone')
        penalty=entropy_term(d,True)+entropy_term(1-d,True)+d*log2(F(14))[1]
        net=H-penalty
        ok(net>F(16,5),'entropy information bound')
        if net<worst:worst=net;worst_j=j
    return {'den':den,'intervals':309,'worst_interval_index':worst_j,'information_lower_floor_1e6':worst.numerator*10**6//worst.denominator}

if __name__=='__main__':
    sc=scalar_certificate();dim=dimension_certificate();ent=entropy_certificate()
    print(json.dumps({'checks':checks,'scalar':sc,'scalar_totals':{k:sum(v[k] for v in sc.values()) for k in ('nodes','leaves','coeffs')},'dimension':dim,'entropy':ent,'negative_controls':3},indent=2))
