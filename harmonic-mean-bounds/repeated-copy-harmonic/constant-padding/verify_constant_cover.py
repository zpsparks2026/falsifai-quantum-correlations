#!/usr/bin/env python3
"""Exact proof of all one-constant padding cross coefficients via a comparison M-matrix.
No floating point; integer-scaled quadratic Bernstein lower bounds and SDD certificates.
"""
from fractions import Fraction as F
from math import lcm
from itertools import product
import json
rows=[(14,F(1,17),F(3,17),'white',150516),(14,F(1,17),F(3,17),'tv',35030),(9,F(81,721),F(97,721),'white',364685),(9,F(81,721),F(97,721),'tv',82815),(10,F(100,964),F(136,964),'tv',141532)]
def certify(n,d0,m0,kind,j):
 lo,hi=F(j,10**8),F(j+1,10**8);zs=[lo,(lo+hi)/2,hi]
 vals=[]
 for z in zs:
  d,e,m=(d0+(F(1,4)-d0)*z,z/4,m0+(F(1,2)-m0)*z) if kind=='white' else (d0,z,m0+z/2)
  vals.append((d,e,m))
 den=lcm(*(v.denominator for vs in vals for v in vs));assert den>0
 maps=[(0,1,i) for i in range(n)]+[(1,-1,i) for i in range(n)]+[(0,0,0),(1,0,0)]
 N=len(maps);atoms=[(a,b) for a,b in product(range(N),repeat=2) if a<2*n or b<2*n]
 def prepare(d,e,m):
  d,e,m=[int(v*den) for v in (d,e,m)]
  marg=[c*den+t*m for c,t,i in maps]
  R=[[c1*c2*den+(t1*c2+c1*t2)*m+t1*t2*(d if i==j else e) for c2,t2,j in maps] for c1,t1,i in maps]
  D=[R[a][b] for a,b in atoms];W=[den-marg[a]-marg[b]+2*D[k] for k,(a,b) in enumerate(atoms)]
  return marg,R,D,W
 samples=[prepare(*v) for v in vals]
 out=[]
 for new in (0,n):
  # New atom A_new variable, B_new constant effect zero; old atoms exclude both-constant pairs.
  # K=(1-alpha)R_old+W_old L-D_old^2. Matrix entry numerator for 2 den²:
  # (den-alpha)(R[a_i,b_j]+R[a_j,b_i])+W_i L_j+W_j L_i-2D_iD_j.
  inputs=[]
  for marg,R,D,W in samples:
   inputs.append((den-marg[new],R,D,W,[R[new][b] for a,b in atoms]))
  def bound(i,j):
   a,b=atoms[i];c,d=atoms[j];v=[]
   for e,R,D,W,L in inputs:v.append(e*(R[a][d]+R[c][b])+W[i]*L[j]+W[j]*L[i]-2*D[i]*D[j])
   # Multiply by 2 to retain all Bernstein bounds as integers, lower / (4 den²).
   return min(2*v[0],4*v[1]-v[0]-v[2],2*v[2])
  diag=[bound(i,i) for i in range(len(atoms))];assert min(diag)>=0
  neg=[{} for _ in atoms];pairs=0
  for i in range(len(atoms)):
   for j in range(i):
    b=bound(i,j);pairs+=1
    if b<0:neg[i][j]=-b;neg[j][i]=-b
  active=[i for i in range(len(atoms)) if neg[i]]
  weights={i:1 for i in active};rounds=0
  # Exact positive-vector construction (strict scaled diagonal dominance). Fail closed.
  while True:
   bad=[]
   for i in active:
    assert diag[i]>0
    need=sum(v*weights[j] for j,v in neg[i].items())
    if diag[i]*weights[i]<=need:bad.append((i,need//diag[i]+1))
   if not bad:break
   rounds+=1;assert rounds<=1000
   for i,w in bad:weights[i]=max(weights[i],w)
  margins=[diag[i]*weights[i]-sum(v*weights[j] for j,v in neg[i].items()) for i in active]
  assert all(x>0 for x in margins)
  # Negative-edge omission is rejected by a concrete exact lower-bound sign on plus maps.
  if new==0:assert len(active)>0
  else:assert len(active)==0
  out.append({'new_map':'plus' if new==0 else 'minus','atoms':len(atoms),'matrix_entries_checked':pairs+len(atoms),'active_atoms':len(active),'negative_edges':sum(len(neg[i]) for i in active)//2,'scale_denominator':4*den*den,'rounds':rounds,'max_weight':max(weights.values(),default=0),'minimum_scaled_margin':min(margins,default=0),'weights':[[list(atoms[i]),weights[i]] for i in active]})
 return {'n':n,'metric':kind,'root_bracket':[str(lo),str(hi)],'certificates':out}
if __name__=='__main__':
 res=[]
 for row in rows:
  x=certify(*row);res.append(x)
  print([(x['n'],x['metric'],a['new_map'],a['active_atoms'],a['negative_edges'],a['rounds'],a['max_weight']) for a in x['certificates']],file=__import__('sys').stderr,flush=True)
 print(json.dumps({'rows':res,'total_matrix_entry_checks':sum(a['matrix_entries_checked'] for x in res for a in x['certificates'])},indent=2))
