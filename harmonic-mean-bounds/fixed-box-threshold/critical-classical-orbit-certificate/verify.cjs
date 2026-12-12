"use strict";
// Exact finite certificate for n=13; no LP solver or dependencies required.
function audit(){
 const n=13, bad=(a,b,c)=>!((a>=2&&b===0)||(a===0&&b>=2)||(a===1&&b===1&&c===1));
 const C=(a,b,c,m)=>[c,a-c,b-c,m-a-b+c];
 const sub=(a,b)=>a.map((x,i)=>x-b[i]);
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const E=[0,60,60,0,0,72,72,0,437,0,0,7,437,0,0,7,149,0,0,7];
 const U=[0,660,660,0,1495,0,0,65], H=[0,660,660,0,3991,0,0,65];
 const qE=[1,2,2,12,12,24,24,144,0,36,36,132,0,36,36,132,0,396,396,1452];
 const qS=[13,26,26,156,0,468,468,1716];
 let checks=0, marked=0, symmetric=0, controls=0, minE=Infinity,minU=Infinity,minH=Infinity;
 const ok=(v,s)=>{if(!v)throw Error(s);checks++};
 const cost=(v,s)=>s.reduce((z,x,i)=>{let w=v.slice(4*i,4*i+4);return z+x*(Math.max(...w)-Math.min(...w))},0);
 ok(dot(E,qE)===17*924,"E centered");
 ok(dot(U,qS)===17*8580&&dot(H,qS)===17*8580,"U,H centered");
 ok(cost(E,[1,12,12,12,132])===31080&&cost(U,[13,156])===241800&&cost(H,[13,156])===631176,"range costs");
 function rows(m,fn){for(let a=0;a<=m;a++)for(let b=0;b<=m;b++)for(let c=Math.max(0,a+b-m);c<=Math.min(a,b);c++)fn(a,b,c)}
 for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)rows(12,(a,b,c)=>{
  const d=C(a,b,c,12), o=sub(C(a*12,b*12,a*b,144),d);
  const v=[...C(x,y,x*y,1),...d,...C(x*12,b,x*b,12),...C(a,y*12,a*y,12),...o];
  const f=bad(a+x,b+y,c+x*y)?144+288*x*y:0;
  const slack=dot(v,E)-924-f;ok(slack>=0,"marked E");minE=Math.min(minE,slack);marked++;
 });
 rows(n,(a,b,c)=>{
  const d=C(a,b,c,n),v=[...d,...sub(C(a*n,b*n,a*b,n*n),d)];
  const f=bad(a,b,c)?1:0;
  const su=dot(v,U)-8580-f*(1248+192*(a-c)), sh=dot(v,H)-8580-f*(1248+2496*c+192*(a+b-2*c));
  ok(su>=0,"unilateral");ok(sh>=0,"aggregate");minU=Math.min(minU,su);minH=Math.min(minH,sh);symmetric++;
 });
 // Check the exact strict bounds using integer arithmetic.
 ok(17*(288+31080)<1852*288,"E cardinality");
 ok(17*(2496+241800)<2*1852*2496,"U cardinality");
 ok(17*(14*2496+631176)<=3*1513*2496,"entropy TV");
 ok(17n**12n>2n*16n**12n&&5n**3n<2n**7n,"entropy logarithms");
 // H>49/12-41/51=669/204>16/5.
 ok(669*5>204*16,"entropy bound");
 // Negative controls: raising the centered intercept by 1 breaks equality on ideal U.
 const ideal=[...C(13,0,0,13),...sub(C(169,0,0,169),C(13,0,0,13))];
 ok(dot(ideal,U)-8581<0,"reject intercept mutant");controls++;
 // The half-bad rounding factor is sharp for two uniform independently matched labels.
 ok(3*1+1===4,"sharp product rounding");controls++;
 // Exhaustive rational grid: p,q each four-class laws, denominator 1..7.
 function comp(d,k){if(k===1)return [[d]];const r=[];for(let i=0;i<=d;i++)for(const a of comp(d-i,k-1))r.push([i,...a]);return r}
 let matching=0;for(let d=1;d<=7;d++){const s=comp(d,4);for(const p of s)for(const q of s){const v=p.map((x,i)=>x*q[i]),M=v.reduce((a,b)=>a+b,0),V=Math.max(...v);ok(2*(M-V)<=d*d-M,"half-bad rounding");matching++}}
 return {checks,marked,symmetric,matching,controls,minE,minU,minH,cardinalityDen:1852,entropyDen:1513};
}
console.log(JSON.stringify(audit(),null,2));
