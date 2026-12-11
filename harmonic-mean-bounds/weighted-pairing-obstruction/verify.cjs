function verify(){
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n};
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>f(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),ge=(a,b)=>a[0]*b[1]>=b[0]*a[1],eq=(a,b)=>ge(a,b)&&ge(b,a),zero=f(0),one=f(1),two=f(2);
let count=0,enumCount=0,constructCount=0,polyCount=0,flipCount=0,controls=0;
function ck(v,m){if(!v)throw Error(m);count++}function reject(v,m){if(v)throw Error("bad control "+m);controls++}
function env(n,k){let N=f(n),del=sub(one,k);return [n>=3&&ge(f(n-2,n),k)?div(sq(k),f(n-2)):sub(div(one,N),div(sq(del),two)),div(add(one,sq(k)),two)]}
function evalMat(A,n){let a=Array(n).fill(0n),b=Array(n).fill(0n),D=0n,Q=0n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=A[i*n+j];a[i]+=v;b[j]+=v;Q+=v;if(i===j)D+=v}return [f(D,Q),f(a.reduce((s,x,i)=>s+x*b[i],0n),Q*Q)]}
for(let [n,Q] of [[2,10],[3,5],[4,4]]){let A=Array(n*n).fill(0n);function go(i,left){if(i===A.length-1){A[i]=left;let[k,z]=evalMat(A,n),[L,U]=env(n,k);ck(ge(z,L)&&ge(U,z),"coupling extrema");enumCount++;return}for(let j=0n;j<=left;j++){A[i]=j;go(i+1,left-j)}}go(0,BigInt(Q))}
for(let n=2;n<=24;n++)for(let Q=1;Q<=32;Q++)for(let K=0;K<=Q;K++){
 let N=BigInt(n),q=BigInt(Q),k0=BigInt(K),delta=q-k0,k=f(k0,q),[L,U]=env(n,k),A=Array(n*n).fill(0n);
 if(n>=3&&N*k0<=BigInt(n-2)*q){for(let i=2;i<n;i++)A[i*n+i]=k0;A[1]=BigInt(n-2)*delta}
 else{let h=2n*q-N*delta;A[0]=A[n+1]=h;for(let i=2;i<n;i++)A[i*n+i]=2n*q;A[1]=2n*N*delta}
 let [kL,zL]=evalMat(A,n);ck(eq(k,kL)&&eq(L,zL),"minimum attainment");
 A.fill(0n);A[0]=2n*k0;A[1]=A[n]=delta;let [kU,zU]=evalMat(A,n);ck(eq(k,kU)&&eq(U,zU),"maximum attainment");constructCount+=2;
}
for(let n=2;n<=24;n++)for(let X=0;X<=32;X++)for(let K=0;K<=32;K++){
 let x=f(X,4),k=f(K,32),delta=sub(one,k),[L,U]=env(n,k),N=f(n),root=div(sq(add(x,one)),add(x,f(1,n))),floor=add(x,two),W=ge(root,floor)?root:floor;
 let F=sub(mul(add(x,L),add(sub(W,two),mul(two,k))),sq(add(x,k)));ck(ge(F,zero),"weighted 00 theorem");
 if(ge(f(n-2),x)){
  ck(ge(N,root),"root ceiling");
  if(n>=3&&ge(f(n-2,n),k)){
   let a=sub(mul(N,sq(k)),f(n-2)),b=add(sub(mul(f(2*n),mul(sq(k),k)),mul(f(n*(n-2)),sq(k))),f((n-2)*(n-2))),c=mul(two,mul(sq(k),k)),P=add(add(mul(a,sq(x)),mul(b,x)),c);
   ck(eq(P,mul(F,mul(f(n-2),add(mul(N,x),one)))),"low polynomial identity");ck(ge(zero,a)&&ge(P,zero),"low concavity");
  }else{
   let P=mul(delta,add(sub(mul(two,sub(one,f(1,n))),mul(delta,add(one,div(root,two)))),sq(delta)));ck(eq(P,F),"upper polynomial identity");ck(ge(F,zero),"upper nonnegative");
  }
 }else{ck(eq(F,sub(mul(L,add(x,mul(two,k))),sq(k))),"physical floor identity")}
 let A=add(delta,f(X,13)),B=add(delta,f((X+K)%19,17)),loss=sub(U,k),opp=sub(mul(sub(A,loss),add(A,B)),sq(A));
 ck(eq(loss,div(sq(delta),two))&&ge(opp,zero),"opposite flips");flipCount++;
 let d=add(x,k),w=add(sub(W,two),mul(two,k)),rr=add(x,L),u=sub(w,mul(two,d));
 ck(eq(sub(mul(add(u,rr),w),sq(sub(w,d))),sub(mul(rr,w),sq(d))),"both flip identity");polyCount++;
}
reject(ge(f(0),f(1,4)),"false uniform lower envelope at k=0");
reject(ge(f(0),f(1,2)),"false zero upper envelope at k=0");
let x=f(4),n=4,root=div(sq(add(x,one)),add(x,f(1,n)));
reject(ge(sub(mul(x,sub(root,two)),sq(x)),zero),"omit physical offdiag 11 positivity");
return {checks:count,enumerated_couplings:enumCount,extremal_attainment_checks:constructCount,polynomial_and_flip_cases:polyCount,opposite_flip_cases:flipCount,rejected_controls:controls}
}
console.log(JSON.stringify(verify(),null,2));
