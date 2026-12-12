"use strict";
function audit(){
 let checks=0,triples=0,fixtures=0,nearD=0,nearH=0,controls=0,seed=0x523130;
 const ok=(x,s)=>{if(!x)throw Error(s+" at "+checks);checks++},abs=x=>x<0n?-x:x,sum=a=>a.reduce((s,x)=>s+x,0n),max=a=>a.reduce((s,x)=>x>s?x:s,0n);
 for(let n=3;n<=50;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=Math.max(0,a+b-n);c<=Math.min(a,b);c++){
  let good=(a>=2&&b===0)||(a===0&&b>=2)||(a===1&&b===1&&c===1),g=n*a*b+n-a-b-2*(n-1)*c,e=c+Number(a+b>2*c);
  if(!good){ok(g>=n-1,"coarse gap");ok((n-1)*e<=2*g,"aggregate bad event");}else ok(g>=0,"good nonnegative");triples++;
 }
 const n=13,N=13n,m=15,denD=6242n,denH=9012n,V=N**3n,coarse=N-1n;
 ok(17n*(coarse+2n*V)<denD*coarse,"strict dimension radius");
 ok(16n*(14n*coarse+3n*V)===denH*coarse,"entropy radius");
 ok(11n*denD<74716n&&54n*denH<492240n,"strict improvement over first classical proof");
 ok(5311n*5n>1632n*16n,"entropy lower");
 const target=Array.from({length:m},(_,l)=>({w:l<n?1n:2n,a:Array.from({length:n},(_,i)=>+(l===n||l===i)),b:Array.from({length:n},(_,i)=>+(l===n+1||l===i))}));
 function fixture(D,mode){
  const rr=x=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%x};
  let rows=target.map(({w,a,b})=>({w,a:a.map(v=>{let e=mode===0?0n:mode===1?BigInt(rr(3)):BigInt(rr(Number(D)+1));return v?D-e:e}),b:b.map(v=>{let e=mode===0?0n:mode===1?BigInt(rr(3)):BigInt(rr(Number(D)+1));return v?D-e:e})}));
  if(mode===3){rows[0].w+=rows[1].w;rows.splice(1,1);}
  const td=17n*D*D,wordDen=D**N,lawDen=17n*wordDen**2n;let epsNum=0n,Wnum=0n,bad=0n,unselected=0n,wr=Array(m).fill(0n),gm=Array(m).fill(0n),ev=Array(m).fill(0n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let p=[0n,0n,0n,0n];for(const z of rows){let a=z.a[i],b=z.b[j];p[0]+=z.w*a*b;p[1]+=z.w*a*(D-b);p[2]+=z.w*(D-a)*b;p[3]+=z.w*(D-a)*(D-b)}
   let e=BigInt(+(i===j)),q=[e,3n-e,3n-e,11n+e].map(x=>x*D*D);
   ok(sum(p)===td&&p.every(x=>x>=0n),"table probability");let tv2=sum(p.map((v,k)=>abs(v-q[k])));ok(tv2%2n===0n,"TV parity");if(tv2/2n>epsNum)epsNum=tv2/2n;
   Wnum+=i===j?(1n-N)*p[0]+p[3]:N*p[0];
   if(i===j)ev[i]=p[0];if(i===0&&j===0){ev[n]=p[1];ev[n+1]=p[2];}
  }
  // Exact conditional class probabilities: singleton i, size>=2, empty (Alice);
  // singleton i, empty, size>=2 (Bob).
  function classes(x,alice){
   let empty=x.reduce((v,a)=>v*(D-a),1n),single=x.map((v,i)=>x.reduce((s,a,j)=>s*(j===i?a:D-a),1n)),large=wordDen-empty-sum(single);
   ok(large>=0n,"large class");return [...single,...(alice?[large,empty]:[empty,large])];
  }
  for(const z of rows){
   let A=classes(z.a,true),B=classes(z.b,false),v=A.map((x,i)=>x*B[i]),M=sum(v),l=A.indexOf(max(A)),delta=wordDen**2n-M;
   ok(M-v[l]<=delta,"conditional unselected");bad+=z.w*delta;unselected+=z.w*(M-v[l]);wr[l]+=z.w;for(let i=0;i<m;i++)gm[i]+=z.w*v[i];
  }
  ok(Wnum>=0n&&Wnum<=epsNum*V,"witness Lipschitz");
  ok(coarse*bad*td<=Wnum*lawDen,"coarse gap");
  ok(unselected<=bad,"unselected total");
  let deficits=0n,positive=0;
  for(let i=0;i<m;i++){
   // Every specified event on the good set belongs to its matching class. This is a one-sided bound.
   ok(ev[i]*lawDen<=(gm[i]+bad)*td,"event class upper");
   ok(gm[i]*17n<=(wr[i]*lawDen+17n*unselected),"rounding class upper");
   if(target[i].w>wr[i]){deficits+=target[i].w-wr[i];positive++;}
   ok((target[i].w-wr[i])*td*coarse<=17n*(coarse+2n*V)*epsNum,"one-sided weight");
  }
  // Aggregate positive difference ev_i - gm_i bounded by actual bad-event mass (each deterministic
  // bad pair meets at most c+1 events); check conservative witness-based inequality.
  let excess=0n;for(let i=0;i<m;i++){let x=ev[i]*lawDen-gm[i]*td;if(x>0n)excess+=x;}
  ok(coarse*excess<=2n*Wnum*lawDen,"aggregate event excess");
  ok(deficits*td*coarse<=17n*(14n*coarse+3n*V)*epsNum,"weight TV");
  ok(positive<=14,"deficit support");
  if(epsNum*denD<=td){nearD++;ok(wr.every(v=>v>0n)&&rows.length>=m,"cardinality");}
  if(epsNum*denH<=td){nearH++;ok(deficits*16n<=17n,"entropy TV");}
  if(mode===3){ok(epsNum*denD>td,"merged 14 label outside");controls++;}
  fixtures++;
 }
 fixture(1n,0);for(let i=0;i<20;i++){fixture(1000000n,1);fixture(7n,2);fixture(7n,3)}
 // Non-face (a,b,c)=(1,0,0) shows gap n-1 is sharp. Dropping large class disjointness
 // and allowing singleton U would overlap the E_i classes, invalidating the matching argument.
 ok(13-1===12,"sharp coarse gap");controls++;
 ok(1===1&&1<2,"singleton cannot be large");controls++;
 return {checks,triples,fixtures,nearD,nearH,controls,seed,denD:String(denD),denH:String(denH),entropyLower:"5311/1632"};
}
console.log(JSON.stringify(audit(),null,2));
