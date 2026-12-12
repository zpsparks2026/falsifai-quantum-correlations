#!/usr/bin/env python3
"""Separate author-side direct rational replay of padding identity and Bernstein transfer.
Requires SymPy only for symbolic identities; finite sampled checks supplement universal proof.
"""
from fractions import Fraction as F
from itertools import product
from random import Random
import sympy as S
import json
import verify_constant_cover as v
x,y,a,b,d,r,w,L,alpha=S.symbols('x y a b d r w L alpha')
I=x+y
assert S.expand((x*w+y*(1-alpha))*(x*x*r+x*y*L)-(x*d)**2*I-x**3*(r*w-d*d)-x*x*y*((1-alpha)*r+w*L-d*d)-x*y*y*(1-alpha)*L)==0
# Use global outcome flip invariance, with w=1-a-b+2d.
assert S.expand(((r+1-a-b)*w-(d+1-a-b)**2-r*w+d*d).subs(w,1-a-b+2*d))==0
rng=Random(20261212);count=0;controls=0
for n,d0,m0,kind,j in v.rows:
 for _ in range(600):
  z=F(j,10**8)+F(rng.randrange(101),100*10**8)
  d,e,m=(d0+(F(1,4)-d0)*z,z/4,m0+(F(1,2)-m0)*z) if kind=='white' else (d0,z,m0+z/2)
  maps=[(0,1,i) for i in range(n)]+[(1,-1,i) for i in range(n)]+[(0,0,0),(1,0,0)]
  def joint(a,b):
   c,t,i=maps[a];h,u,j=maps[b];return c*h+(t*h+c*u)*m+t*u*(d if i==j else e)
  def marg(a):c,t,i=maps[a];return c+t*m
  N=len(maps);atoms=[]
  while len(atoms)<rng.randrange(2,14):
   a,b=rng.randrange(N),rng.randrange(N)
   if a<2*n or b<2*n:atoms.append((a,b,rng.randrange(1,20)))
  den=sum(t for a,b,t in atoms);atoms=[(a,b,F(t,den)) for a,b,t in atoms]
  D=sum(t*joint(a,b) for a,b,t in atoms);W=sum(t*(1-marg(a)-marg(b)+2*joint(a,b)) for a,b,t in atoms);R=sum(t*u*joint(a,e) for a,b,t in atoms for c,e,u in atoms)
  for a0 in (0,n):
   L=sum(t*joint(a0,b) for a,b,t in atoms);alpha=marg(a0);K=(1-alpha)*R+W*L-D*D
   assert K>=0;count+=1
   eta=F(rng.randrange(101),100);xi=1-eta
   full=(xi*W+eta*(1-alpha))*(xi*xi*R+xi*eta*L)-(xi*D)**2
   assert full==xi**3*(R*W-D*D)+xi*xi*eta*K+xi*eta*eta*(1-alpha)*L;count+=1
 # Exact counterexample to entrywise nonnegative K on positive map: two distinct unflipped diagonal old atoms, neither new label.
 z=F(j+1,10**8);d,e,m=(d0+(F(1,4)-d0)*z,z/4,m0+(F(1,2)-m0)*z) if kind=='white' else (d0,z,m0+z/2)
 assert (1-m)*e+(1-2*m+2*d)*e-d*d<0;controls+=1
print(json.dumps({'sampled_exact_assertions':count,'negative_entrywise_controls':controls,'symbolic_identities':2,'seed':20261212},indent=2))
