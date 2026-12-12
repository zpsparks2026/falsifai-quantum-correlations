from fractions import Fraction as F
from math import isqrt
import json
checks=0

def check(x):
    global checks
    assert x
    checks+=1

def constants(den,t):
    e=F(1,den);u2=F(1,17)-e;r=e/u2
    B=596*t*t*r+13*(1-t)**2
    S=4*t*t*238*r*(156*t*t*r+13*(1-t)**2)
    outer_gap=F(2,17)-9*e-u2/t**2
    return e,u2,r,B,S,outer_gap

t=F(193,200)
e,u2,r,B,S,g=constants(16119,t)
check(0<t<1)
check(u2>0)
check(238*e<u2)
check(g>0 and g*g>F(49,10)**2*e)
check(B<1)
check((1-B)**2>S)
# Enclose the exact universal failure bound by a rational decimal upper floor.
scale=10**12
sceil=F(isqrt(S.numerator*scale**2//S.denominator)+1,scale)
check(sceil*sceil>S)
check(B+sceil<1)
# Stronger radius fails this exact certificate (not a physical counterexample).
_,_,_,Bbad,Sbad,_=constants(16118,t)
check(Bbad<1 and (1-Bbad)**2<Sbad)
# Negative control: the penalty is indispensable for the dual inequality.
# d=1/4,n=1/4,lambda=1: n/(d+n)=1/2>lambda*n.
check(F(1,4)/(F(1,4)+F(1,4))>F(1,4))
# Rational exact square-root parametrized instances of the dual inequality.
for a in range(1,31):
    d=F(a,10)**2
    for b in range(1,21):
        lam=F(b,10)**2
        penalty=max(0,1-F(a*b,100))**2
        for c in range(21):
            n=F(c,10)
            check(n/(d+n)<=lam*n+penalty)
print(json.dumps(dict(assertions=checks,radius=str(e),t=str(t),base=str(B),radicand=str(S),strict_squared_margin=str((1-B)**2-S),failure_upper=str(B+sceil),failure_upper_decimal=float(B+sceil),outer_gap=str(g),negative_controls=2),sort_keys=True))
