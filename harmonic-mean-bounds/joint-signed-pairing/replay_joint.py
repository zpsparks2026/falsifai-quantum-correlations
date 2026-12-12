#!/usr/bin/env python3
"""Independent author-side rational checks of signed-envelope transfer, not universal proof."""
from fractions import Fraction as Q
from random import Random
import json
rng=Random(20261211)
checks=0; cases=0; rootcases=0; control=0
rows=[(14,Q(1,17),Q(3,17),'white',150517),(14,Q(1,17),Q(3,17),'tv',35031),(9,Q(81,721),Q(97,721),'white',364686),(9,Q(81,721),Q(97,721),'tv',82816),(10,Q(100,964),Q(136,964),'tv',141533)]
def ck(a):
    global checks
    assert a
    checks+=1

def check(n,mat,sg,tg,tab=None):
    global cases,rootcases
    alpha=[sum(row) for row in mat]; beta=[sum(mat[i][j] for i in range(n)) for j in range(n)]
    I=sum(alpha)
    if not I:return
    p=q=r=s=0
    for i in range(n):
        for j in range(n):
            w=mat[i][j]; same=sg[i]==tg[j]
            if i==j:
                if same:p+=w
                else:q+=w
            else:
                if same:r+=w
                else:s+=w
    A=p+r;B=q+s;delta=r+s
    S=sum(x*y for x,y in zip(alpha,sg));T=sum(x*y for x,y in zip(beta,tg));P=abs(Q(S+T,2));U=Q(S-T,2)
    Z=sum(alpha[i]*beta[i]*sg[i]*tg[i] for i in range(n))
    ck(P<=A and abs(U)<=B)
    ck(Z>=P*P/n-q*q-Q(3,2)*q*delta-Q(delta*delta,2))
    D=max(0,P-p)**2; N=Q(r*r-D,2)
    ck(Z>=Q(p*p,n)-N-r*B-Q(B*B+q*q,2))
    L=Q(p*p,n-2) if n*r>=2*A else Q(A*A,n)-Q(r*r,2)
    ck(Z>=L-2*N-r*B-Q(B*B+q*q,2))
    x=P*P/(A*A) if A else Q(0)
    ck(D>=r*r-r*A*(1-x))
    cases+=1
    if tab is not None:
        d0,m0,kind,k=tab;v=Q(k,10**8)
        d=d0+(Q(1,4)-d0)*v if kind=='white' else d0
        e=v/4 if kind=='white' else v;m=m0+(Q(1,2)-m0)*v if kind=='white' else m0+v/2
        a=2*m-1;b=1-4*m+4*e;c=1-4*m+4*d;g=c-b;H=c*(p-q)+b*(r-s)
        F=(I+H)*(I*I-H*I+2*b*S*T+2*g*Z)-4*a*a*P*P*I
        ck(F>=0);rootcases+=1
for n,d,m,kind,k in rows:
    for rep in range(2000):
        mat=[[0]*n for _ in range(n)]
        for _ in range(1+rng.randrange(30)):
            i=rng.randrange(n);j=i if rng.randrange(3)==0 else rng.randrange(n);mat[i][j]+=rng.randrange(1,8)
        sg=[rng.choice([-1,1]) for _ in range(n)];tg=[rng.choice([-1,1]) for _ in range(n)]
        if rep%7==0:sg=[1]*n;tg=[1]*n
        if rep%11==0:tg=sg[:]
        check(n,mat,sg,tg,(d,m,kind,k))
# Exhaust all single and double pair supports, all 3-input sign assignments.
from itertools import product,combinations_with_replacement
for i,j in combinations_with_replacement(range(9),2):
    mat=[[0]*3 for _ in range(3)]
    mat[i//3][i%3]+=1;mat[j//3][j%3]+=1
    for signs in product([-1,1],repeat=6):check(3,mat,signs[:3],signs[3:])
# Bound with wrong sign on negative overlap is false.
mat=[[0,1,0],[1,0,0],[0,0,0]];sg=[1,-1,1];tg=[-1,1,1]
# all same-sign paired mass, Z=-2, p=0, r=2, P=0. Omitting AA negative correction predicts Z>=0.
assert sum(sum(mat[i])*sum(mat[j][i] for j in range(3))*sg[i]*tg[i] for i in range(3))==-2;control+=1
print(json.dumps({'exact_checks':checks,'couplings':cases,'rational_above_root_checks':rootcases,'negative_controls':control,'seed':20261211},indent=2))
