#!/usr/bin/env python3
"""Author-side exact checks of expanded signs and new envelopes; not universal proof."""
from fractions import Fraction as Q
from random import Random
import json
rng=Random(20261212);checks=0;cases=0;fixed=0
rows=[(14,Q(1,17),Q(3,17),'white',150517),(14,Q(1,17),Q(3,17),'tv',35031),(9,Q(81,721),Q(97,721),'white',364686),(9,Q(81,721),Q(97,721),'tv',82816),(10,Q(100,964),Q(136,964),'tv',141533)]
def ck(a):
    global checks
    assert a
    checks+=1
for n,d0,m0,kind,k in rows:
    for rep in range(2000):
        x=[0]*n;y=[0]*n;p=q=r=s=0
        for _ in range(1+rng.randrange(35)):
            i=rng.randrange(n);j=i if rng.randrange(3)==0 else rng.randrange(n)
            a=rng.choice([-1,1]);b=rng.choice([-1,1]);w=rng.randrange(1,8)
            if rep%7==0:a=b=1
            x[i]+=w*a;y[j]+=w*b
            if i==j:
                if a==b:p+=w
                else:q+=w
            elif a==b:r+=w
            else:s+=w
        I=p+q+r+s;A=p+r;B=q+s;delta=r+s;S=sum(x);T=sum(y);P=abs(Q(S+T,2));U=Q(S-T,2);Z=sum(a*b for a,b in zip(x,y))
        ck(P<=A and abs(U)<=B)
        ck(Z>=P*P/n-q*q-Q(3,2)*q*delta-Q(delta*delta,2))
        L=Q(p*p,n-2) if n*r>=2*A else Q(A*A,n)-Q(r*r,2)
        ck(Z>=L-(A*A-P*P)-q*r-s*A-Q(B*B+q*q,2))
        # Candidate E7 improved signed norm envelope, including all cross terms.
        ck(Z>=P*P/n+Q(n-2,2*n)*r*P-Q(r*A,2)-Q((n-2)*r*r,8*n)-q*r-r*s-Q(s*s,2)-Q(B*B+q*q,2))
        cases+=1
        if n==14:
            v=Q(k,10**8);d=d0+(Q(1,4)-d0)*v if kind=='white' else d0;e=v/4 if kind=='white' else v;m=m0+(Q(1,2)-m0)*v if kind=='white' else m0+v/2
            a=2*m-1;b=1-4*m+4*e;c=1-4*m+4*d;g=c-b;H=c*(p-q)+b*(r-s)
            ck((I+H)*(I*I-H*I+2*b*S*T+2*g*Z)-4*a*a*P*P*I>=0);fixed+=1
print(json.dumps({'exact_checks':checks,'expanded_couplings':cases,'fixed14_rational_above_root_checks':fixed,'seed':20261212},indent=2))
