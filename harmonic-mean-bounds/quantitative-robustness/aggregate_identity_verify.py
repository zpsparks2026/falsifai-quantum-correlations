from fractions import Fraction as F
from collections import defaultdict
from itertools import product
# Exact free projection algebra (only adjacent idempotency, no scalar sum imposed).
class P(dict):
    def __add__(self,b):
        if not isinstance(b,P):b=P({():F(b)})
        c=defaultdict(F,self)
        for w,v in b.items():c[w]+=v
        return P({w:v for w,v in c.items() if v})
    __radd__=__add__
    def __neg__(self):return P({w:-v for w,v in self.items()})
    def __sub__(self,b):return self+-b
    def __rsub__(self,b):return -self+b
    def __mul__(self,b):
        if not isinstance(b,P):return P({w:v*b for w,v in self.items() if v*b})
        c=defaultdict(F)
        for w,v in self.items():
            for u,t in b.items():
                k=w+u[1:] if w and u and w[-1]==u[0] else w+u
                c[k]+=v*t
        return P({w:v for w,v in c.items() if v})
    __rmul__=__mul__
    def star(self):return P({w[::-1]:v for w,v in self.items()})

def check(n,alpha):
    I=P({():F(1)});ps=[P({(i,):F(1)}) for i in range(n)];S=sum(ps);E=S-alpha;h=1/(alpha-1);b=1-1/alpha;g=n-1/b
    B=[I+h*p for p in ps]
    M=[[ps[p]*B[i] if p!=i else P() for p in range(n)] for i in range(n)]
    R=[sum(m) for m in M]
    assert all(R[i]==alpha*I+E*B[i] for i in range(n))
    T1=sum(x.star()*x for m in M for x in m)
    rhs1=n*alpha*I+alpha*h*S+sum(x*E*x for x in B)
    assert T1==rhs1 and T1!=rhs1+E
    T2=P();rowchecks=0
    for i in range(n):
        for j in range(n):
            if i==j:continue
            for p in range(n):
                x=P() if p==j else M[i][p]+h*ps[p]*ps[j]*M[i][j]
                y=P() if p==j else (h*ps[i]*ps[j]+h*h*ps[i]*ps[j]*ps[i] if p==i else ps[p]+h*ps[p]*ps[i]+h*ps[p]*ps[j]+h*h*ps[p]*ps[j]*ps[i])
                assert x==y;rowchecks+=1
                T2=T2+x.star()*x
    rhs2=(n-2-h)*T1+2*h*sum(x.star()*x for x in R)+h*h*sum(x.star()*E*x for m in M for x in m)
    assert T2==rhs2 and T2!=rhs2-E and T2!=rhs2-h*h*sum(x.star()*E*x for m in M for x in m)
    t0=alpha;t1=alpha*(n+alpha*h);t2=(n-2-h)*t1+2*h*n*alpha*alpha
    assert (-b*t0+b*b*t1)/(alpha*alpha)==n*b*b/alpha
    assert ((1-g)*t0/b-t1/b+t2)/(alpha*alpha)==(n*(n-1)-1/(b*b))/alpha
    print('n',n,'alpha',alpha,'row identities',rowchecks,'T1 terms',len(T1),'T2 terms',len(T2),'3 mutation controls rejected')
if __name__=='__main__':
    for n,a in [(2,F(6,5)),(4,F(5,4)),(9,F(17,16)),(10,F(9,8)),(14,F(13,12))]:check(n,a)
