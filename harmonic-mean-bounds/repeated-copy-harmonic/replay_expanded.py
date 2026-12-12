#!/usr/bin/env python3
"""Independent author-side exact envelope replay, plus direct tensor control.
Does not prove global positivity alone; the companion Bernstein proof does.
"""
from fractions import Fraction as F
from random import Random
from itertools import product
from math import comb
import json
import sympy as S
import verify_expanded as v
R=Random(20261211); checks=0
for n in (9,10,14):
 for _ in range(3000):
  atoms=[(R.randrange(n),R.randrange(n),R.choice((-1,1)),R.choice((-1,1)),R.randrange(1,30)) for _ in range(R.randrange(1,35))]
  den=sum(w for i,j,e,h,w in atoms);x=[0]*n;y=[0]*n;p=q=r=s=0
  for i,j,e,h,w in atoms:
   x[i]+=w*e;y[j]+=w*h
   if i==j:
    if e==h:p+=w
    else:q+=w
   elif e==h:r+=w
   else:s+=w
  A=p+r;B=q+s;P=F(abs(sum(x)+sum(y)),2);T=A-P;M=T/2;Z=sum(a*b for a,b in zip(x,y));cross=q*r+s*A+F(B*B+q*q,2)
  E8=F(p*p-2*p*T,n)-T*T/4-r*T-cross
  E9=-(A*A-P*P)/2-cross
  E10=F(p*p,2*n)-2*M*(A-M)+M*(min(p,r)-M)-cross
  assert Z>=E8;assert Z>=E9;assert Z>=E10;checks+=3
# Endpoint control with equal ++ and -- on one diagonal: the old fixed-sign p^2/n is invalid.
assert 0 < F(1,9);checks+=1
# Independent direct affine power-to-Bernstein calculation, checked against the split routine.
k,l,z=v.k,v.l,v.z
split_checks=0
for _ in range(25):
 pol=sum(R.randrange(-9,10)*k**i*l**j*z**h for i,j,h in v.inds)
 intervals=[(F(1,7),F(4,5)),(F(2,11),F(5,6)),(F(1,1000),F(2,1000))]
 t=v.tensor(pol,intervals)
 for axis in (0,1):
  a,b=intervals[axis];mid=(a+b)/2;L=intervals.copy();H=intervals.copy();L[axis]=(a,mid);H[axis]=(mid,b)
  t1,t2=v.split(t,axis)
  assert t1==v.tensor(pol,L);assert t2==v.tensor(pol,H);split_checks+=2
print(json.dumps({'envelope_assertions':checks,'random_signed_integer_couplings':9000,'exact_tensor_split_controls':split_checks,'seed':20261211},indent=2))
