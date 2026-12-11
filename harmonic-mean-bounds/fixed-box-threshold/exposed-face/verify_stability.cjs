function verifyStability(){
 const gcd=(a,b)=>{a=a<0n?-a:a;while(b)[a,b]=[b,a%b];return a};
 const F=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
 const Z=F(0),O=F(1),T=F(2),add=(...xs)=>xs.reduce((a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),Z),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(...xs)=>xs.reduce((a,b)=>F(a[0]*b[0],a[1]*b[1]),O),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),abs=a=>F(a[0]<0n?-a[0]:a[0],a[1]),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],eq=(a,b)=>le(a,b)&&le(b,a),max=(a,b)=>le(a,b)?b:a;
 const ck=(b,m)=>{if(!b)throw Error(m)};
 const h=(x,y)=>eq(add(x,y),Z)?Z:div(mul(T,x,y),add(x,y));
 const isqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}};
 const root=x=>{ck(le(Z,x),"sqrt nonnegative");let s=10n**9n,k=isqrt(x[0]*s*s/x[1]);if(k*k*x[1]<x[0]*s*s)k++;return F(k,s)};
 function pars(t){let k=mul(T,t,sub(O,t)),M=add(sq(t),sq(sub(O,t))),l=div(sq(sub(O,t)),M),delta=div(sub(O,mul(T,t)),T),cut=sub(O,delta),c=div(mul(sq(t),sq(sub(O,mul(T,t)))),M),I=div(O,mul(c,delta)),B=add(div(F(8),sq(delta)),div(O,c)),C=add(T,I),D=add(div(F(6),k),mul(F(12),B),I);return{t,k,l,delta,cut,c,I,B,C,D}}
 function scalar(x,y,p){let s=add(x,y),H=add(mul(p.l,h(x,y)),mul(sub(O,p.l),add(sub(s,O),h(sub(O,x),sub(O,y))))),g=sub(add(mul(x,y),mul(sq(p.t),sub(O,s))),mul(p.k,H));return{s,H,g,core:le(s,p.cut),U:le(y,x)}}
 let stats={scalar_points:0,scalar_inequalities:0,commuting_tensor_models:0,noncommuting_same_party_models:0,core_operator_checks:0,context_tv_checks:0,negative_controls:0};
 for(let n=3;n<=16;n++)for(let q of [n,n+1]){let p=pars(F(1,q));for(let m of [n,12])for(let i=0;i<=m;i++)for(let j=0;j<=m;j++){
  let x=F(i,m),y=F(j,m),a=scalar(x,y,p);
  ck(le(Z,a.g)&&le(Z,a.H),"scalar positivity");stats.scalar_inequalities+=2;
  if(a.core){ck(le(add(sq(sub(x,p.t)),sq(sub(y,p.t))),mul(p.C,a.g)),"core distance");ck(le(sub(a.s,mul(T,a.H)),mul(p.I,a.g)),"core disagreement");}
  else{ck(le(sub(O,abs(sub(x,y))),mul(p.B,a.g)),"outer distance");ck(le(a.H,mul(T,p.B,a.g)),"outer H");}
  stats.scalar_inequalities+=2;stats.scalar_points++;
 }}
 const id=[[O,Z],[Z,O]],diag=(x,y)=>[[x,Z],[Z,y]],pr=(x,y,a,sgn)=>[[mul(a,sq(x)),mul(F(sgn),a,x,y)],[mul(F(sgn),a,x,y),mul(a,sq(y))]];
 const norm=v=>add(...v.map(sq));
 const avg=(P,j)=>div(add(...P.map(x=>x[j][j])),F(P.length));
 function exp(P,Q,v,den){let out=Z;for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)for(let l=0;l<2;l++)out=add(out,mul(v[2*i+j],P[i][k],Q[j][l],v[2*k+l]));return div(out,den)}
 function table(P,Q,v,den){let a=P.map(x=>exp(x,id,v,den)),b=Q.map(y=>exp(id,y,v,den)),m=div(norm(v),den),z=P.map(x=>Q.map(y=>exp(x,y,v,den)));return {a,b,m,z,p:z.map((row,i)=>row.map((c,j)=>[c,sub(a[i],c),sub(b[j],c),add(m,neg(a[i]),neg(b[j]),c)]))}}
 const tv=(a,b)=>div(add(...a.map((x,k)=>abs(sub(x,b[k])))),T);
 for(let n=3;n<=8;n++)for(let trial=0;trial<4;trial++){
  let P=[pr(F(3,5),F(4,5),F(trial+1,4),1),pr(F(3,5),F(4,5),F(trial+1,4),-1)],Q=[pr(F(5,13),F(12,13),F(4-trial,4),1),pr(F(5,13),F(12,13),F(4-trial,4),-1)];
  for(let i=2;i<n;i++){P.push(diag(F((i+trial)%4,3),F((2*i+trial+1)%4,3)));Q.push(diag(F((i+2*trial+1)%4,3),F((3*i+trial)%4,3)))}
  let v=[F(1),F(trial-2,3),F(2-trial,5),F(trial+1,4)],den=norm(v),all=table(P,Q,v,den);
  for(let q of [n,n+1]){
   let p=pars(F(1,q)),r=div(add(...all.z.flat()),F(n*n)),d=div(add(...all.z.map((row,i)=>row[i])),F(n)),w=div(add(...all.p.map((row,i)=>add(row[i][0],row[i][3]))),F(n)),W=add(r,mul(sq(p.t),w),neg(mul(T,p.t,d)));ck(le(Z,W),"tensor witness");
   let vv=[[],[],[]],dev=Z;
   for(let i=0;i<2;i++)for(let j=0;j<2;j++){let x=avg(P,i),y=avg(Q,j),a=scalar(x,y,p),idx=2*i+j,tag=a.core?0:a.U?1:2;for(let z=0;z<3;z++)vv[z].push(z===tag?v[idx]:Z);if(tag===0)dev=add(dev,mul(div(sq(v[idx]),den),add(sq(sub(x,p.t)),sq(sub(y,p.t)))))}
   let core=table(P,Q,vv[0],den),u=div(norm(vv[1]),den),b=div(norm(vv[2]),den),rho=mul(F(n),p.D,W),eta=mul(F(n),root(mul(p.C,W))),E=add(eta,rho),outer=add(mul(F(2*n),p.B,W),mul(F(12),root(mul(F(n),p.B,W))));
   let disc=add(...core.a.map((x,i)=>add(x,core.b[i],neg(mul(T,core.z[i][i])))));ck(le(dev,mul(p.C,W))&&le(disc,rho),"core transfer");stats.core_operator_checks+=2;
   let c=core.z.map((row,i)=>row[i]),sum=add(...c),weights=c.map(x=>eq(sum,Z)?Z:mul(x,div(core.m,sum)));if(eq(sum,Z))weights[0]=core.m;
   let subbound=Z;
   if(q===n){ck(le(abs(sub(sum,core.m)),E),"core mass");stats.core_operator_checks++;}
   else{let alpha=mul(F(n),p.t),A=mul(alpha,sub(O,alpha)),L=add(div(mul(sq(sub(F(n+1),alpha)),F(n*n),p.C),sq(A)),div(mul(F(2*n),p.D),A));subbound=mul(L,W);ck(le(core.m,subbound),"subcritical mass");stats.core_operator_checks++;}
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    let mid=core.p[i][j].slice();mid[1]=add(mid[1],u);mid[2]=add(mid[2],b);ck(le(tv(all.p[i][j],mid),outer),"outer TV");
    let face;if(q===n){let z=i===j?weights[i]:Z;face=[z,add(u,i===j?Z:weights[i]),add(b,i===j?Z:weights[j]),add(core.m,neg(weights[i]),neg(weights[j]),z)];ck(le(tv(mid,face),add(mul(F(4),E),mul(T,rho))),"core TV");ck(le(tv(all.p[i][j],face),add(outer,mul(F(4),E),mul(T,rho))),"critical TV");}
    else{face=[Z,add(u,core.m),b,Z];ck(le(tv(mid,face),subbound),"subcritical core TV");ck(le(tv(all.p[i][j],face),add(outer,subbound)),"subcritical TV");}
    stats.context_tv_checks+=3;
   }
   stats.commuting_tensor_models++;stats.noncommuting_same_party_models++;
  }
 }
 let p=pars(F(1,13)),x=scalar(Z,Z,p),y=scalar(O,O,p);ck(!le(mul(T,sq(p.t)),x.g),"mutant C=1");ck(!le(O,y.g),"mutant B=1");ck(!le(y.H,y.g),"mutant H<=g");stats.negative_controls=3;
 let K1=add(mul(F(12),root(mul(F(13),p.B))),mul(F(52),root(p.C))),K2=add(mul(F(26),p.B),mul(F(78),p.D));const fmt=x=>x[0].toString()+"/"+x[1].toString();
 return {...stats,n13_K1_outward:fmt(K1),n13_K2_exact:fmt(K2),scope:"Author-side exact rational tests. Tensor cases include genuine noncommuting effects within parties; universal proof is analytical, not certified by tests."}
}
console.log(JSON.stringify(verifyStability(),null,2));
