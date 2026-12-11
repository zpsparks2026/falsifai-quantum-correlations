// Exact integer witness checks for scalar-sum endpoint classification.
const assert = require('node:assert/strict');
function main(){
let checks=0, pairs=0, rejected=0;
function ck(b){checks++;assert(b)}
function mat(n,f){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(f(i,j))))}
function eq(a,b){return a.every((row,i)=>row.every((x,j)=>x===b[i][j]))}
function mul(a,b){return a.map(row=>b[0].map((_,j)=>row.reduce((t,x,k)=>t+x*b[k][j],0n)))}
function scale(a,c){return a.map(row=>row.map(x=>c*x))}
function sum(as){return mat(as[0].length,(i,j)=>as.reduce((t,a)=>t+a[i][j],0n))}
function tr(a){return a.reduce((t,row,i)=>t+row[i],0n)}
for(let n=3;n<=24;n++){
  for(let m of [n,n-1]){
    let M=BigInt(m),d=M*(M-1n),N=BigInt(n);
    let J=mat(m,(i,j)=>BigInt(i===j)*M-1n);
    let X=Array.from({length:m},(_,k)=>mat(m,(i,j)=>(BigInt(i===k)*M-1n)*(BigInt(j===k)*M-1n)));
    ck(eq(mul(J,J),scale(J,M)));
    ck(eq(sum(X),scale(J,M)));
    for(let i=0;i<m;i++){
      ck(eq(mul(X[i],X[i]),scale(X[i],d)));
      ck(eq(mul(J,X[i]),scale(X[i],M)));
      ck(tr(X[i])===d);
      for(let j=0;j<m;j++){
        pairs++;
        ck(tr(mul(X[i],X[j]))===(i===j?d*d:M*M));
      }
    }
    let tn=tr(sum(X)), sn=tr(mul(sum(X),sum(X)));
    ck(sn*(M-1n)===tn*tn);
    ck(tn===M*d);
    ck(sn===M**4n*(M-1n));
    let corrupt=sum(X.slice(1));
    ck(!eq(corrupt,scale(J,M)));rejected++;
    let aa=M,ad=M-1n;
    let a1=1n,b1=1n,a2=N,b2=N-1n,a3=N-1n,b3=N-2n;
    if(m===n){ck(aa*b2===a2*ad)}else{ck(aa*b3===a3*ad)}
    ck(a2*b1>a1*b2 && a3*b2>a2*b3);
    if(m===n)ck((aa*b1-a1*ad)*(aa*b2-a2*ad)===0n);
    ck((aa*b2-a2*ad)*(aa*b3-a3*ad)===0n);
  }
  const N=BigInt(n);
  for(const [an,ad,bn,bd,first] of [[1n,1n,N,N-1n,true],[N,N-1n,N-1n,N-2n,false]]){
    const A=an*bd+bn*ad,B=2n*ad*bd;
    const gN=N*(A-B)-A,gD=A-B;
    ck(gD>0n);ck(first?gN<0n:gN>0n&&gN<gD);
  }
}
return {n_range:[3,24],simplex_models:44,checks,pairs,rejected_corrupted_witnesses:rejected,arithmetic:"exact JS BigInt"};
}
if(require.main===module) console.log(JSON.stringify(main(),null,2));
module.exports=main;
