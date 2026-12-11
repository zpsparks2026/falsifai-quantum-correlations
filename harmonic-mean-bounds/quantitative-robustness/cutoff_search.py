from fractions import Fraction as F
from math import isqrt
from verify_symmetry_mean import check, ROWS

def sqrt_up(x,scale=10000):
    assert x>=0
    k=isqrt((x.numerator*scale*scale)//x.denominator)
    if F(k*k,scale*scale)<x:k+=1
    q=F(k,scale);assert q*q>=x and (k==0 or F((k-1)**2,scale*scale)<x)
    return q

def constants(l,u,a):
    assert 0<l<=u<=F(1,8) and 2*u<a<1
    M=lambda t:t*t+(1-t)**2
    c0l=l*l*(1-2*u)**2/M(l)
    c0u=u*u*(1-2*l)**2/M(u)
    k0=2*l*(1-u);ratio=c0u/k0
    ch=max(c0u*(a/2)/(a/2-u)**2,u*u/M(u),2*u*u/(1-u)**2)
    cs=max(F(1),c0u/(a/2-u)**2)
    cd=a/(1-a)
    cn=max(c0u,max(l*l,u*u,a*a/2-a*l+l*l,a*a/2-a*u+u*u)/(1-a))
    ae=sqrt_up(cn);D=sqrt_up(max(cd,2*(ratio+ch)))
    eta=max((1-2*l)*cd/2,(1-2*l)*ch+u*cs,(1-2*l)*ratio)
    return c0l,ae,D,eta,ch

def direct(n,al,au,a,ae,D):
    xl,xu=al-1,au-1
    assert 0<xl<=xu<F(1,n-1)
    c=xl*(n-1-xu)*(F(1,n-1)-xu)
    # k_A, and signed combined mu numerator, increasing on the first gap.
    ka=lambda x:-3*x*x+(n+F(2,n-1))*x-1
    mu0=lambda x:(n-2)*x+ka(x)
    assert n+F(2,n-1)-6*xu>0
    kaabs=max(abs(ka(xl)),abs(ka(xu)))
    mu=au*max(abs(mu0(xl)),abs(mu0(xu)))
    aroot=sqrt_up(a);v=aroot*ae+D
    QA=n*n*(ae*ae+2*aroot*ae*D+D*D)
    QB=n*n*(n-1)*(4*aroot*ae*D+4*D*D)+xu*ae*ae*n*n+ae*v*n**3
    QC=n**3*v*v
    Q=(n-2)*QB+kaabs*QA+2*(1-xl)*QC
    return c,mu,Q

def aggregate(n,al,au,ae,D):
    bl,bu=1-1/al,1-1/au; gl,gu=n-1/bl,n-1/bu
    H=1/(al-1)
    L0=n*(ae+H*(ae+D))
    C0=n*ae;C1=au*H*n*ae+n*(1+H)*L0
    C2=max(abs(gl-1),abs(gu-1))*C1+2*H*n*(au*L0+au*(1+H)*n*ae+(1+H)*n*L0)+H*H*n*(n-1)*(1+H)*n*((ae+D)+H*(ae+2*D))
    J=lambda a,b:n*(4*a*b*ae*D+b*b*D*D)
    J0=n*J(1,1);J1=n*(n-1)*J(1+H,1+2*H)
    J2=n*(n-1)*J(H+H*H,2*H+3*H*H)+n*(n-1)*(n-2)*J((1+H)**2,1+4*H+3*H*H)
    Q0,Q1,Q2=[(j+n*ae*c)/(al*al) for j,c in [(J0,C0),(J1,C1),(J2,C2)]]
    if n==9:
        cl=bl*(1-n*bu);mu=n*bu*bu/al;Q=bu*Q0+bu*bu*Q1
    else:
        cl=gl*(1-gu);mu=max(abs(n*(n-1)-1/(bl*bl)),abs(n*(n-1)-1/(bu*bu)))/al;Q=(1-gl)/bl*Q0+Q1/bl+Q2
    assert cl>0
    return cl*bl,mu,Q

def one(n,q,m,kind,a,method,l,u,vhi):
    c0,ae,D,eta,ch=constants(l,u,a)
    al,au=n*l,n*u
    c,mu,Q=direct(n,al,au,a,ae,D) if method=='direct' else aggregate(n,al,au,ae,D)
    w=1-2*m+2*q
    r1,d1,w1=(F(1,4)-q/n,F(1,4)-q,F(1,2)-w) if kind=='white' else (1-F(1,n),F(0),F(-1))
    kap=1-F(1,n);G=2*l*(1-l)-F(1,n);assert G>0
    L=abs(r1)+u*u*abs(w1)+2*u*abs(d1) if kind=='white' else kap-l*l
    M=abs(d1)+u*abs(w1) if kind=='white' else u+kap*max(1/(1-2*u),1/(G+2*l*l),(1-2*l)/G)
    mass0=q if kind=='white' else q-vhi
    massslope=ch*L/c0+(0 if kind=='white' else 1)
    K=c*n*mass0
    coeff=n*mu*M+(Q+n*mu*eta)*L/c0+c*n*massslope
    limit=min(K/coeff,mass0/massslope)
    assert limit>0
    return limit,(c0,ae,D,eta,ch,c,mu,Q,L,M,K,coeff,mass0,massslope)

if __name__=='__main__':
    for n,q,m,kind in ROWS:
        d=check(n,q,m,kind);l,u,vhi=F(d['t_lo']),F(d['t_hi']),F(d['root_hi'])
        for method in (['aggregate','direct'] if n==9 else ['aggregate']):
            best=max((one(n,q,m,kind,F(i,1000),method,l,u,vhi)[0],F(i,1000)) for i in range(260,651) if F(i,1000)>2*u)
            lim,a=best;values=one(n,q,m,kind,a,method,l,u,vhi)[1]
            E=0
            while F(1,10**E)>=lim:E+=1
            print(n,kind,method,'cutoff',str(a),'limit',float(lim),'E',E,'ae,D,eta,ch',*[float(v) for v in values[1:5]])
