// Standalone exact rational verifier, Node.js. Author-side GPT-6.2.
function verify(){
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
 const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("zero denominator");let g=gcd(a,b);return [a/g,b/g]};
 const add=(...xs)=>xs.reduce((a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),F(0));
 const neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(...xs)=>xs.reduce((a,b)=>F(a[0]*b[0],a[1]*b[1]),F(1));
 const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cube=a=>mul(a,a,a);
 const cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0};
 const max=(...xs)=>xs.reduce((a,b)=>cmp(a,b)>=0?a:b),min=(...xs)=>xs.reduce((a,b)=>cmp(a,b)<=0?a:b),abs=a=>a[0]<0n?neg(a):a;
 let checks=0;const assert=(b,msg)=>{checks++;if(!b)throw Error(msg)};
 const lt=(a,b)=>cmp(a,b)<0,le=(a,b)=>cmp(a,b)<=0;
 const one=F(1),zero=F(0),n=F(9),q=F(81,721),m=F(97,721),w=sub(add(one,mul(F(2),q)),mul(F(2),m)),kap=F(8,9);
 const str=a=>`${a[0]}/${a[1]}`,approx=a=>Number(a[0])/Number(a[1]);
 const isqrt=n=>{if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}};
 const sqrtUp=a=>{let s=10000n,k=isqrt(a[0]*s*s/a[1]);if(lt(F(k*k,s*s),a))k++;let z=F(k,s);assert(le(a,sq(z))&&(k===0n||lt(F((k-1n)**2n,s*s),a)),"sqrt direction");return z};
 const M=t=>add(sq(t),sq(sub(one,t)));
 const ka=x=>add(mul(F(-3),sq(x)),mul(F(37,4),x),F(-1));
 const out=[];
 for(const kind of ["white","TV"]){
  let r1=kind==="white"?sub(F(1,4),div(q,n)):kap,d1=kind==="white"?sub(F(1,4),q):zero,w1=kind==="white"?sub(F(1,2),w):F(-1);
  let A=sub(mul(r1,w1),sq(d1)),B=sub(add(mul(div(q,n),w1),mul(r1,w)),mul(F(2),q,d1)),C=sub(mul(div(q,n),w),sq(q));
  let poly=v=>add(mul(A,sq(v)),mul(B,v),C),lo=zero,hi=F(1,250);
  assert(lt(poly(lo),zero)&&lt(zero,poly(hi))&&lt(A,zero)&&lt(zero,add(B,mul(F(2),A,hi))),"root isolation");
  for(let i=0;i<65;i++){let mid=div(add(lo,hi),F(2));if(lt(poly(mid),zero))lo=mid;else hi=mid}
  assert(lt(poly(lo),zero)&&le(zero,poly(hi)),"root bracket");
  let t=v=>div(add(q,mul(d1,v)),add(w,mul(w1,v)));
  assert(lt(zero,add(w,mul(w1,hi)))&&lt(zero,sub(mul(d1,w),mul(q,w1))),"t increasing");
  let tl=t(lo),th=t(hi),scale=10n**12n,l=F(tl[0]*scale/tl[1],scale),u=F((th[0]*scale+th[1]-1n)/th[1],scale);
  assert(le(l,tl)&&le(th,u)&&lt(F(1,9),l)&&lt(u,F(1,8)),"first gap");
  let a=kind==="white"?F(203,500):F(101,250),al=mul(n,l),au=mul(n,u),xl=sub(al,one),xu=sub(au,one);
  assert(lt(mul(F(2),u),a)&&lt(a,one)&&lt(zero,xl)&&lt(xu,F(1,8)),"cutoff and gap");
  assert(lt(zero,sub(F(37,4),mul(F(6),xu)))&&lt(ka(xu),zero),"negative increasing kA");
  let cl=mul(xl,sub(F(8),xu),sub(F(1,8),xu)),mu0=x=>add(mul(F(7),x),ka(x)),mu=mul(au,max(abs(mu0(xl)),abs(mu0(xu)))),kaabs=abs(ka(xl));
  let cL=div(mul(sq(l),sq(sub(one,mul(F(2),u)))),M(l)),cU=div(mul(sq(u),sq(sub(one,mul(F(2),l)))),M(u)),kL=mul(F(2),l,sub(one,u)),ratio=div(cU,kL);
  let half=div(a,F(2)),ch=max(div(mul(cU,half),sq(sub(half,u))),div(sq(u),M(u)),div(mul(F(2),sq(u)),sq(sub(one,u)))),cs=max(one,div(cU,sq(sub(half,u)))),cd=div(a,sub(one,a));
  let cn=max(cU,div(max(sq(l),sq(u),add(div(sq(a),F(2)),neg(mul(a,l)),sq(l)),add(div(sq(a),F(2)),neg(mul(a,u)),sq(u))),sub(one,a)));
  let ae=sqrtUp(cn),D=sqrtUp(max(cd,mul(F(2),add(ratio,ch)))),eta=max(div(mul(sub(one,mul(F(2),l)),cd),F(2)),add(mul(sub(one,mul(F(2),l)),ch),mul(u,cs)),mul(sub(one,mul(F(2),l)),ratio));
  let ar=sqrtUp(a),s2a=sqrtUp(mul(F(2),a)),Emax=sub(one,l);
  // Signed AR lower, BR upper, and retained nonnegative square term.
  let QA=mul(F(81),add(sq(ae),mul(s2a,ae,D),mul(u,sq(D))));
  let QB=add(mul(F(648),add(mul(F(4),ar,ae,D),mul(F(4),Emax,sq(D)))),mul(xu,sq(ae),F(81)),mul(F(729),add(mul(a,sq(ae)),mul(Emax,ar,ae,D))));
  let b=sub(F(2),mul(F(3),xl)),ba=add(b,au),fmax=max(mul(sq(au),ba),div(mul(F(4),cube(b)),F(27)));
  assert(lt(zero,b)&&lt(zero,ba)&&lt(au,F(9,2)),"positive part bounds");
  let QF=mul(n,sq(add(mul(sqrtUp(ba),n,ar,ae),mul(sqrtUp(fmax),D))));
  let Q=add(mul(F(7),QB),mul(kaabs,QA),QF);
  let G=sub(mul(F(2),l,sub(one,l)),F(1,9));assert(lt(zero,G),"TV margin");
  let L=kind==="white"?add(r1,mul(sq(l),w1),neg(mul(F(2),l,d1))):sub(kap,sq(l));
  assert(lt(zero,L)&& (kind!=="white"|| (lt(w1,zero)&&lt(zero,d1))),"directed signed derivative");
  let N=kind==="white"?sub(d1,mul(u,w1)):add(u,mul(kap,max(div(one,sub(one,mul(F(2),u))),div(one,add(G,mul(F(2),sq(l)))),div(sub(one,mul(F(2),l)),G))));
  let mass0=kind==="white"?q:sub(q,hi),massslope=add(div(mul(ch,L),cL),kind==="white"?zero:one);
  let K=mul(cl,n,mass0),coef=add(mul(n,mu,N),div(mul(add(Q,mul(n,mu,eta)),L),cL),mul(cl,n,massslope));
  let limit=min(div(K,coef),div(mass0,massslope));
  let delta=kind==="white"?F(11,100000000):F(24,1000000000),old=kind==="white"?F(6,100000000):F(2,100000000);
  assert(lt(old,delta)&&lt(delta,limit)&&lt(mul(coef,delta),K)&&lt(mul(massslope,delta),mass0),"strict new endpoint");
  assert(!lt(mul(F(2),delta),limit),"doubled increment negative control");
  out.push({kind,cutoff:str(a),root_lo:str(lo),root_hi:str(hi),t_lo:str(l),t_hi:str(u),old:str(old),increment:str(delta),limit_approx:approx(limit),margin_ratio_approx:approx(div(mul(coef,delta),K)),mass_ratio_approx:approx(div(mul(massslope,delta),mass0)),QA:approx(QA),QB:approx(QB),QF:approx(QF)});
 }
 return {rows:out,checks,negative_controls:2};
}
console.log(JSON.stringify(verify(),null,2));
