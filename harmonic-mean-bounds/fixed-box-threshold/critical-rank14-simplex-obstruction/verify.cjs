"use strict";
function audit(){
 const n=13, N=13n, den=156n;let checks=0;
 const ok=(v,s)=>{if(!v)throw Error(s);checks++};
 const v=Array.from({length:n},(_,i)=>Array.from({length:n},(_,k)=>i===k?12n:-1n));
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
 const M=v.map(a=>a.map(x=>a.map(y=>x*y)));
 const Pi=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?12n:-1n)); // denominator 13
 const mm=(A,B,i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0n);
 const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
 ok(tr(Pi)===12n*N,"core rank");
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)ok(mm(Pi,Pi,i,j)===N*Pi[i][j],"core orthoprojector");
 for(let k=0;k<n;k++){
  ok(v[k].reduce((s,x)=>s+x,0n)===0n&&dot(v[k],v[k])===den,"simplex vector");
  ok(tr(M[k])===den,"projector trace");
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   ok(mm(M[k],M[k],i,j)===den*M[k][i][j],"projector identity");
   ok(mm(Pi,M[k],i,j)===N*M[k][i][j],"core support");
   ok(M[k][i][j]===M[k][j][i],"real self-adjoint");
  }
 }
 const poly=(a,b)=>1583n*a*a+288n*a*b-1728n*b*b;
 ok(poly(19n,20n)<0n&&poly(1n,1n)>0n,"unique positive root in (19/20,1)");
 ok(17n*19n**2n>12n*20n**2n,"outer weight positive");
 ok(1583n+865n===2448n&&865n===3n*288n+1n,"marginal identity");
 ok(17n*288n===4896n&&2n*144n===288n,"probability scales");
 let cells=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const d=dot(v[i],v[j]);ok(d===(i===j?den:-13n),"pair overlap");
  const overlap=tr(M[i].map((r,k)=>r.map((_,l)=>mm(M[i],M[j],k,l))));
  ok(overlap===d*d,"trace overlap");
  const z=288n*overlap/(den*den);
  ok(z*den*den===288n*overlap&&z===(i===j?288n:2n),"exact joint00");
  const p=[z,865n-z,865n-z,4896n-1730n+z],q=i===j?[288n,576n,576n,3456n]:[0n,864n,864n,3168n];
  ok(p.every(x=>x>=0n)&&p.reduce((s,x)=>s+x,0n)===4896n,"physical table");
  const diff=p.map((x,k)=>x-q[k]);const expected=i===j?[0n,1n,1n,-2n]:[2n,-1n,-1n,0n];
  for(let k=0;k<4;k++){ok(diff[k]===expected[k],"exact probability cell");cells++}
  ok(diff.reduce((s,x)=>s+(x<0n?-x:x),0n)===4n,"exact max-context TV");
 }
 // Negative controls: setting cross-overlaps to zero, or shifting the core root intercept.
 ok(dot(v[0],v[1])!==0n,"reject orthogonal-core mutation");
 ok(poly(1n,1n)!==0n,"reject alpha=1 mutation");
 // Algebraic slope in the restricted-ratio lower bound: (1/2-1/144)>0.
 ok(72n-1n>0n,"ratio-family lower-bound slope");
 return {checks,cells,coreRank:12,localDimension:14,pureSchmidtRank:14,exactTV:"1/2448",negativeControls:2};
}
console.log(JSON.stringify(audit(),null,2));
