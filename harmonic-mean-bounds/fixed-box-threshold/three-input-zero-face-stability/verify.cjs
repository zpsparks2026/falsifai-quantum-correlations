function verify(){
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;let count=0,det=0,quantum=0,uniform=0,zero=0,weights=0,params=0,controls=0;
function check(b,msg){if(!b)throw Error(msg);count++}function rejected(b,msg){if(b)throw Error("negative control passed: "+msg);controls++}
const range=n=>Array.from({length:n},(_,i)=>i);
function tab(n,den,c,w){let D=0n,M=0n,O=0n,E=0n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let a=c[i*n+j],b=w[i*n+j];check(a>=0n&&b>=a&&b<=den,"table bounds");if(i===j){D+=a;M+=b}else O+=a;E=max(E,b)}return{n,den,c,w,D,M,O,E}}
function dt(n,a,b){return tab(n,1n,range(n*n).map(k=>BigInt(((a>>Math.floor(k/n))&1)*((b>>(k%n))&1))),range(n*n).map(k=>BigInt(((a>>Math.floor(k/n))&1)===((b>>(k%n))&1))))}
function mix(tables){let n=tables[0].n,d=tables.reduce((a,t)=>a*t.den,1n);return tab(n,d*BigInt(tables.length),range(n*n).map(i=>tables.reduce((a,t)=>a+(d/t.den)*t.c[i],0n)),range(n*n).map(i=>tables.reduce((a,t)=>a+(d/t.den)*t.w[i],0n)))}
function rotate(t,l){let {n,den,c,w}=t;let f=i=>((Math.floor(i/n)+l)%n)*n+(i%n+l)%n;return tab(n,den,range(n*n).map(i=>c[f(i)]),range(n*n).map(i=>w[f(i)]))}
function diagUniform(t){return range(t.n).every(i=>t.w[i*t.n+i]===t.w[0])}
function identities(t){let {n,D,M,O,E,c,w}=t;check(BigInt(n)*D<=M+BigInt(n)*O,"critical harmonic");check(E<=M+2n*O&&M<=BigInt(n)*E,"E range");for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)check(w[i*n+i]+w[j*n+j]-w[i*n+j]-w[j*n+i]===2n*(c[i*n+i]+c[j*n+j]-c[i*n+j]-c[j*n+i]),"context identity")}
function znum(t,a,b){let n=BigInt(t.n);return a*a*t.M+n*(b*b-2n*a*b)*t.D+n*b*b*t.O}
const pars=[[1n,100n],[1n,5n],[1n,2n],[4n,7n],[7n,12n],[3n,5n],[5n,8n],[7n,11n],[2n,3n],[3n,4n],[9n,10n],[99n,100n]];
function interval(t,u=false){for(let [a,b] of pars){let N=BigInt(t.n),z=znum(t,a,b),rhs=u?N*min(a*a,2n*(b-a)*(b-a))*t.E:min(a*a,N*(b-a)*(b-a))*t.E;check((u?2n*z:z)>=rhs,"full interval");params++}}
function n3(t){check(t.M-2n*t.D+5n*t.O>=t.E,"n3 switch");interval(t)}
function zface(t){if(t.O!==0n)return;zero++;let {n,c,w,D,M,E}=t;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){check(D-c[i*n+i]-c[j*n+j]<=w[j*n+i],"virtual packing");check(w[i*n+i]+w[j*n+j]>=2n*D,"pair packing");if(n>2){for(let q of [BigInt(n),2n*BigInt(n),9n*BigInt(n)]){let m=BigInt(n-2),Do=D-c[i*n+i]-c[j*n+j],Wo=M-w[i*n+i]-w[j*n+j];check(q*Do*Do<=Do*(Wo+(q-m)*w[j*n+i]),"weighted harmonic zero-face");weights++}}}if(n>=3){check(M-BigInt(n-1)*D>=E,"zero switch");interval(t)}}
function local(t){let {n,w,D,O}=t;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)check(D+w[i*n+j]-w[i*n+i]-w[j*n+j]<=O,"local packing");if(n===3)n3(t);zface(t)}
function uf(t){check(diagUniform(t),"uniform premise");uniform++;interval(t,true)}
for(let n=2;n<=7;n++){for(let a=0;a<(1<<n);a++)for(let b=0;b<(1<<n);b++){let t=dt(n,a,b);det++;local(t);if(diagUniform(t))uf(t)}
 for(let a=0;a<(1<<Math.min(n,5));a++)for(let b=0;b<(1<<Math.min(n,5));b++){if((a*17+b*13)%11!==0)continue;let t=dt(n,a,b),r=mix(range(n).map(i=>rotate(t,i)));uf(r);local(r)}
 let lower=dt(n,0,((1<<n)-1)^1),upper=dt(n,1,1);for(let [a,b] of pars){let N=BigInt(n),v=min(a*a,N*(b-a)*(b-a));check(min(znum(lower,a,b),znum(upper,a,b))===v,"general sharp endpoints");params++}
 let ul=mix([dt(n,0,((1<<n)-1)^1),dt(n,1,0)]),uu=mix(range(n).map(i=>dt(n,1<<i,1<<i)));check(ul.D===0n&&ul.O===0n&&2n*ul.w[0]===ul.den&&ul.E===ul.den,"uniform lower witness");check(uu.D===uu.den&&uu.E===uu.den&&uu.M===BigInt(n)*uu.den,"uniform upper witness");uf(ul);uf(uu);
 for(let [a,b] of pars){let N=BigInt(n);let l=2n*znum(ul,a,b)*uu.den,u=2n*znum(uu,a,b)*ul.den;check(min(l,u)===N*min(a*a,2n*(b-a)*(b-a))*ul.den*uu.den,"uniform sharp endpoints");params++}
}
function proj(x,y){x=BigInt(x);y=BigInt(y);return{p:[x*x,x*y,x*y,y*y],d:x*x+y*y}}
const p0={p:[0n,0n,0n,0n],d:1n},pI={p:[1n,0n,0n,1n],d:1n};
function tensor(n,P,Q,psi){psi=psi.map(BigInt);let norm=psi.reduce((a,v)=>a+v*v,0n),den=norm*[...P,...Q].reduce((a,p)=>a*p.d,1n);function ex(a,b){let sum=0n;for(let i=0;i<4;i++)for(let j=0;j<4;j++)sum+=psi[i]*psi[j]*a.p[2*Math.floor(i/2)+Math.floor(j/2)]*b.p[2*(i%2)+j%2];return sum*(den/(norm*a.d*b.d))}let c=[],w=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let x=ex(P[i],pI),y=ex(pI,Q[j]),z=ex(P[i],Q[j]);check(z>=0n&&x-z>=0n&&y-z>=0n&&den-x-y+z>=0n,"physical tensor cells");c.push(z);w.push(den-x-y+2n*z)}quantum++;return tab(n,den,c,w)}
let seed=99173;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
function rp(){let x=rand(17)-8,y=rand(17)-8;if(!x&&!y)x=1;let u=rand(11);return u===0?p0:u===1?pI:proj(x,y)}
for(let n of [2,3,4,5,9])for(let z=0;z<240;z++){let P=range(n).map(rp),Q=range(n).map(rp),v=range(4).map(()=>rand(19)-9);if(v.every(x=>!x))v[0]=1;let t=tensor(n,P,Q,v);identities(t);if(n===3){n3(t);for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){let k=3-i-j;check(t.c[k*3+k]<=t.w[j*3+i]+3n*(t.c[k*3+i]+t.c[j*3+k]+t.c[j*3+i]),"auxiliary embedded")}}
 if(n===2){let o=t.c[1]+t.c[2]+t.c[3];check(t.c[0]<=t.w[3]+3n*o,"four-context lemma");uf(mix([t,rotate(t,1)]))}
 zface(t)
}
for(let n=2;n<=12;n++){let P=[proj(1,-1),proj(1,0),...range(n-2).map(()=>p0)],t=tensor(n,P,P,[1,1,1,0]);check(t.O===0n,"padded Hardy O");zface(t);if(n>=3){let u=mix(range(n).map(i=>rotate(t,i)));uf(u);zface(u)}}
let neg=tensor(2,[proj(1,2),proj(0,1)],[proj(1,2),proj(0,1)],[3,23,23,-4]);let o=neg.c[1]+neg.c[2]+neg.c[3],gap=neg.w[3]+2n*o-neg.c[0];check(27075n*gap===-316n*neg.den,"exact coefficient control");rejected(gap>=0n,"C=2");
let hardy=tensor(2,[proj(1,-1),proj(1,0)],[proj(1,-1),proj(1,0)],[1,1,1,0]);rejected(hardy.M-hardy.D>=hardy.E,"n2 zero-face general switch");rejected(diagUniform(hardy),"Hardy nonuniform");
return {checks:count,deterministic_tables:det,quantum_tensor_tables:quantum,uniform_tables:uniform,zero_face_tables:zero,weighted_checks:weights,parameter_checks:params,rejected_controls:controls,coefficient_two_gap:"-316/27075"}
}
console.log(JSON.stringify(verify(),null,2));
