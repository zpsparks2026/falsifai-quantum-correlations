from itertools import product, combinations
from collections import Counter
from fractions import Fraction as F
from pathlib import Path
import json
from functools import lru_cache
n=14
I=((),())
# Pair of reduced party words, independent of discovery's relabeling method.
W=[I]+[((i,),()) for i in range(n)]+[((),(i,)) for i in range(n)]+[((i,j),()) for i in range(n) for j in range(n) if i!=j]+[((),(i,j)) for i in range(n) for j in range(n) if i!=j]+[((i,),(j,)) for i in range(n) for j in range(n)]
assert len(W)==len(set(W))==589

def reduce(s):
    r=[]
    for i in s:
        if not r or r[-1]!=i:r.append(i)
    return tuple(r)
def mul(u,v):return tuple(reduce(x[::-1]+y) for x,y in zip(u,v))
@lru_cache(None)
def orbit(w):
    def mask(a,b):
        z=a+b
        return len(a),len(b),sum((z[i]==z[j])<<k for k,(i,j) in enumerate(combinations(range(len(z)),2)))
    a,b=w
    return min(mask(a,b),mask(b,a),mask(a[::-1],b[::-1]),mask(b[::-1],a[::-1]))
obs=[orbit(w) for w in [I,((0,),()),((0,),(0,)),((0,),(1,))]]
# Enumerate all possible orbits, not just the formerly zero face.
orb={(u,v):orbit(mul(u,v)) for u,v in product(W,repeat=2)}
allkeys=set(orb.values())
assert len(allkeys)==24 and len(set(obs))==4
alpha=lambda i: int(i==0)-int(i==1)
beta={(0,1):1,(1,0):1,(2,3):1,(3,2):1,(0,2):-1,(2,0):-1,(1,3):-1,(3,1):-1}
gamma={(0,1):1,(1,2):1,(2,0):1,(1,0):-1,(2,1):-1,(0,2):-1}

def coordinates(kind,w):
    a,b=w;s=1 if kind[1]=='+' else -1
    L=int(len(a)==1 and not b);R=int(len(b)==1 and not a)
    LL=int(len(a)==2 and not b);RR=int(len(b)==2 and not a)
    D=int(len(a)==len(b)==1 and a==b);Z=int(len(a)==len(b)==1 and a!=b)
    if kind[0]=='T':
        q=[L+s*R,LL+s*RR]
        return [int(w==I)]+q+[D,Z] if s==1 else q
    if kind[0]=='V':
        q=[(alpha(a[0]) if L else 0)+s*(alpha(b[0]) if R else 0)]
        q += [(alpha(a[j]) if LL else 0)+s*(alpha(b[j]) if RR else 0) for j in (0,1)]
        z=alpha(a[0])+s*alpha(b[0]) if Z else 0
        return q+[alpha(a[0]) if D else 0,z] if s==1 else q+[z]
    f=beta if kind[0]=='P' else gamma
    q=[(f.get(a,0) if LL else 0)+s*(f.get(b,0) if RR else 0)]
    return q+[f.get((a[0],b[0]),0) if Z else 0] if kind in ('P+','K-') else q

def replay(path):
    data=json.loads(Path(path).read_text()); rows=data['rows'];total=Counter();parts=[];terms=0
    for k,v,h in rows:
        h=int(h);assert h>0
        p={}
        for w in W:
            c=coordinates(k,w);assert len(c)==len(v)
            value=sum(x*y for x,y in zip(c,v))
            if value:p[w]=value
        C=Counter()
        for (u,a),(v,b) in product(p.items(),repeat=2):
            C[orb[u,v]]+=h*a*b;terms+=1
        total.update(C);parts.append(C)
    assert set(total)<=allkeys
    assert all(total[k]==0 for k in allkeys-set(obs))
    c,a,d,z=[total[k] for k in obs]
    assert [str(v) for v in (c,a,d,z)]==data['observables']
    assert a<0 and d<0 and z+a+d>0
    gap=-(F(c)+F(3*a+d,17));slope=z+F(a,2);radius=gap/slope
    assert gap>0 and slope>0
    # Each removed square must break cancellation or change fixed coefficients.
    bad=sum(any(C[k] for k in allkeys-set(obs)) for C in parts)
    assert bad>0
    m=radius.denominator//radius.numerator+1
    assert gap-slope/F(m)>0 and gap-slope/F(m-1)<=0
    print(path,'squares',len(rows),'products',terms,'all orbits',len(allkeys),'free residuals',len(allkeys-set(obs)),'drop controls',bad)
    print('coefficients',c,a,d,z)
    print('radius (open)',radius,'closed 1/'+str(m),'margin',gap-slope/F(m),'improvement vs old closed radius',float(F(4084441,m)))
    return radius,m
if __name__=='__main__':
    for p in ('cert_1_5000.json',):
        replay(p)
