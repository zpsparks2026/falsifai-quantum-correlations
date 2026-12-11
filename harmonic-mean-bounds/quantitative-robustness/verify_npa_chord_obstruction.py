import numpy as np
from fractions import Fraction as F
from itertools import product
from math import lcm
from scipy.linalg import solve_triangular
import sys
n=int(sys.argv[1]);assert n in (4,9)

def words(k):
 if k==0:return [()]
 return [w for w in product(range(n),repeat=k) if all(a!=b for a,b in zip(w,w[1:]))]
W=[(a,b) for k in range(3) for i in range(k+1) for a in words(i) for b in words(k-i)]
wi={w:i for i,w in enumerate(W)};N=len(W)
def red(a):return tuple(x for i,x in enumerate(a) if i==0 or x!=a[i-1])
def starprod(w,v):return (red(w[0][::-1]+v[0]),red(w[1][::-1]+v[1]))
def rename(a,b):
 seen={}
 def r(x):
  if x not in seen:seen[x]=len(seen)
  return seen[x]
 return tuple(map(r,a)),tuple(map(r,b))
def orb(w):
 a,b=w;return min(rename(a,b),rename(b,a),rename(a[::-1],b[::-1]),rename(b[::-1],a[::-1]))
a=-n*(n-2);b=n;c=(n-2)*(n-1)*(2*n-1)
y={ ((),()):c,((),(0,1)):a,((),(0,1,0)):a,((),(0,1,2)):b,((),(0,1,2,0)):b,((0,),(0,1)):a,((0,),(0,1,0)):a,((0,),(0,1,2)):b,((0,),(1,)):a,((0,),(1,2)):b,((0,1),(0,1)):a,((0,1),(0,2)):b }
# Exact endpoint vector matrices, independent Fraction implementation.
I=np.array([[F(int(i==j)) for j in range(n)] for i in range(n)],dtype=object);Pi=I-F(1,n)
P=[F(n,n-1)*np.outer(Pi[:,i],Pi[:,i]) for i in range(n)]
def mat(w):
 X=I.copy()
 for i in w:X=X@P[i]
 return X
E=[]
for p,q in [([0]*n,[1]*n),([1]*n,[0]*n)]+[([int(i==j) for i in range(n)],[int(i==j) for i in range(n)]) for j in range(n)]:
 E.append([int(np.prod([p[i] for i in a])*np.prod([q[j] for j in b])) for a,b in W])
E.extend(np.array([(mat(a)@Pi@mat(b).T).ravel() for a,b in W],dtype=object).T.tolist());D=lcm(*[F(x).denominator for row in E for x in row]);E=np.array([[int(D*F(x)) for x in row] for row in E],dtype=object)
M0=E.T@E;My=np.array([[y.get(orb(starprod(w,v)),0) for v in W] for w in W],dtype=object)
# C4 maps projection words to 4 times group words, orthonormal under regular trace.
C4=np.zeros((N,N),dtype=object)
for j,(a,b) in enumerate(W):
 for aa in product([0,1],repeat=len(a)):
  for bb in product([0,1],repeat=len(b)):
   u=tuple(x for x,k in zip(a,aa) if k);v=tuple(x for x,k in zip(b,bb) if k)
   C4[wi[(u,v)],j]+=2**(2-len(a)-len(b))
M1=C4.T@C4
# Explicit rational coefficients, selected from exploratory spectral estimates.
eps,delta=(F(1,2500),F(1,250)) if n==4 else (F(1,125000),F(1,1000))
L=lcm(D**2,eps.denominator,16*delta.denominator)
M=M0*(L//D**2)+My*int(L*eps)+M1*int(F(L,16)*delta)
assert np.array_equal(M,M.T)
# Check that every matrix entry is consistent under all word relations.
mom={}
for i,w in enumerate(W):
 for j,v in enumerate(W):
  key=starprod(w,v);value=int(M[i,j]);assert key not in mom or mom[key]==value;mom[key]=value
h=n*mom[((),())]-sum(mom[((i,),())]+mom[((),(i,))] for i in range(n))
h+=sum((n-1-(2*n-3)*(i==j))*mom[((i,),(j,))] for i in range(n) for j in range(n))
normal=mom[((),())];assert normal>0 and h<0
# Congruence certificate: float proposal only; integer diagonal dominance is proof.
Mf=np.array(M,dtype=float)/L;Ch=np.linalg.cholesky(Mf);Tin=solve_triangular(Ch,np.eye(N),lower=True)
R=10**6;T=np.array([[int(round(R*x)) for x in row] for row in Tin],dtype=object)
assert all(T[i,i]!=0 and all(T[i,j]==0 for j in range(i+1,N)) for i in range(N))
G=T@M@T.T
margin=min(int(G[i,i])-sum(abs(int(G[i,j])) for j in range(N) if i!=j) for i in range(N));assert margin>0
# All joint outcome probabilities nonnegative (also follows from PSD and idempotence).
for i in range(n):
 for j in range(n):
  ai=mom[((i,),())];bj=mom[((),(j,))];ab=mom[((i,),(j,))]
  assert min(ab,ai-ab,bj-ab,normal-ai-bj+ab)>=0
print('n',n,'N',N,'D',D,'L',L,'eps',eps,'delta',delta,'word constraints',N*N,'unique words',len(mom),'Tscale',R,'min dominance margin',margin,'normalized H',F(h,normal),'approx',float(F(h,normal)))
# exact control: alter a redundant moment entry, must disagree with equal word.
assert mom[((0,),())]==int(M[wi[((0,),())],wi[((0,),())]])
assert mom[((0,),())]!=int(M[wi[((0,),())],wi[((0,),())]])+1
print('redundant projection moment mutation rejected')
