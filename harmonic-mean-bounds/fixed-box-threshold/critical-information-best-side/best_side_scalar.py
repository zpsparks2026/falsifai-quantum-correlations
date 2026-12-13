import sympy as sp
from math import comb,lcm
from fractions import Fraction as F
S,T,r,z=sp.symbols('S T r z'); n=13;t=sp.Rational(1,n);x=S/n;y=T/n;s=x+y;p=x*y
D=s*(2-s);k=2*t*(1-t);lam=sp.Rational(97,100)
Hn=sp.expand(2*lam*p*(2-s)+(1-lam)*((s-1)*D+2*(1-s+p)*s))
G=sp.expand((p+t*t*(1-s))*D-k*Hn)
checks=0

def ck(v,msg=''):
 global checks
 assert v,msg
 checks+=1

def flags(V,side):
 L=(1-V)**2*(1-3*V/4) if side==0 else 0
 q=(V-1)/12
 H=1-(1-q)**2*(1+2*q) if side==1 else 0
 return L,H

def bern(expr):
 poly=sp.Poly(expr,r,z);m=poly.degree(r);n=poly.degree(z);d=poly.as_dict(); b=[]
 for i in range(m+1):
  row=[]
  for j in range(n+1):
   row.append(sum((F(v)*F(comb(i,a),comb(m,a))*F(comb(j,c),comb(n,c)) for (a,c),v in d.items() if a<=i and c<=j),F(0)))
  b.append(row)
 scale=lcm(*(v.denominator for row in b for v in row))
 return [[v.numerator*(scale//v.denominator) for v in row] for row in b]

def split1(vals):
 m=len(vals)-1;left=[vals[0]<<m];right=[vals[-1]<<m];cur=vals
 for j in range(1,m+1):
  cur=[cur[i]+cur[i+1] for i in range(len(cur)-1)]
  left.append(cur[0]<<(m-j));right.append(cur[-1]<<(m-j))
 return left,right[::-1]

def split(b,axis):
 if axis==0:
  c,d=split(list(map(list,zip(*b))),1)
  return list(map(list,zip(*c))),list(map(list,zip(*d)))
 a,c=zip(*(split1(row) for row in b));return list(a),list(c)

def cert(b,tag):
 stack=[(b,0)];nodes=leaves=depth=coeffs=0
 while stack:
  a,j=stack.pop();nodes+=1;depth=max(depth,j)
  if min(min(row) for row in a)>=0:
   leaves+=1
   for row in a:
    for c in row:ck(c>=0);coeffs+=1
   continue
  ck(j<24,('uncovered',tag,j))
  l,h=split(a,j%2);stack.extend([(h,j+1),(l,j+1)])
 ck(nodes==2*leaves-1)
 return dict(nodes=nodes,leaves=leaves,depth=depth,coeffs=coeffs)

def poly(i,j,kind,c):
 Ls,Hs=flags(S,i);Lt,Ht=flags(T,j)
 a=(1-Ls-Hs)*(1-Lt-Ht);b=S*T;bad=1-a-Hs*Lt-Ls*Ht
 Q=a*a+6*a*b+b*b;V=(a-b)**2*(a+b)
 R=x*D-Hn-Hs*Lt*D
 oo=Hs*Ht+Ls*Lt
 if kind=='outer':return (c*G*D-(bad+oo)*D**2)*Q-V*D**2-2*R**2*Q
 raise ValueError(kind)

def scalar():
 out={}
 for kind,c in [('outer',339)]:
  for i in range(2):
   for j in range(2):
    ex=sp.Poly(poly(i,j,kind,c),S,T).as_expr()
    for tr in range(2):
     A=(-1,12)[i];B=(-1,12)[j];xx=1+A*r*(z if tr else 1);yy=1+B*r*(1 if tr else z)
     tag=f'{kind}-{i}{j}-{tr}'
     # Expand via direct integer binomial substitution, avoiding expensive symbolic expansion.
     d={}
     for (m,n),v in sp.Poly(ex,S,T).terms():
      for a in range(m+1):
       for b in range(n+1):
        key=(a+b,a if tr else b)
        d[key]=d.get(key,0)+v*comb(m,a)*comb(n,b)*A**a*B**b
     out[tag]=cert(bern(sp.Poly.from_dict(d,(r,z)).as_expr()),tag)
     print(tag,out[tag],flush=True)
 return out
if __name__=='__main__':
 import json
 out=scalar(); negative=poly(0,0,'outer',337).subs({S:sp.Rational(1,10000),T:sp.Rational(1,10000)}); ck(negative<0,negative);print(json.dumps(dict(checks=checks,negative_control=str(negative),results=out,totals={k:sum(v[k] for v in out.values()) for k in ('nodes','leaves','coeffs')}),sort_keys=True))
