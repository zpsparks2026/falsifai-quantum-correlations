"use strict";
function audit(){
 const gcd=(a,b)=>{while(b!==0n){let t=a%b;a=b;b=t}return a<0n?-a:a};
 const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b===0n)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],sq=a=>mul(a,a),max=(a,b)=>cmp(a,b)>=0n?a:b,min=(a,b)=>cmp(a,b)<=0n?a:b;
 const Z=F(0),O=F(1),S=1000000000n,R=1000000000000n;
 let checks=0;const ok=(v,s)=>{if(!v)throw Error(s);checks++};
 const down=x=>F(x[0]*R/x[1],R),up=x=>F((x[0]*R+x[1]-1n)/x[1],R);
 function isqrt(n){let lo=0n,hi=1n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m}return lo}
 function root(a){const k=isqrt(a[0]*S*S/a[1]),l=F(k,S),u=F(k+1n,S);ok(cmp(sq(l),a)<=0n&&cmp(sq(u),a)>0n,"root enclosure");return [l,u]}
 function lnUnit(y){ok(cmp(y,O)>=0n&&cmp(y,F(2))<=0n,"log reduction");const z=div(sub(y,O),add(y,O)),z2=sq(z);let term=z,sum=Z;for(let j=0;j<18;j++){sum=add(sum,div(term,F(2*j+1)));term=mul(term,z2)}const lower=mul(F(2),sum),upper=add(lower,div(mul(F(2),term),mul(F(37),sub(O,z2))));return [down(lower),up(upper)]}
 const L2=lnUnit(F(2));
 function log2(x){ok(cmp(x,O)>=0n,"log positive >=1");let j=0;while(cmp(x,F(2))>0n){x=div(x,F(2));j++}const l=lnUnit(x);return [down(add(F(j),div(l[0],L2[1]))),up(add(F(j),div(l[1],L2[0])))]}
 function entLower(p){return p[0]===0n?Z:mul(p,log2(div(O,p))[0])}
 function entUpper(p){return p[0]===0n?Z:mul(p,log2(div(O,p))[1])}
 function certificate(D){const e=F(1,D),d=mul(F(2800),e);const a=root(mul(F(700),e))[1],u=max(Z,sub(sub(F(2,17),mul(F(22),root(e)[1])),mul(F(257),e)));
 const core=[Z];for(let m=1;m<=13;m++)core.push(sq(max(Z,sub(root(mul(F(m),sub(F(1,17),e)))[0],a))));
 const pref=[Z];for(let k=1;k<15;k++){let l=15-k,b=O;for(let r=Math.max(0,l-13);r<=Math.min(2,l);r++)b=min(b,add(core[l-r],mul(F(r),u)));pref.push(sub(O,b))}pref.push(O);
 const slope=(i,j)=>div(sub(pref[j],pref[i]),F(j-i));const hull=[];for(let i=0;i<=15;i++){while(hull.length>=2&&cmp(slope(hull.at(-2),hull.at(-1)),slope(hull.at(-1),i))<0n)hull.pop();hull.push(i)}
 const v=[];for(let k=1;k<hull.length;k++){const i=hull[k-1],j=hull[k];for(let m=i;m<j;m++)v.push(slope(i,j))}
 ok(v.length===15&&v.every((x,i)=>cmp(x,Z)>=0n&&(i===0||cmp(v[i-1],x)>=0n)),"majorizer sorted");
 let p=Z;for(let i=0;i<15;i++){p=add(p,v[i]);ok(cmp(p,pref[i+1])>=0n,"prefix bound")}ok(cmp(p,O)===0n,"normalized");
 const H=v.reduce((s,x)=>add(s,entLower(x)),Z),fano=add(add(entUpper(d),entUpper(sub(O,d))),mul(d,log2(F(14))[1]));ok(cmp(d,F(14,15))<0n,"Fano monotonic");
 return {H,fano,net:sub(H,fano),hull,v};
 }
 const C=certificate(110000);
 ok(cmp(C.H,F(347,100))>0n,"entropy lower");ok(cmp(C.net,F(16,5))>0n,"strict information threshold");
 // A smaller denominator 108000 fails this conservative certificate, not the theorem.
 const negative=certificate(108000);ok(cmp(negative.net,F(16,5))<0n,"reject stronger radius by this certificate");
 // Dimension: split the matched core and mismatched core squared norm budget.
 // 37+3b/5 dominates sqrt(1200+(13+b)^2) for 0<=b<=27.
 ok(37*37===1200+13*13,"linear majorant intercept");
 ok(cmp(sub(F(92,5),mul(F(16,25),F(27))),Z)>0n,"linear majorant slope");
 ok(700*(25+9)<31*31*25,"Cauchy bound a+3b/5<31");
 ok(79000>17*(1+68*68),"core amplitude threshold");
 ok(281*281<=79000&&cmp(add(F(22,281),F(3057,79000)),F(2,17))<0n,"outer matched mass");
 const floor6=x=>String(x[0]*1000000n/x[1]);return {checks,entropyDen:110000,dimensionDen:79000,entropyLowerFloor6:floor6(C.H),fanoUpperCeil6:String((C.fano[0]*1000000n+C.fano[1]-1n)/C.fano[1]),informationLowerFloor6:floor6(C.net),negativeInformationLowerFloor6:floor6(negative.net),hull:C.hull,negativeControls:1};
}
console.log(JSON.stringify(audit(),null,2));
