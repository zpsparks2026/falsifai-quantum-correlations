from fractions import Fraction as F
from itertools import product
import json
from cutoff_search import one, constants
from verify_symmetry_mean import check, ROWS
from verify_symmetry_scalar import scalar

FIXED=[(F(143,500),'aggregate',F(2,10**14)),(F(57,200),'aggregate',F(4,10**15)),(F(203,500),'direct',F(6,10**8)),(F(101,250),'direct',F(2,10**8)),(F(389,1000),'aggregate',F(4,10**13))]

def verify():
    results=[]; checks=0
    for (n,q,m,kind),(a,method,delta) in zip(ROWS,FIXED):
        d=check(n,q,m,kind);l,u,vhi=F(d['t_lo']),F(d['t_hi']),F(d['root_hi'])
        lim,vals=one(n,q,m,kind,a,method,l,u,vhi)
        c0,ae,D,eta,ch,c,mu,Q,L,M,K,coeff,mass0,massslope=vals
        assert delta<lim and coeff*delta<K and mass0>massslope*delta
        assert 2*delta>=lim and delta>F(d['delta'])
        for t,x,y in product([l,(l+u)/2,u],[F(i,40) for i in range(41)],[F(i,40) for i in range(41)]):
            s,k,ct,H,g=scalar(t,x,y)
            assert ct>=c0 and g>=0 and 0<=H<=s/2
            f=(1-2*t)*H+t*(s-1)
            if s<=a:
                assert ct*((x-t)**2+(y-t)**2)/2<=ae**2*g
                assert ct*(s-2*H)<=D**2*g
                assert ct*abs(f-(s/2-t))<=eta*g
            else:
                assert ct*H<=ch*g and ct*abs(f)<=eta*g
            assert 2*(ct/k+ch)<=D**2 and (1-2*t)*ct/k<=eta
            checks+=1
        results.append(dict(n=n,metric=kind,method=method,cutoff=str(a),delta=str(delta),improvement=str(delta/F(d['delta'])),strict_margin_ratio_approx=float(coeff*delta/K),mass_ratio_approx=float(massslope*delta/mass0),limit_approx=float(lim),double_step_rejected=True,root_lo=d['root_lo'],root_hi=d['root_hi']))
    return dict(rows=results,scalar_points=checks,negative_controls=5)

if __name__=='__main__':print(json.dumps(verify(),indent=2))
