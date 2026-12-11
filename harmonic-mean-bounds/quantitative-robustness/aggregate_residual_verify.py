from fractions import Fraction as F
from math import isqrt

def bound(n,q,m,kind):
    w=1-2*m+2*q
    r1,d1,w1=(F(1,4)-q/n,F(1,4)-q,F(1,2)-w) if kind=='white' else (1-F(1,n),F(0),F(-1))
    A=r1*w1-d1*d1;B=q/n*w1+r1*w-2*q*d1;C=q/n*w-q*q
    f=lambda x:A*x*x+B*x+C
    l0,u0=F(0),F(1,250)
    assert f(l0)<0<f(u0) and A<0 and B+2*A*u0>0
    for _ in range(65):
        mid=(l0+u0)/2
        if f(mid)<0:l0=mid
        else:u0=mid
    assert f(l0)<0<=f(u0)
    tf=lambda v:(q+d1*v)/(w+w1*v)
    assert w+w1*u0>0
    tl,th=sorted([tf(l0),tf(u0)])
    scale=10**12
    l=F(tl.numerator*scale//tl.denominator,scale);h=F(-(-th.numerator*scale//th.denominator),scale)
    gaps={9:(F(1,9),F(1,8)),10:(F(1,9),F(9,80)),14:(F(1,13),F(13,168))}
    assert gaps[n][0]<l<=h<gaps[n][1]
    al,au=n*l,n*h;bl,bu=1-1/al,1-1/au;gl,gu=n-1/bl,n-1/bu
    H=1/(al-1);D=isqrt(13*n-1)+1;N=n
    # upper bound on ||(T_k-t_k I)xi||/z
    L=N*(1+H*(1+D))
    C0=F(N);C1=au*H*N+N*(1+H)*L
    C2=(max(abs(gl-1),abs(gu-1))*C1+2*H*N*(au*L+au*(1+H)*N+(1+H)*N*L)+H*H*N*(N-1)*(1+H)*N*((1+D)+H*(1+2*D)))
    # upper bound on all individual quadratic mirror-transfer errors
    J=lambda a,b:N*(4*a*b*D+b*b*D*D)
    J0=N*J(1,1)
    J1=N*(N-1)*J(1+H,1+2*H)
    J2=N*(N-1)*J(H+H*H,2*H+3*H*H)+N*(N-1)*(N-2)*J((1+H)**2,1+4*H+3*H*H)
    Q0,Q1,Q2=[(j+N*c)/(al*al) for j,c in [(J0,C0),(J1,C1),(J2,C2)]]
    if n==9:
        cl=bl*(1-N*bu);mu=N*bu*bu/al;Q=bu*Q0+bu*bu*Q1
    else:
        cl=gl*(1-gu);mu=max(abs(N*(N-1)-1/(bl*bl)),abs(N*(N-1)-1/(bu*bu)))/al;Q=(1-gl)/bl*Q0+Q1/bl+Q2
    assert cl>0
    K=cl*bl*N/40 # d0=1/20
    # choose a rational radius with exact strict contradiction
    zlo,zhi=F(0),F(1,160)
    for _ in range(64):
        mid=(zlo+zhi)/2
        if N*mu*mid+Q*mid*mid<K:zlo=mid
        else:zhi=mid
    # round downward to 15 significant decimal-place grid; margin strict
    z=F(zlo.numerator*10**18//zlo.denominator,10**18)
    assert z>0 and z<=F(1,160) and N*mu*z+Q*z*z<K
    W=l*l*(1-2*h)**2*z*z
    slope=abs(r1)+h*h*abs(w1)+2*h*abs(d1) if kind=='white' else 1-F(1,N)
    E=0
    while slope*F(1,10**E)>=W:E+=1
    assert q-u0-F(1,10**E)>F(1,20)
    assert slope*F(1,10**E)<W<=slope*F(1,10**(E-1))
    print(n,kind,'v0',float(l0),'t bracket',l,h,'z',z,'mu',float(mu),'Q',float(Q),'W',float(W),'E',E)
    return E
if __name__=='__main__':
    rows=[(14,F(1,17),F(3,17),'white'),(14,F(1,17),F(3,17),'TV'),(9,F(81,721),F(97,721),'white'),(9,F(81,721),F(97,721),'TV'),(10,F(100,964),F(136,964),'TV')]
    print('exponents', [bound(*r) for r in rows])
