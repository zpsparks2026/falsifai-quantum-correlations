from fractions import Fraction as F
from math import isqrt
import json

ROWS=[(14,F(1,17),F(3,17),'white'),(14,F(1,17),F(3,17),'TV'),(9,F(81,721),F(97,721),'white'),(9,F(81,721),F(97,721),'TV'),(10,F(100,964),F(136,964),'TV')]

def check(n,q,m,kind):
    w=1-2*m+2*q
    r1,d1,w1=(F(1,4)-q/n,F(1,4)-q,F(1,2)-w) if kind=='white' else (1-F(1,n),F(0),F(-1))
    A=r1*w1-d1*d1; B=q/n*w1+r1*w-2*q*d1; C=q/n*w-q*q
    f=lambda x:A*x*x+B*x+C
    lo,hi=F(0),F(1,250)
    assert f(lo)<0<f(hi) and A<0 and B+2*A*hi>0
    for _ in range(65):
        mid=(lo+hi)/2
        if f(mid)<0:lo=mid
        else:hi=mid
    assert f(lo)<0<=f(hi)
    tf=lambda v:(q+d1*v)/(w+w1*v)
    assert w+w1*hi>0
    tl,th=sorted([tf(lo),tf(hi)])
    scale=10**12
    l=F(tl.numerator*scale//tl.denominator,scale)
    u=F(-(-th.numerator*scale//th.denominator),scale)
    gaps={9:(F(1,9),F(1,8)),10:(F(1,9),F(9,80)),14:(F(1,13),F(13,168))}
    assert gaps[n][0]<l<=u<gaps[n][1] and F(1,n)<=l<=u<=F(1,8)
    al,au=n*l,n*u; bl,bu=1-1/al,1-1/au; gl,gu=n-1/bl,n-1/bu
    H=1/(al-1); D=1
    # Directed upper bounds from the public aggregate residual proof PR3.
    L0=n*(1+H*(1+D))
    C0=F(n); C1=au*H*n+n*(1+H)*L0
    C2=max(abs(gl-1),abs(gu-1))*C1+2*H*n*(au*L0+au*(1+H)*n+(1+H)*n*L0)+H*H*n*(n-1)*(1+H)*n*((1+D)+H*(1+2*D))
    J=lambda a,b:n*(4*a*b*D+b*b*D*D)
    J0=n*J(1,1); J1=n*(n-1)*J(1+H,1+2*H)
    J2=n*(n-1)*J(H+H*H,2*H+3*H*H)+n*(n-1)*(n-2)*J((1+H)**2,1+4*H+3*H*H)
    Q0,Q1,Q2=[(j+n*c)/(al*al) for j,c in [(J0,C0),(J1,C1),(J2,C2)]]
    if n==9:
        cl=bl*(1-n*bu); mu=n*bu*bu/al; Q=bu*Q0+bu*bu*Q1
    else:
        cl=gl*(1-gu); mu=max(abs(n*(n-1)-1/(bl*bl)),abs(n*(n-1)-1/(bu*bu)))/al; Q=(1-gl)/bl*Q0+Q1/bl+Q2
    assert cl>0
    d0=F(1,20); K=cl*bl*n*d0/2; c0=l*l*(1-2*u)**2
    kappa=1-F(1,n); Gamma_l=2*l*(1-l)-F(1,n)
    assert c0>0 and Gamma_l>0
    if kind=='white':
        L=abs(r1)+u*u*abs(w1)+2*u*abs(d1)
        M=abs(d1)+u*abs(w1)
    else:
        L=kappa
        M=u+kappa*max(1/(1-2*u),1/(Gamma_l+2*l*l),(1-2*l)/Gamma_l)
    coeff=n*mu*M+(Q+F(1,2)*n*mu)*L/c0
    # Upper delta for all sufficient strict conditions.
    limit=min(K/coeff,c0*(d0/8)**2/L,q-hi-d0)
    assert limit>0
    # Find largest safe decimal-power increment, strictly inside all conditions.
    E=0
    while F(1,10**E)>=limit:E+=1
    delta=F(1,10**E)
    def passes(d):
        return coeff*d<K and L*d/c0<(d0/8)**2 and q-hi-d>d0
    assert passes(delta) and not passes(10*delta)
    return {'n':n,'metric':kind,'root_lo':str(lo),'root_hi':str(hi),'t_lo':str(l),'t_hi':str(u),'E':E,'delta':str(delta),'K_approx':float(K),'mu_approx':float(mu),'Q_approx':float(Q),'L_approx':float(L),'M_approx':float(M),'limit_approx':float(limit),'margin_ratio_approx':float(coeff*delta/K),'next_decimal_rejected':True}

if __name__=='__main__':
    results=[check(*row) for row in ROWS]
    print(json.dumps(results,indent=2))
