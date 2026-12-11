function verify(){
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=a=>a<0n?-a:a;let count=0,scalar=0,bernstein=0,packingPSD=0,switchPSD=0,models=0,uniform=0,params=0,combinatorial=0,controls=0,context=0;
function check(b,msg){if(!b)throw Error(msg);count++}function reject(b,msg){if(b)throw Error("negative control passed: "+msg);controls++}
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
const range=n=>Array.from({length:n},(_,i)=>i),sq=a=>a*a;
for(let q of [1n,4n,8n,13n,32n,64n,127n])for(let a=1n;a<4n*q;a++)for(let b=1n;a+b<4n*q;b++){let s=a+b,br=8n*a*b+b*max(0n,2n*q-3n*a)+a*max(0n,2n*q-3n*b);check((4n*q-s)*br<=8n*q*q*s,"scalar multiplier");scalar++}
for(let q=1n;q<=128n;q++)for(let a=0n;a<=q;a++){let u=q-a;let p=8n*q*q*q-22n*a*q*q+20n*a*a*q-5n*a*a*a;check(3n*p===24n*u*u*u+6n*a*u*u+3n*a*a*a&&p>=0n,"Bernstein identity");check(8n*q*q*q*q-(5n*a*a+2n*q*q)*(2n*q-a)*(2n*q-a)===a*p,"one-small polynomial");bernstein+=2}
for(let n=3;n<=32;n++)for(let r of [n-1,...(n>=4?[n-2]:[])])for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){let total=0;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let k=Number(a===i||a===j)+Number(b===i||b===j);total+=[2,4,6][k]}let k=Number(a<r)+Number(b<r);check(total===(r-1)*(r+2*k),"pair averaging");combinatorial++}
function zero(d){return Array(d*d).fill(0n)}
function eye(d,k=1n){return range(d*d).map(i=>i%(d+1)===0?k:0n)}
function add(a,b,k=1n){return a.map((x,i)=>x+k*b[i])}
function mul(a,k){return a.map(x=>x*k)}
function sum(xs,d){return xs.reduce((a,b)=>add(a,b),zero(d))}
function kron(a,b,d){let D=d*d;return range(D*D).map(i=>{let r=Math.floor(i/D),c=i%D;return a[Math.floor(r/d)*d+Math.floor(c/d)]*b[(r%d)*d+c%d]})}
function psd(M,d){let A=M.slice();for(let n=d;n>0;n--){let p=A[0];if(p<0n)return false;if(p===0n){if(range(n).some(i=>A[i]!==0n))return false;A=range((n-1)*(n-1)).map(k=>A[(Math.floor(k/(n-1))+1)*n+k%(n-1)+1]);continue}let B=range((n-1)*(n-1)).map(k=>{let i=Math.floor(k/(n-1))+1,j=k%(n-1)+1;return p*A[i*n+j]-A[i*n]*A[j]});let g=B.reduce((a,b)=>gcd(a,b),0n);A=g>1n?B.map(x=>x/g):B}return true}
let seed=61923;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
function projection(d){let v=range(d).map(()=>BigInt(rand(17)-8));if(v.every(x=>x===0n))v[0]=1n;let den=v.reduce((a,b)=>a+b*b,0n),p=range(d*d).map(i=>v[Math.floor(i/d)]*v[i%d]),mode=rand(11);if(mode===0)return{p:zero(d),den:1n};if(mode===1)return{p:eye(d),den:1n};if(mode<5)p=add(eye(d,den),p,-1n);return{p,den}}
function scale(P,d){let l=P.reduce((a,p)=>a/gcd(a,p.den)*p.den,1n);return{L:l,I:eye(d,l),p:P.map(p=>mul(p.p,l/p.den))}}
function dotM(M,v){let d=v.length,z=0n;for(let i=0;i<d;i++)for(let j=0;j<d;j++)z+=v[i]*M[i*d+j]*v[j];return z}
function table(n,d,P0,Q0,v){let P=scale(P0,d),Q=scale(Q0,d),K=(a,b)=>kron(a,b,d),Ddim=d*d,II=K(P.I,Q.I);let cc=range(n*n).map(i=>K(P.p[Math.floor(i/n)],Q.p[i%n])),ww=range(n*n).map(i=>add(add(add(II,K(P.p[Math.floor(i/n)],Q.I),-1n),K(P.I,Q.p[i%n]),-1n),cc[i],2n));let DD=sum(range(n).map(i=>cc[i*n+i]),Ddim),MM=sum(range(n).map(i=>ww[i*n+i]),Ddim),OO=add(sum(cc,Ddim),DD,-1n);let den=P.L*Q.L*v.reduce((a,b)=>a+b*b,0n),c=cc.map(a=>dotM(a,v)),w=ww.map(a=>dotM(a,v));for(let i=0;i<n*n;i++){check(c[i]>=0n&&c[i]<=w[i]&&w[i]<=den,"table bounds");context++}
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let k=range(n).filter(k=>k!==i&&k!==j),X=sum(k.map(k=>P.p[k]),d),Y=sum(k.map(k=>Q.p[k]),d),R=sum(k.map(k=>cc[k*n+k]),Ddim);let H=add(add(add(K(add(P.I,P.p[j],-1n),add(Q.I,Q.p[i],-1n)),K(X,Q.p[i]),4n),K(P.p[j],Y),4n),cc[j*n+i],4n),G=add(add(H,K(X,Y)),R,-2n);check(psd(G,Ddim),"packing operator PSD");packingPSD++}
if(n>=3){let H=add(add(MM,DD,-BigInt(n-1)),OO,BigInt(n+4));for(let k=0;k<n*n;k++){check(psd(add(H,ww[k],-1n),Ddim),"switch operator PSD");switchPSD++}}
models++;return{n,den,c,w}}
function stats(t){let n=t.n,D=0n,M=0n,O=0n,E=0n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let k=i*n+j;E=max(E,t.w[k]);if(i===j){D+=t.c[k];M+=t.w[k]}else O+=t.c[k]}return{...t,D,M,O,E}}
const pars=[[1n,100n],[1n,5n],[1n,2n],[4n,7n],[7n,12n],[3n,5n],[5n,8n],[7n,11n],[2n,3n],[3n,4n],[9n,10n],[99n,100n]];
function interval(t,u=false){t=stats(t);let N=BigInt(t.n);check(N*t.D<=t.M+N*t.O,"critical");if(u){check(range(t.n).every(i=>t.w[i*t.n+i]===t.w[0]),"uniform premise");uniform++}else check(t.M-(N-1n)*t.D+(N+4n)*t.O>=t.E,"switch");
for(let [a,b] of pars){let z=a*a*t.M+N*(b*b-2n*a*b)*t.D+N*b*b*t.O;let rhs=u?N*min(a*a,2n*(b-a)*(b-a))*t.E:min(a*a,N*(b-a)*(b-a))*t.E;check((u?2n*z:z)>=rhs,"full interval");params++}}
function twirl(t){let n=t.n,f=(k,l)=>((Math.floor(k/n)+l)%n)*n+(k%n+l)%n;return{n,den:t.den*BigInt(n),c:range(n*n).map(k=>range(n).reduce((s,l)=>s+t.c[f(k,l)],0n)),w:range(n*n).map(k=>range(n).reduce((s,l)=>s+t.w[f(k,l)],0n))}}
for(let [d,n,reps] of [[2,2,30],[2,3,50],[2,4,50],[2,5,40],[2,9,35],[2,14,20],[3,3,16],[3,4,16],[3,5,12],[3,9,8],[4,4,4]])for(let z=0;z<reps;z++){let P=range(n).map(()=>projection(d)),Q=range(n).map(()=>projection(d)),v=range(d*d).map(()=>BigInt(rand(19)-9));if(v.every(x=>!x))v[0]=1n;let t=table(n,d,P,Q,v);if(n>=3)interval(t);interval(twirl(t),true)}
// Exact scalar-certificate negative for lowering AB coefficient from 3 to 2:
// at x=y=1/10, f=19/100, bracket=16/3, product=304/300>1.
reject(19n*16n<=100n*3n,"AB coefficient 2 scalar certificate");
// False capped-product shortcut on zero internal O: p±=q±=(4/5,±3/5), psi=(9,0,0,16).
let p={p:[16n,12n,12n,9n],den:25n},q={p:[16n,-12n,-12n,9n],den:25n},v=[9n,0n,0n,16n];
let R=add(kron(p.p,p.p,2),kron(q.p,q.p,2)),O=add(kron(p.p,q.p,2),kron(q.p,p.p,2)),cap=kron([25n,0n,0n,18n],[25n,0n,0n,18n],2);
check(dotM(O,v)===0n&&dotM(add(cap,R,-1n),v)===-32319n,"exact cap counter");reject(dotM(add(cap,R,-1n),v)>=0n,"invalid operator meet");
// n=2 unrestricted Hardy counter is not erased.
let hardy={n:2,den:12n,c:[1n,0n,0n,4n],w:[10n,2n,2n,4n]};let hs=stats(hardy);reject(hs.M-hs.D>=hs.E,"n2 general switch");
return{checks:count,scalar_checks:scalar,bernstein_checks:bernstein,combinatorial_checks:combinatorial,physical_models:models,packing_psd_matrices:packingPSD,switch_psd_matrices:switchPSD,context_checks:context,uniform_tables:uniform,parameter_checks:params,rejected_controls:controls,cap_counter_gap:"-32319/210625"}
}
console.log(JSON.stringify(verify(),null,2));
