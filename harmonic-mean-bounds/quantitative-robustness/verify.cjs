function audit(){
 const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
 class R{constructor(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(v){return new R(this.a*v.b+v.a*this.b,this.b*v.b)}sub(v){return new R(this.a*v.b-v.a*this.b,this.b*v.b)}mul(v){return new R(this.a*v.a,this.b*v.b)}div(v){return new R(this.a*v.b,this.b*v.a)}pow(k){return new R(this.a**BigInt(k),this.b**BigInt(k))}cmp(v){let x=this.a*v.b-v.a*this.b;return x<0n?-1:x>0n?1:0}str(){return this.a+"/"+this.b}}
 const q=(a,b=1)=>new R(a,b),one=q(1),zero=q(0),two=q(2),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y),ok=(v,m)=>{if(!v)throw Error(m)},ten=e=>q(1,10n**BigInt(e)),expLower=x=>{let e=0;while(x.cmp(ten(e))<=0)e++;return e};
 const cs=[[14,"white",1505,1506,7733,7735,100000],[14,"TV",350,351,7695,7697,100000],[9,"white",3646,3647,117,119,1000],[9,"TV",828,829,117,119,1000],[10,"TV",1415,1416,1122,1124,10000]];
 let rows=[];
 for(let [n,kind,vl,vh,tl,th,td] of cs){
  let N=q(n),l=q(tl,td),h=q(th,td),aL=N.mul(l),aH=N.mul(h),bL=one.sub(one.div(aL)),bH=one.sub(one.div(aH)),gL=N.sub(one.div(bL)),gH=N.sub(one.div(bH));
  let gapL=n===9?q(1,9):n===10?q(1,9):q(1,13),gapH=n===9?q(1,8):n===10?q(9,80):q(13,168);
  ok(l.cmp(gapL)>0&&h.cmp(gapH)<0,"entire bracket in gap");
  let cL=n===9?bL.mul(one.sub(N.mul(bH))):gL.mul(one.sub(gH));ok(cL.cmp(zero)>0,"positive gap");
  let U=N.add(two.mul(N.pow(2)).div(bL)),factor=N.pow(2).div(aL.pow(2));
  let BU=n===9?factor.mul(bH.add(N.mul(bH.pow(2)).mul(U.pow(2)))):factor.mul(one.sub(gL).div(bL).add(N.mul(U.pow(2)).div(bL)).add(N.mul(N.sub(one)).mul(U.pow(4))));
  let K=cL.mul(aL.sub(one)).mul(q(1,80)),Q=min(q(1,16),l.div(q(4)),q(1,240),K.div(two.mul(BU).mul(N).mul(one.add(q(66).mul(N)))));
  let c0=l.pow(2).mul(one.sub(two.mul(h)).pow(2));let k=two.mul(l).mul(one.sub(h));
  let rho=Q.pow(4),g0=c0.mul(rho.pow(2)).div(q(1024)),W=rho.mul(min(k,g0));let e=expLower(W),increment=ten(e+1);
  ok(W.cmp(ten(e))>0&&q(4).mul(increment).cmp(W)<0,"safe increment");
  let d=n===14?q(1,17):q(n*n,17*n*n-80*n+64),m=n===14?q(3,17):q(3*n*n-18*n+16,17*n*n-80*n+64);
  let w=one.sub(two.mul(m)).add(two.mul(d)),r=d.div(N),dv=kind==="white"?q(1,4).sub(d):zero,wv=kind==="white"?q(1,2).sub(w):q(-1),rv=kind==="white"?q(1,4).sub(r):one.sub(one.div(N));
  let A=rv.mul(wv).sub(dv.pow(2)),B=r.mul(wv).add(rv.mul(w)).sub(two.mul(d).mul(dv)),C=r.mul(w).sub(d.pow(2));
  let f=v=>A.mul(v.pow(2)).add(B.mul(v)).add(C),tt=v=>d.add(dv.mul(v)).div(w.add(wv.mul(v)));
  let lo=q(vl,1000000),hi=q(vh,1000000);
  ok(f(lo).cmp(zero)<0&&f(hi).cmp(zero)>0&&C.cmp(zero)<0&&B.cmp(zero)>0&&B.add(two.mul(A).mul(hi)).cmp(zero)>0,"root and uniqueness");
  ok(w.add(wv.mul(hi)).cmp(zero)>0&&dv.mul(w).sub(d.mul(wv)).cmp(zero)>0&&tt(lo).cmp(l)>0&&tt(hi).cmp(h)<0,"t monotonic and bracket");
  ok(d.sub(hi.add(increment)).cmp(q(1,20))>0,"distance d0");
  ok(q(4).mul(ten(e-2)).cmp(W)>0 || ten(e-2).cmp(W)>0,"large-increment negative control");
  rows.push({n,kind,tBracket:[l.str(),h.str()],rootBracket:[lo.str(),hi.str()],q0StrictPowerLower:expLower(Q),WStrictPowerLower:e,robustnessIncrementPower:e+1,cLower:cL.str(),qLower:Q.str(),rootPolynomial:[A.str(),B.str(),C.str()]});
 }
 return {method:"exact directed rational interval bounds for frozen analytic argument; independent review computation, not native certification",rows,negativeControls:"A much larger decimal increment is not justified by the conservative bound. This is a bound-check negative control, not a quantum counterexample."}
}
console.log(JSON.stringify(audit(),null,2));
