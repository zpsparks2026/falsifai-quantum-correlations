"use strict";
// Exact author-side integer checks; universal proof in README.
const verify = function verify(){
 let assertions=0,supports=0,coordinates=0,productTables=0,zeroProducts=0,negativeControls=0;
 function ok(x){if(!x)throw Error("assertion "+assertions);assertions++}
 const zeros=(n,l,i,party)=>l===n?party===0:l===n+1?party===1:l===i;
 function table(n,weights){
  let T=weights.reduce((a,b)=>a+b,0),S=0,D=0,W=0,rows=[];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let p=[0,0,0,0];for(let l=0;l<n+2;l++){let a=+!zeros(n,l,i,0),b=+!zeros(n,l,j,1);p[2*a+b]+=weights[l]}
   let ci=weights[i],cj=weights[j],a=weights[n],b=weights[n+1],d=i===j?ci:0;
   let expected=[d,a+ci-d,b+cj-d,T-a-b-ci-cj+d];
   for(let k=0;k<4;k++){ok(p[k]===expected[k]);coordinates++}
   ok(p.every(x=>x>=0));ok(p.reduce((x,y)=>x+y,0)===T);
   S+=p[0];if(i===j){D+=p[0];W+=p[3]}rows.push(p)
  }
  ok(n*S+W-(2*n-1)*D===0);
  let active=weights.map((w,l)=>w>0?l:-1).filter(l=>l>=0);
  for(let x=0;x<active.length;x++)for(let y=x+1;y<active.length;y++)for(let party=0;party<2;party++)
   ok(Array.from({length:n},(_,i)=>zeros(n,active[x],i,party)!==zeros(n,active[y],i,party)).some(Boolean));
  return {rows,rank:active.length,T}
 }
 for(let n=3;n<=9;n++)for(let mask=1;mask<(1<<(n+2));mask++){
  let weights=Array.from({length:n+2},(_,i)=>mask&(1<<i)?i+1:0);let r=table(n,weights);ok(r.rank===weights.filter(x=>x>0).length);supports++
 }
 let n=13,r=table(n,[...Array(n).fill(1),2,2]);ok(r.rank===15);ok(r.T===17);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let d=+(i===j),p=r.rows[i*n+j],target=[d,3-d,3-d,11+d];ok(p.every((x,k)=>x===target[k]))}
 for(let n of [3,4]){
  let m=3,count=4**(2*n),z=0;
  for(let word=0;word<count;word++){
   let a=[],b=[],q=word;for(let j=0;j<2*n;j++){(j<n?a:b).push(q%4);q=Math.floor(q/4)}
   let S=a.reduce((x,y)=>x+y,0)*b.reduce((x,y)=>x+y,0),D=a.reduce((x,y,i)=>x+y*b[i],0),W=a.reduce((x,y,i)=>x+(m-y)*(m-b[i]),0),G=n*S+W-(2*n-1)*D;
   ok(G>=0);productTables++;let vertex=Array.from({length:n+2},(_,l)=>l).some(l=>a.every((x,i)=>x===m*+zeros(n,l,i,0))&&b.every((x,i)=>x===m*+zeros(n,l,i,1)));ok((G===0)===vertex);if(G===0){z++;zeroProducts++}
  }ok(z===n+2)
 }
 const mat=Array.from({length:26},(_,i)=>Array.from({length:26},(_,j)=>BigInt(r.rows[Math.floor(i/2)*13+Math.floor(j/2)][2*(i%2)+j%2])));
 let rank=0;const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
 for(let c=0;c<26;c++){
  let k=mat.findIndex((row,i)=>i>=rank&&row[c]!==0n);if(k<0)continue;[mat[rank],mat[k]]=[mat[k],mat[rank]];
  for(let i=rank+1;i<26;i++)if(mat[i][c]!==0n){let a=mat[rank][c],b=mat[i][c];for(let j=c;j<26;j++)mat[i][j]=a*mat[i][j]-b*mat[rank][j];let g=mat[i].reduce(gcd,0n);if(g>1n)mat[i]=mat[i].map(x=>x/g)}rank++
 }
 ok(rank===14);negativeControls++;let core=table(13,[...Array(13).fill(1),0,0]);ok(core.rows[0][1]===0&&r.rows[0][1]===2);negativeControls++;let one=table(13,[1,...Array(14).fill(0)]);ok(one.rank===1&&r.rank===15);negativeControls++;
 return {assertions,supports,coordinates,productTables,zeroProducts,negativeControls,critical:{n:13,localDimension:15,commutingDimension:15,ordinaryProbabilityMatrixRank:rank,weightsNumerators:[...Array(13).fill(1),2,2],denominator:17,entropy:"log2(17)-4/17"}}
};
console.log(JSON.stringify(verify(),null,2));
