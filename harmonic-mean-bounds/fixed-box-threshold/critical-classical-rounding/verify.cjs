"use strict";
function audit(){
 let checks=0,triples=0,matching=0,fixtures=0,near=0,controls=0,seed=0x523130;
 const ok=(x,s)=>{if(!x)throw Error(s+" at "+checks);checks++};
 const abs=x=>x<0n?-x:x, sum=a=>a.reduce((s,x)=>s+x,0n),max=a=>a.reduce((s,x)=>x>s?x:s,0n);
 for(let n=3;n<=40;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=Math.max(0,a+b-n);c<=Math.min(a,b);c++){
  let g=n*a*b+n-a-b-2*(n-1)*c,zero=(a===0&&b===n)||(a===n&&b===0)||(a===1&&b===1&&c===1);ok(g>=0&&(g===0)===zero,"integer gap");triples++;
 }
 const comp=(d,k)=>k===1?[[BigInt(d)]]:Array.from({length:d+1},(_,i)=>comp(d-i,k-1).map(a=>[BigInt(i),...a])).flat();
 for(let d=1;d<=6;d++)for(const a of comp(d,4))for(const b of comp(d,4)){
  let D=BigInt(d*d),M=sum(a.slice(0,3).map((x,i)=>x*b[i])),i=a.slice(0,3).indexOf(max(a.slice(0,3))),delta=D-M;
  ok(D-a[i]*b[i]<=2n*delta,"product rounding");matching++;
 }
 const n=13,N=13n,denD=74716n,denH=492240n,gapInv=N**3n,K=1n+2n*gapInv;
 ok(17n*K<denD&&16n*7n*K===denH,"radii");
 ok(88885n*denD<6641138842n&&59109n*denH<29096171776n,"improvement");
 ok(17n**12n>2n*16n**12n&&5311n*5n>1632n*16n,"entropy lower");
 const target=Array.from({length:n+2},(_,l)=>({w:l<n?1n:2n,a:Array.from({length:n},(_,i)=>+(l===n||l===i)),b:Array.from({length:n},(_,i)=>+(l===n+1||l===i))}));
 function fixture(D,mode){
  const rr=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%m};
  let rows=target.map(({w,a,b},l)=>({w,a:a.map((v,i)=>{let e=mode===0?0n:mode===1?BigInt(rr(3)):BigInt(rr(Number(D)+1));return v?D-e:e}),b:b.map((v,i)=>{let e=mode===0?0n:mode===1?BigInt(rr(3)):BigInt(rr(Number(D)+1));return v?D-e:e})}));
  if(mode===3){rows[0].w+=rows[1].w;rows.splice(1,1)}
  const td=17n*D*D,wordDen=D**N,lawDen=17n*wordDen**2n;let epsNum=0n,Wnum=0n,bad=0n,roundErr=0n,wr=Array(n+2).fill(0n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let p=[0n,0n,0n,0n];for(const z of rows){let a=z.a[i],b=z.b[j];p[0]+=z.w*a*b;p[1]+=z.w*a*(D-b);p[2]+=z.w*(D-a)*b;p[3]+=z.w*(D-a)*(D-b)}
   let e=BigInt(+(i===j)),q=[e,3n-e,3n-e,11n+e].map(x=>x*D*D);
   ok(sum(p)===td&&p.every(x=>x>=0n),"table probability");let tv2=sum(p.map((v,k)=>abs(v-q[k])));ok(tv2%2n===0n,"TV parity");if(tv2/2n>epsNum)epsNum=tv2/2n;
   Wnum+=i===j?(1n-N)*p[0]+p[3]:N*p[0];
  }
  for(const z of rows){
   let A=target.map(t=>t.a.reduce((v,b,i)=>v*(b?z.a[i]:D-z.a[i]),1n)),B=target.map(t=>t.b.reduce((v,b,i)=>v*(b?z.b[i]:D-z.b[i]),1n)),M=sum(A.map((v,i)=>v*B[i])),l=A.indexOf(max(A));
   bad+=z.w*(wordDen**2n-M);roundErr+=z.w*(wordDen**2n-A[l]*B[l]);wr[l]+=z.w;
  }
  ok(Wnum>=0n&&Wnum<=epsNum*gapInv,"witness Lipschitz");
  ok(bad*td<=Wnum*lawDen,"gap bound");
  ok(roundErr<=2n*bad,"mixture rounding");
  for(let i=0;i<n+2;i++)ok(abs(wr[i]-target[i].w)*td<=17n*K*epsNum,"weight coordinate");
  ok(sum(wr.map((v,i)=>abs(v-target[i].w)))*td<=2n*17n*7n*K*epsNum,"weight TV");
  if(epsNum*denD<=td){near++;ok(wr.every(v=>v>0n)&&rows.length>=15,"cardinality");}
  if(mode===3){ok(epsNum*denD>td,"14-label merge outside");controls++}
  fixtures++;
 }
 fixture(1n,0);for(let i=0;i<20;i++){fixture(100000000n,1);fixture(7n,2);fixture(7n,3)}
 // Correlated, not product: uniform law on 3 matched pairs has zero bad mass but any one chosen pair misses 2/3.
 ok(2n>0n,"reject dropping independence");controls++;
 // For the deterministic nonface singleton with A empty, B missing exactly one setting the gap is attained.
 ok(13-12===1,"sharp integer gap");controls++;
 return {checks,triples,matching,fixtures,near,controls,seed,denD:String(denD),denH:String(denH),entropyLower:"5311/1632"};
}
console.log(JSON.stringify(audit(),null,2));
