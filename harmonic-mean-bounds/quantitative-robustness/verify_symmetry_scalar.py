from fractions import Fraction as F
from itertools import product
import json

def hp(x,y):
    return 2*x*y/(x+y) if x+y else F(0)

def scalar(t,x,y):
    s=x+y; k=2*t*(1-t); M=t*t+(1-t)**2; lam=(1-t)**2/M
    c0=t*t*(1-2*t)**2/M
    H=lam*hp(x,y)+(1-lam)*(s-1+hp(1-x,1-y))
    g=x*y+t*t*(1-s)-k*H
    return s,k,c0,H,g

def verify():
    counts={"scalar_points":0,"outer_points":0,"common_points":0,"assertions":0,"tv_slack_checks":0,"negative_controls":0}
    def ck(x):
        assert x; counts['assertions']+=1
    bad_outer=False; bad_common=False
    for t in [F(i,128) for i in range(1,17)]+[F(1,13),F(1,9),F(9,80),F(13,168)]:
        for x,y in product([F(i,24) for i in range(25)],repeat=2):
            s,k,c0,H,g=scalar(t,x,y)
            counts['scalar_points']+=1
            ck(0<c0<=t*t and c0/k<=F(1,14))
            ck(g>=0 and 0<=H<=s/2)
            f=(1-2*t)*H+t*(s-1)
            if s<=F(1,2):
                counts['common_points']+=1
                ck((x-t)**2*c0<=g and (y-t)**2*c0<=g)
                ck((s-2*H)*c0<=g)
                ck(abs(f-(s/2-t))*2*c0<=g)
                bad_common |= (s-2*H)*2*c0>g
            else:
                counts['outer_points']+=1
                ck(4*c0*H<=g)
                ck(abs(s-1)*c0<=g)
                ck(2*c0*abs(f)<=g)
                bad_outer |= 20*c0*H>g
    ck(bad_outer); ck(bad_common); counts['negative_controls']+=2
    # Exact support slack identity, valid for all real x,y,z; sample rational slacks.
    for n,t in [(9,F(7,60)),(10,F(14,125)),(14,F(77,1000))]:
        kap=1-F(1,n); G=2*t*(1-t)-F(1,n)
        ck(G>0)
        for eps in [F(1,100),F(3,250)]:
            for e1,e2,e3 in product([F(i,1000) for i in range(5)],repeat=3):
                z=eps-e1; y=z-eps/2+e2; x=y-eps/2+e3
                delta=kap*z-G*x-2*t*t*y
                ck((kap-t*t)*eps-delta==(1-2*t)*e1+(G+2*t*t)*e2+G*e3)
                ck(x==-e1+e2+e3 and 2*x-2*y==-eps+2*e3)
                ck(x-t*(2*x-2*y)==t*eps-e1+e2+(1-2*t)*e3)
                counts['tv_slack_checks']+=1
    return counts

if __name__=='__main__': print(json.dumps(verify(),indent=2))
