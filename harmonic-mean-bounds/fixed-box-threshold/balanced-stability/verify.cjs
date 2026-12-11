console.log(JSON.stringify((function verify(){
 const B=BigInt, sum=a=>a.reduce((s,x)=>s+x,0n), max=a=>a.reduce((s,x)=>s>x?s:x),min=a=>a.reduce((s,x)=>s<x?s:x);
 let checks=0,tables=0,balanced=0,uniform=0,params=0,negative=0,seed=20261211;
 const rng=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%m};
 function ok(x,m){if(!x)throw Error(m);checks++} function reject(x,m){ok(!x,m);negative++}
 const det=(n,a,b)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let p=[0n,0n,0n,0n];p[2*a[i]+b[j]]=1n;return p}));
 const twirl=p=>p.map((r,i)=>r.map((_,j)=>[0,1,2,3].map(k=>sum(p.map((_,s)=>p[(i+s)%p.length][(j+s)%p.length][k])))));
 const add=(p,q)=>p.map((r,i)=>r.map((v,j)=>v.map((x,k)=>x+q[i][j][k])));
 function metrics(p,D){
  let n=B(p.length),aa=p.map(r=>r[0][0]+r[0][1]),bb=p[0].map(q=>q[0]+q[2]),dd=p.map((r,i)=>r[i][0]),ww=p.map((r,i)=>r[i][0]+r[i][3]);
  for(let i=0;i<p.length;i++)for(let j=0;j<p.length;j++){let q=p[i][j];ok(sum(q)===D&&q.every(x=>x>=0n)&&q[0]+q[1]===aa[i]&&q[0]+q[2]===bb[j],"valid NS");}
  let S=sum(p.flat().map(q=>q[0])),G=sum(dd),M=sum(ww),O=S-G,E=max(p.flat().map(q=>q[0]+q[3]));
  let defect=sum(aa)-n*min(aa)+sum(bb)-n*min(bb)+2n*(n*max(dd)-G);
  ok(n*E<=M+defect+2n*n*O,"nonuniformity transfer");
  let two=ww.slice().sort((a,b)=>a>b?-1:a<b?1:0).slice(0,2);ok(E<=sum(two)+2n*O,"top two");
  ok(S*M>=n*G*G,"harmonic");
  let bal=aa.every(x=>x===aa[0])&&bb.every(x=>x===bb[0])&&dd.every(x=>x===dd[0]), uni=ww.every(x=>x===ww[0]);
  if(bal){ok(n*E<=M+2n*n*O,"balanced context");balanced++} if(uni){ok(n*E<=2n*M+2n*n*O,"uniform agreement");uniform++}
  tables++;return {n,S,G,M,O,E,defect,bal,uni};
 }
 function parameter(v,a,b){let {n,S,G,M,E,defect,bal,uni}=v, h=b-n*a, first=2n*n*a<=b,c=first?n*n*a*a:h*h;
  let Z=b*b*S+n*a*a*M-2n*n*a*b*G;
  ok(a>0n&&h>0n,"parameter domain");ok(n*Z>=c*M,"prior penalty");ok(n*Z>=c*(n*E-defect),"defect penalty");
  if(bal)ok(Z>=c*E,"balanced sharp");if(uni)ok(2n*Z>=c*E,"uniform matched agreement");params++;return {Z,c};
 }
 function grid(p,D){let v=metrics(p,D);for(let a=1n;a<12n;a++)parameter(v,a,12n*v.n);return v;}
 for(let n=2;n<=9;n++)for(let k=0;k<70;k++){
   let a=Array.from({length:n},()=>rng(2)),b=Array.from({length:n},()=>rng(2)),c=Array.from({length:n},()=>rng(2)),d=Array.from({length:n},()=>rng(2)),p=add(det(n,a,b),det(n,c,d));
   grid(p,2n);grid(twirl(p),2n*B(n));
 }
 const I=[[25n,0n],[0n,25n]], Z=[[0n,0n],[0n,0n]],P=[[25n,0n],[0n,0n]],Q=[[0n,0n],[0n,25n]],R=[[9n,12n],[12n,16n]],T=[[16n,-12n],[-12n,9n]],lib=[I,Z,P,Q,R,T];
 const sub=(a,b)=>a.map((r,i)=>r.map((v,j)=>v-b[i][j]));
 function tens(A,Bm,v){let s=0n;for(let i=0;i<4;i++)for(let j=0;j<4;j++)s+=v[i]*v[j]*A[i>>1][j>>1]*Bm[i&1][j&1];return s}
 for(let n=2;n<=7;n++)for(let k=0;k<40;k++){
  let a=Array.from({length:n},()=>lib[rng(lib.length)]),b=Array.from({length:n},()=>lib[rng(lib.length)]),v=Array.from({length:4},()=>B(rng(11)-5));if(v.every(x=>x===0n))v[0]=1n;
  let den=625n*sum(v.map(x=>x*x)),p=a.map(A=>b.map(Bm=>[tens(A,Bm,v),tens(A,sub(I,Bm),v),tens(sub(I,A),Bm,v),tens(sub(I,A),sub(I,Bm),v)]));
  grid(p,den);grid(twirl(p),den*B(n));
 }
 for(let n=2;n<=20;n++){
  let N=B(n),ones=Array(n).fill(1),hot=ones.map((_,i)=>i===0?0:1);
  let all=metrics(det(n,ones,ones),1n),one=metrics(twirl(det(n,hot,hot)),N);
  let f=ones.map((_,i)=>i%2),g=f.map(x=>1-x),part=metrics(add(det(n,ones,f),det(n,g,ones)),2n);
  ok(part.uni&&!part.bal&&part.E===2n&&part.G===0n&&part.O===0n,"uniform sharp witness");
  for(let a=1n;a<12n;a++){let b=12n*N,low=2n*N*a<=b,v=low?all:one,{Z,c}=parameter(v,a,b);ok(Z===c*v.E,"balanced equality");if(low){let u=parameter(part,a,b);ok(2n*u.Z===u.c*part.E,"uniform equality")}}
  let un=metrics(det(n,ones,hot.map(x=>1-x)),1n),u=parameter(un,1n,12n*N);reject(u.Z>=u.c*un.E,"unbalanced stronger false");
 }
 let I2=[[2n,0n],[0n,2n]],hm=[[1n,-1n],[-1n,1n]],hz=[[2n,0n],[0n,0n]],hv=[1n,1n,1n,0n],hs=[hm,hz];
 let hardy=hs.map(A=>hs.map(Bm=>[tens(A,Bm,hv),tens(A,sub(I2,Bm),hv),tens(sub(I2,A),Bm,hv),tens(sub(I2,A),sub(I2,Bm),hv)]));
 let H=metrics(hardy,12n);ok(H.G===5n&&H.M===14n&&H.O===0n&&H.E===10n,"Hardy exact table");reject(H.M-H.G>=H.E,"switch n=2");
 let b=7n,a=2n;ok(2n*a*a<=(b-2n*a)**2n,"branch t=2/7");let z=b*b*H.S+2n*a*a*H.M-4n*a*b*H.G;reject(z>=2n*a*a*H.E,"Hardy sharp conjecture at rational t");
 return {checks,tables,balanced,uniform,parameter_checks:params,negative_controls:negative,hardy_table:hardy.map(r=>r.map(q=>q.map(Number))),hardy_denominator:12,seed:20261211,arithmetic:"exact BigInt; author-side only"};
})(),null,2));
