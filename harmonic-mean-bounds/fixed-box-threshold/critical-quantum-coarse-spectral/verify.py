from fractions import Fraction as F
import json
n=13;t=F(1,n);M=t*t+(1-t)**2;k=2*t*(1-t);lam=(1-t)**2/M
c=t*t*(1-2*t)**2/M;ch=(1-t)**2*(1-2*t)**2/M;delta=(1-2*t)/2;s0=1-delta
l=t/2;h=(1+t)/2
bands=[(F(0),l),(l,h),(h,F(1))]
checks=0
def ok(v):
    global checks
    assert v
    checks+=1
def dist0(a,b): return max(F(0),a,-b)
def g_lower(a,b,c0,d,central=False):
    lo=a+c0;hi=b+d
    if central: hi=min(hi,s0)
    if lo>hi:return None
    diag=dist0(lo/2-t,hi/2-t)**2
    if hi<=1: low=(1-hi)*(t*t-k*(1-lam)*hi/(2-hi))
    elif lo>=1: low=(lo-1)*(1-t*t-k*(2*lam/lo+1-lam))
    else: low=F(0)
    zmin=dist0(a-d,b-c0);zmax=max(abs(a-d),abs(b-c0))
    mlo=min(lo,2-hi);mhi=min(F(1),hi,2-lo)
    theta_lo=F(0) if mhi==0 else min(F(1),zmin*zmin/(mhi*mhi))
    theta_hi=F(1) if mlo==0 else min(F(1),zmax*zmax/(mlo*mlo))
    ok(0<=theta_lo<=theta_hi<=1 and diag>=0 and low>=0)
    return min((1-theta_lo)*diag+theta_lo*low,(1-theta_hi)*diag+theta_hi*low)
def cover(rects,C,kind,maxdepth=24):
    stack=[(*r,0) for r in rects];leaves=nodes=depth=empty=0
    while stack:
        a,b,c0,d,j=stack.pop();nodes+=1;depth=max(depth,j)
        if kind=='outer' and (b+d<s0 or b<c0):empty+=1;continue
        g=g_lower(a,b,c0,d,kind=='norm')
        if g is None: empty+=1;continue
        rhs=n*n*b*d if kind=='norm' else F(1)
        if C*g>=rhs:leaves+=1;ok(C*g>=rhs);continue
        if j==maxdepth:raise AssertionError(('uncovered',kind,a,b,c0,d))
        if b-a>=d-c0:
            m=(a+b)/2;stack.extend([(a,m,c0,d,j+1),(m,b,c0,d,j+1)])
        else:
            m=(c0+d)/2;stack.extend([(a,b,c0,m,j+1),(a,b,m,d,j+1)])
    ok(nodes==2*(leaves+empty)-len(rects))
    return {'leaves':leaves,'nodes':nodes,'depth':depth,'empty':empty}
def g_exact(x,y):
    s=x+y;p=x*y
    if s==0:return t*t
    if s==2:return (1-t)**2
    return p+t*t*(1-s)-k*(2*lam*p/s+(1-lam)*(s-1+2*(1-s+p)/(2-s)))
invalid=[(*bands[i],*bands[j]) for i in range(3) for j in range(3) if (i,j) not in [(1,1),(0,2),(2,0)]]
nonmid=[(*bands[i],*bands[j]) for i in range(3) for j in range(3) if (i,j)!=(1,1)]
outer=[(*bands[i],*bands[j]) for i in range(3) for j in range(3) if (i,j)!=(2,0)]
if __name__=='__main__':
    res={'bad':cover(invalid,1200,'bad'),'norm':cover(nonmid,700,'norm'),'outer':cover(outer,100,'outer')}
    ok(n*n*max(F(1),t*t/(c*delta))<=700)
    ok(n*n*max((s0/(s0-2*t))**2,1/ch)<=700)
    ok(8/delta**2+1/c<248 and 1/(c*delta)<22**2 and 1/k<8)
    ok(700<27**2 and n*(n-1)<13**2 and 2800<53**2 and 1200+(27+13)**2==2800)
    ok(112000>=17*(1+81**2) and 334**2<=112000)
    ok(F(22,334)+F(257+2800,112000)<F(2,17))
    ok(n*(F(1,17)+F(1,112000))<1)
    ok(1600**2==2560000 and F(98,1600)+F(527,2560000)<F(1,16) and F(2800,2560000)<F(1,256))
    ok(F(6641138842,112000)>59295 and F(29096171776,2560000)>11365)
    # Reject reduced constants at an interior low/middle point, not a band boundary.
    x=l-F(1,100000);y=t;gg=g_exact(x,y)
    ok(1000*gg<1);ok(500*gg<n*n*x*y)
    # Validate exact endpoint interpolation and interval lower bound on rational grid.
    grid=0
    for i in range(53):
        for j in range(53):
            x=F(i,52);y=F(j,52);s=x+y;p=x*y;g=g_exact(x,y)
            ok(g==g_lower(x,x,y,y) and g>=0)
            bi=0 if x<l else (2 if x>h else 1)
            bj=0 if y<l else (2 if y>h else 1)
            if (bi,bj) not in [(1,1),(0,2),(2,0)]:ok(1200*g>=1)
            if s<=s0 and (bi,bj)!=(1,1):ok(700*g>=n*n*p)
            if s>=s0 and x>=y and (bi,bj)!=(2,0):ok(100*g>=1)
            grid+=1
    res.update(checks=checks,grid=grid,negative_controls=2,dimensionDen=112000,entropyDen=2560000)
    print(json.dumps(res,indent=2))
