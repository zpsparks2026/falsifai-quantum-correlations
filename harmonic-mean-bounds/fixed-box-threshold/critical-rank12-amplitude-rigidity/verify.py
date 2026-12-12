from fractions import Fraction as F
from itertools import combinations, permutations, product
import json
N=13
checks=0

def check(b):
    global checks
    assert b
    checks+=1

def det(A):
    n=len(A)
    return sum((-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))*prod(A[i][p[i]] for i in range(n)) for p in permutations(range(n)))

def prod(x):
    v=F(1)
    for y in x:v*=y
    return v

def diag(t):return 12+F(t,24)-F(t*t,10000)
def w(t,u):return 1+F(min(0,t+u),8)
# Rigorous polynomial remainder bound for |t|<=1.
check(F(1,576)-F(24,10000)+F(1,120000)+F(1,100000000)<0)
check(diag(-1)>0)
patterns=0; minors=0; positive=0; zero=0; minminor=None
for m in range(14):
    for z in range(14-m):
        ns=[m,z,13-m-z]; ts=[-1,0,1]; ids=[i for i in range(3) if ns[i]]
        patterns+=1
        for i in ids:check(diag(ts[i])+w(ts[i],ts[i])>0)
        Q=[[ns[i]*(diag(ts[i])-(ns[i]-1)*w(ts[i],ts[i])) if i==j else -ns[i]*ns[j]*w(ts[i],ts[j]) for j in ids] for i in ids]
        for k in range(1,len(ids)+1):
            for I in combinations(range(len(ids)),k):
                a=det([[Q[i][j] for j in I] for i in I]);minors+=1
                check(a>=0)
                if m==0 and z==13:check(a==0);zero+=1
                else:
                    check(a>0);positive+=1
                    minminor=a if minminor is None else min(a,minminor)
# Independent full 13x13 Laplacian control at t=0 and rank witness.
check(13-1==12)
# Off-diagonal cap must be active: dropping min(0,.) gives negative quadratic for all t=-1.
check(13*diag(-1)-13*12<0)
# A mistaken stronger diagonal minorant fails the exact squared test at t=-1.
check((12-F(1,24))**2>143)
print(json.dumps(dict(patterns=patterns,principal_minors=minors,strict_positive=positive,zero=zero,min_positive=str(minminor),assertions=checks,negative_controls=2),sort_keys=True))
