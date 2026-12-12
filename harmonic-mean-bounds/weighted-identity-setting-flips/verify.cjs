"use strict";
function verify(){
let checks=0, tables=0, coefficientChecks=0, identities=0, signedChecks=0, negatives=0;
function ok(x){checks++;if(!x)throw Error("failed check "+checks)}
let state=20261211;function rnd(m){state=(Math.imul(1664525,state)+1013904223)>>>0;return state%m}
const D=12n;
function coeff(N,C,B,U,P){let G=C-B;
let a0=3n*N*(D-C)**2n,a1=N*(D-C)*(C+3n*D);
let a2=(N-2n)*C*C+3n*N*D*D+2n*B*(C-D)+2n*C*D;
if(P)a2+=2n*N*B*(D-C)-4n*N*U*U;
let a3=3n*(D+C)*(N*(D-C)+2n*G);
if(P)a3+=6n*N*(D+C)*B-12n*N*U*U;
return [a0,a1,a2,a3]}
function lhs(N,C,B,U,A,L,P){let K=2n*A-L,G=C-B;
return 3n*(D*L+C*K)*(N*(D*L*L-C*K*L+2n*B*(P*P-(L-A)**2n))+2n*G*(A*A-N*(L-A)**2n))-12n*N*U*U*P*P*L}
function rhs(bs,A,L){let J=L-A;return bs[0]*J**3n+3n*bs[1]*A*J**2n+3n*bs[2]*A*A*J+bs[3]*A**3n}
for(const nn of [2,3,4,5,9,10,14,17,32]){
let N=BigInt(nn);
for(let m=0n;m<=D;m++)for(let d=0n;d<=m;d++)for(let e=0n;e<=d;e++){
if(D-2n*m+e<0n)continue;
let C=D-4n*m+4n*d,B=D-4n*m+4n*e,U=2n*m-D;
if(B<0n)continue;
let H=(D+C)*(N*(D-C+2n*B)+2n*(C-B))-4n*N*U*U;
if(H<0n)continue;
tables++;
for(const flag of [false,true]){
let bs=coeff(N,C,B,U,flag);
for(const v of bs){ok(v>=0n);coefficientChecks++}
for(let A=0n;A<=11n;A++){let P=flag?A:0n;ok(lhs(N,C,B,U,A,11n,P)===rhs(bs,A,11n));identities++}
}
for(let rep=0;rep<16;rep++){
let L=0n,S=0n,T=0n,K=0n,Z=0n,A=0n;
for(let i=0;i<nn;i++){
let w=BigInt(rnd(17)),s=BigInt(rnd(7)%2?1:-1),t=BigInt(rnd(11)%2?1:-1);
L+=w;S+=w*s;T+=w*t;K+=w*s*t;Z+=w*w*s*t;if(s===t)A+=w;
}
if(L===0n)continue;
ok(N*Z>=A*A-N*(L-A)**2n);signedChecks++;
let F=(D*L+C*K)*(D*L*L-C*K*L+2n*B*S*T+2n*(C-B)*Z)-U*U*(S+T)**2n*L;
ok(F>=0n);signedChecks++;
}
}}
let ns=14n,dd=17n,cc=9n,bb=5n,uu=-11n;
ok((dd+cc)*(ns*(dd-cc+2n*bb)+2n*(cc-bb))-4n*ns*uu*uu<0n);negatives++;
let bs=coeff(9n,8n,4n,0n,true);bs[2]++;
ok(lhs(9n,8n,4n,0n,3n,11n,3n)!==rhs(bs,3n,11n));negatives++;
return {checks,tables,coefficientChecks,identities,signedChecks,negatives,seed:20261211};
}
console.log(JSON.stringify(verify(),null,2));
