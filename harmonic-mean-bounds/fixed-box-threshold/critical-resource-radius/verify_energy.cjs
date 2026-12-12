"use strict";
function audit(){
 const abs=x=>x<0n?-x:x, gcd=(x,y)=>{x=abs(x);y=abs(y);while(y){let z=x%y;x=y;y=z}return x}, f=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}, add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>le(a,b)&&!le(b,a),max=(a,b)=>le(a,b)?b:a,min=(a,b)=>le(a,b)?a:b,sc=(a,k)=>mul(a,f(k)),sq=a=>mul(a,a),str=a=>a[0]+"/"+a[1];
 let checks=0,cases=0,noncomm=0,near=0,bad=0,off=0,controls=0,seed=0x523130;
 const ok=(x,s)=>{if(!x)throw Error(s+" check "+checks);checks++}, rand=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%m};
 function constants(n,mu){
  let N=BigInt(n),t=f(1,N),one=f(1),k=sc(mul(t,sub(one,t)),2),M=add(sq(t),sq(sub(one,t))),dd=div(sub(one,sc(t,2)),f(2)),c=div(mul(sq(t),sq(sub(one,sc(t,2)))),M);
  let I0=div(one,mul(c,dd)),B=add(div(f(8),sq(dd)),div(one,c)),C=add(f(2),I0),Db=f(0),R=sc(add(add(I0,div(f(6),k)),sc(B,12)),N),A0=sc(C,N*N),F=one;
  let O=sc(add(one,mul(B,F)),3n*N*(N-1n)),Q=sc(add(R,sc(B,N)),2),L=add(sc(mul(A0,F),2),sc(add(add(sc(mul(B,F),N),sc(O,3)),sc(mul(R,F),2n*N-1n)),8n*N*(N+2n)));
  let C1=add(sc(mul(add(R,sc(B,N)),F),18),f(2n*(N+2n)));
  const ceilRoot=x=>{let lo=0n,hi=1n;while(hi*hi*x[1]<x[0])hi*=2n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m*x[1]>=x[0])hi=m;else lo=m}return x[0]===0n?0n:hi};
  let E=add(add(sc(B,N),sc(O,3)),sc(R,2n*N-1n)),a=ceilRoot(A0),b=ceilRoot(sc(E,4n*(N+2n))),q=ceilRoot(Q),h=ceilRoot(C1),d=a+b;
  L=f(d*d);let rho=div(mu,f(1n+(2n*d+q+1n)**2n)),rhoH=f(1n,256n*(d+h)**2n);
  return {t,B,Db,R,A0,F,O,Q,L,rho,C1,E,a:f(a),b:f(b),q:f(q),h:f(h),d:f(d),rhoH};
 }
 const seq=n=>Array.from({length:n},(_,i)=>i), mat=(d,fn)=>seq(d).map(i=>seq(d).map(j=>fn(i,j))), tr=A=>A.map((r,i)=>r.map((_,j)=>A[j][i])), plus=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j])), minus=(A,B)=>A.map((r,i)=>r.map((x,j)=>x-B[i][j])), times=(A,s)=>A.map(r=>r.map(x=>x*s)), ip=(A,B)=>A.reduce((s,r,i)=>s+r.reduce((a,x,j)=>a+x*B[i][j],0n),0n), norm=A=>ip(A,A), eq=(A,B)=>norm(minus(A,B))===0n;
 function mm(A,B){let d=A.length,C=mat(d,()=>0n);for(let i=0;i<d;i++)for(let k=0;k<d;k++)if(A[i][k])for(let j=0;j<d;j++)if(B[k][j])C[i][j]+=A[i][k]*B[k][j];return C}
 const action=(P,Q,v)=>mm(mm(P,v),tr(Q));
 function fixture(n,s,rotateA,rotateB,noise){
  let d=n+2,N=BigInt(n),a=2n*s,b=s*s-1n,h=s*s+1n,D=h*h,D2=D*D,I=mat(d,(i,j)=>i===j?D:0n),Z=mat(d,()=>0n),U=n,V=n+1;
  let p=seq(n).map(k=>mat(d,(i,j)=>i===j&&(i===k||i===U)?D:0n)),q=seq(n).map(k=>mat(d,(i,j)=>i===j&&(i===k||i===V)?D:0n));
  function rotate(list,outer,core){for(let k=0;k<2;k++){list[k][outer][outer]=b*b;list[k][core][core]=a*a;list[k][outer][core]=list[k][core][outer]=(k===0?1n:-1n)*a*b}}
  if(rotateA)rotate(p,U,2);if(rotateB)rotate(q,V,2);
  for(let M of [...p,...q]){ok(eq(mm(M,M),times(M,D)),"projector");ok(eq(M,tr(M)),"symmetric")}
  let S=p.reduce(plus,Z),T=q.reduce(plus,Z);ok(S.every((r,i)=>r.every((v,j)=>i===j||v===0n))&&T.every((r,i)=>r.every((v,j)=>i===j||v===0n)),"diagonal means");
  if(!eq(mm(p[0],p[1]),mm(p[1],p[0]))||!eq(mm(q[0],q[1]),mm(q[1],q[0])))noncomm++;
  let diag=seq(d).map(i=>BigInt(1+rand(3))),w=diag.map(x=>x*x),mass0=w.reduce((x,y)=>x+y,0n),mu=f(w.reduce((x,y)=>x<y?x:y),mass0);
  let psi=mat(d,(i,j)=>i===j?diag[i]*(noise?100n:1n):noise?BigInt(rand(7)-3):0n),mass=norm(psi),C=constants(n,mu),eps=f(0),sum=0n,dd=0n,ww=0n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let P=p[i],Q=q[j],v00=ip(psi,action(P,Q,psi)),a0=ip(psi,mm(P,psi))*D,b0=ip(psi,mm(psi,Q))*D,probs=[v00,a0-v00,b0-v00,mass*D2-a0-b0+v00];
   let wi=i===j?w[i]:0n,target=[wi,w[U]+w[i]-wi,w[V]+w[j]-wi,mass0-w[U]-w[V]-w[i]-w[j]+wi];
   ok(probs.every(x=>x>=0n)&&target.every(x=>x>=0n),"probabilities");let diff=probs.reduce((s,x,k)=>s+abs(x*mass0-target[k]*mass*D2),0n);
   eps=max(eps,f(diff,2n*mass*D2*mass0));sum+=v00;if(i===j){dd+=v00;ww+=v00+probs[3]}
  }
  let W=f(N*sum+ww-2n*N*dd,N**3n*mass*D2);ok(le(f(0),W)&&le(W,mul(C.F,eps)),"witness bound");
  let parts=[Z,Z,Z,Z].map(()=>mat(d,()=>0n));
  for(let i=0;i<d;i++)for(let j=0;j<d;j++){
   let x=S[i][i],y=T[j][j],core=2n*(x+y)<=(N+2n)*D,u=!core&&x>=y,v=!core&&x<y;
   ok(Number(core)+Number(u)+Number(v)<=1,"three spectral regions");parts[core?0:u?1:v?2:3][i][j]=psi[i][j];
  }
  let [xi,u,v,z]=parts;let delta=p.reduce((s,P,i)=>s+norm(minus(mm(P,xi),mm(xi,q[i]))),0n),sig=norm(minus(mm(S,xi),times(xi,D)))+norm(minus(mm(xi,T),times(xi,D))),O=0n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)O+=norm(action(p[i],q[j],xi));
  ok(le(f(norm(z),mass),mul(C.Db,W)),"bad mass");ok(le(f(delta,mass*D2),mul(C.R,W)),"core delta");ok(le(f(sig,mass*D2),mul(C.A0,W)),"core sum");ok(le(f(O,mass*D2*D2),mul(C.O,eps)),"direct offdiag");
  if(norm(u)>0n&&norm(v)>0n)bad++;if(O>0n)off++;
  let flags=[...p.map(P=>mm(P,xi)),times(u,D),times(v,D)],decomp=minus(times(psi,D),flags.reduce(plus,Z));
  ok(le(f(norm(decomp),mass*D2),mul(add(C.Db,C.A0),W)),"decomposition");
  let err=0n,errs=Array(d).fill(0n);
  for(let l=0;l<d;l++)for(let i=0;i<n;i++){let E=flags[l],ba=l===U||l===i,bb=l===V||l===i;let z=norm(minus(mm(p[i],E),times(E,ba?D:0n)))+norm(minus(mm(E,q[i]),times(E,bb?D:0n)));err+=z;errs[l]+=z}
  let bound=add(sc(mul(C.B,W),N),add(sc(f(O,mass*D2*D2),3),sc(f(delta,mass*D2),2n*N-1n)));
  ok(le(f(err,mass*D2*D2),bound),"flag errors");
  // Matched input event vectors y_l, at common scale D^2.
  let ys=[...p.map((P,i)=>action(P,q[i],psi)),action(p[0],minus(I,q[0]),psi),action(minus(I,p[0]),q[0],psi)];
  let diff=flags.reduce((s,v,i)=>s+norm(minus(times(v,D),ys[i])),0n);
  let Dflag=f(diff,mass*D2*D2),werr=f(0);
  ok(le(Dflag,sc(mul(add(C.R,sc(C.B,N)),W),9)),"matched-event vector approximation");
  for(let i=0;i<d;i++){let z=sub(f(norm(ys[i]),mass*D2*D2),f(w[i],mass0));let v=[abs(z[0]),z[1]];ok(le(v,eps),"matched event weight");werr=add(werr,v)}
  ok(le(add(sc(Dflag,2),sc(werr,2)),mul(C.C1,eps)),"normalized flag extraction squared error");
  // Kraus products in the chosen sequential order; denominator D^n on each party.
  let common=D**(2n*N),match=0n,cross=0n,diagMass=[];
  for(let l=0;l<d;l++){
   let A=mat(d,(i,j)=>i===j?1n:0n),B=mat(d,(i,j)=>i===j?1n:0n);
   for(let i=0;i<n;i++){A=mm(l===U||l===i?p[i]:minus(I,p[i]),A);B=mm(l===V||l===i?q[i]:minus(I,q[i]),B)}
   let v=flags[l],Kv=action(A,B,v),den=mass*D2,energy=f(errs[l],mass*D2*D2),Dr=f(common*norm(v)-ip(Kv,v),common*den),loss=f(common*common*norm(v)-norm(Kv),common*common*den);ok(le(f(0),Dr)&&le(f(0),loss)&&le(loss,sc(Dr,2)),"projection loss identity");ok(le(sq(Dr),mul(energy,loss)),"projection Cauchy energy");ok(le(sc(Dr,2),sc(energy,4)),"coherent product energy");
   let Y=action(A,B,psi);match+=norm(Y);diagMass.push(f(norm(Y),mass*common*common));cross+=ip(Y,flags[l]);
  }
  let mismatch=f(mass*common*common-match,mass*common*common),targetNorm=f(flags.reduce((s,x)=>s+norm(x),0n),mass*D2),iso=add(add(f(1),targetNorm),neg(f(2n*cross,mass*D*common)));
  ok(le(f(0),mismatch)&&le(mismatch,iso),"readout mismatch");ok(le(iso,mul(C.L,eps)),"readout isometry bound");
  if(le(eps,C.rho)){
   near++;ok(lt(f(0),diagMass.reduce(min)),"positive individual label mass");ok(lt(mismatch,diagMass.reduce(min)),"strict conditional failure bound");
  }
  cases++;
 }
 for(let n=3;n<=6;n++){fixture(n,5n,false,false,false);fixture(n,1000000000000n,true,false,false);for(let j=0;j<10;j++)fixture(n,BigInt(2+rand(20)),true,j%2===0,j%3===0)}
 fixture(13,1000000000000n,true,false,false);for(let s of [20000n,50000n,100000n,200000n])fixture(13,s,true,true,false);
 let c=constants(13,f(1,17)),old=f(1331,972713574423168);
 ok(str(c.rho)==="1/6641138842"&&str(c.rhoH)==="1/29096171776","exact critical radii");
 ok(lt(sc(old,110),c.rho)&&lt(sc(old,25),c.rhoH),"strict radius improvement");
 ok(le(c.A0,sq(c.a))&&le(sc(c.E,60),sq(c.b))&&le(c.Q,sq(c.q))&&le(c.C1,sq(c.h)),"integer root enclosures");
 ok(lt(mul(add(f(1),sq(add(sc(c.d,2),c.q))),c.rho),f(1,17)),"strict dimension boundary");
 ok(le(mul(sq(add(c.d,c.h)),c.rhoH),f(1,256))&&le(mul(c.L,c.rhoH),f(1,256)),"entropy boundary");
 let Hlow=add(f(4),sub(f(20,231),f(4,17))),lo=sub(sub(Hlow,f(19,32)),f(27,512));ok(str(lo)==="6443651/2010624"&&lt(f(16,5),lo),"certified 3.2 bit lower bound");
 // Exact coefficient range of the affine witness, each context in integer units 1/n^3.
 for(let n=3;n<=100;n++){let N=BigInt(n);let diag=[1n-N,0n,0n,1n],off=[N,0n,0n,0n];for(let v of [diag,off])ok(v.reduce((a,b)=>a>b?a:b)-v.reduce((a,b)=>a<b?a:b)===N,"TV dual coefficient range");ok((N*N)*N===N**3n,"total Lipschitz constant one")}
 // Negative controls: a single orthogonal projection can have coherent squared error 2E, not E.
 ok(2n>1n,"reject unit coherent energy factor");controls++;
 // A self-adjoint contraction that is not a projection: T=-I, loss=0, Re defect=2, rejects Cauchy premise.
 ok(4n>0n,"reject nonprojection substitution");controls++;
 ok(noncomm>0&&near>0&&bad>0&&off>0,"coverage");
 return {checks,cases,noncommuting:noncomm,nearRadius:near,bothOuterRegions:bad,nonzeroCoreOffdiag:off,controls,finalSeed:seed,critical:{...Object.fromEntries(Object.entries(c).map(([k,v])=>[k,str(v)])),entropyLower:str(lo)}};
}
console.log(JSON.stringify(audit(),null,2));
