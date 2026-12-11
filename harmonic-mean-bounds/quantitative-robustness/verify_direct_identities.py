from fractions import Fraction as F
import sympy as s
from random import Random
import json

rng=Random(120112)
counts={'models':0,'identities':0,'inequalities':0,'coefficient_identities':0,'negative_controls':0}
def ck(v,key):
    assert bool(v);counts[key]+=1
x,n=s.symbols('x n')
L=(x-1)**2-(n-2)*x
ka=-3*x*x+(n+2/(n-1))*x-1
c=x*(n-1-x)*(1/(n-1)-x)
ck(s.cancel(x*L+(n-2)*x*x/(n-1)-c)==0,'coefficient_identities')
ck(s.cancel(2*(1-x)*x-L-2*(n-2)*x/(n-1)-ka)==0,'coefficient_identities')

def proj(d):
    v=s.Matrix([rng.randint(-4,4) for _ in range(d)])
    while not v.dot(v):v=s.Matrix([rng.randint(-4,4) for _ in range(d)])
    p=v*v.T/v.dot(v)
    if rng.randrange(3)==0:p=s.eye(d)-p
    assert p*p==p and p.T==p
    return p

def norm2(v):return v.dot(v)
for nn in [3,4,5,9]:
    for k in range(8):
        d=3; P=[proj(d) for _ in range(nn)];S=sum(P,s.zeros(d));v=s.Matrix([rng.randint(-5,5) for _ in range(d)])
        if not v.dot(v):continue
        xx=s.Rational(k+1,10*(nn-1));E=S-(1+xx)*s.eye(d)
        pv=[p*v for p in P];R=v.dot(S*v)
        if R<=0:continue
        A=sum(norm2(P[i]*pv[j]) for i in range(nn) for j in range(nn) if i!=j)
        B=sum(norm2(P[i]*P[k]*pv[j]) for i in range(nn) for j in range(nn) for k in range(nn) if len({i,j,k})==3)
        C=sum(norm2(P[j]*P[i]*pv[j]) for i in range(nn) for j in range(nn) if i!=j)
        AR=sum(w.dot(E*w) for w in pv)
        BR=sum((P[k]*pv[j]).dot(E*P[k]*pv[j]) for k in range(nn) for j in range(nn) if k!=j)
        CR=sum(norm2(E*w) for w in pv)
        ck(A==xx*R+AR,'identities');ck(B==xx*A-C+BR,'identities')
        cross=sum((P[i]*pv[j]).dot(P[i]*E*pv[j]) for i in range(nn) for j in range(nn) if i!=j)
        ck(cross==xx*AR+CR,'identities')
        ck((nn-1)*R*C>=A*A,'inequalities')
        ck(((xx-1)**2-(nn-2)*xx)*A+(nn-2)*C<=(nn-2)*BR+2*(1-xx)*(xx*AR+CR),'inequalities')
        cc=c.subs({n:nn,x:xx});kk=ka.subs({n:nn,x:xx})
        ck(cc>0 and cc*R<=(nn-2)*BR+kk*AR+2*(1-xx)*CR,'inequalities')
        if AR!=0:ck(A!=xx*R-AR,'negative_controls')
        if CR!=0:ck(cross!=xx*AR-CR,'negative_controls')
        counts['models']+=1
print(json.dumps(counts,indent=2))
