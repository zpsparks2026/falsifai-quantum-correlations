const result = (function verify(){
const D=4225n, D2=D*D,D4=D2*D2,D6=D4*D2,D8=D4*D4;
let checks=0, cases=0, near=0, diagcases=0, crosscases=0, neg=0, seed=20261211;
function ok(x,msg){if(!x)throw Error(msg);checks++}
function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%m}
const seq=n=>Array.from({length:n},(_,i)=>i), zero=()=>[0n,0n,0n,0n], ZM=()=>seq(4).map(zero);
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), scl=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n), norm=a=>dot(a,a);
const mv=(A,v)=>A.map(r=>dot(r,v)), mm=(A,B)=>A.map(r=>seq(4).map(j=>r.reduce((s,x,i)=>s+x*B[i][j],0n))), ma=(A,B)=>A.map((r,i)=>add(r,B[i])), ms=(A,B)=>A.map((r,i)=>sub(r,B[i])), scale=(A,s)=>A.map(r=>scl(r,s)), eq=(a,b)=>a.every((v,i)=>v===b[i]), meq=(A,B)=>A.every((r,i)=>eq(r,B[i]));
const I=seq(4).map(i=>seq(4).map(j=>i===j?D:0n)), I2=[[D,0n],[0n,D]], O2=[[0n,0n],[0n,0n]], E1=[[D,0n],[0n,0n]], E2=[[0n,0n],[0n,D]];
const proj=(a,b,c)=>[[D*a*a/(c*c),D*a*b/(c*c)],[D*a*b/(c*c),D*b*b/(c*c)]];
const pair=[[proj(3n,4n,5n),proj(-3n,4n,5n)],[proj(5n,12n,13n),proj(-5n,12n,13n)],[proj(12n,5n,13n),proj(-12n,5n,13n)],[proj(16n,63n,65n),proj(-16n,63n,65n)],[proj(63n,16n,65n),proj(63n,-16n,65n)]];
const lib=[O2,I2,E1,E2,...pair.flat()];
const kron=(A,B)=>seq(4).map(i=>seq(4).map(j=>A[i>>1][j>>1]*B[i&1][j&1]/D));
function fr(a,b=1n){if(b<0n){a=-a;b=-b}let u=a<0n?-a:a,v=b;while(v){let r=u%v;u=v;v=r}return [a/u,b/u]}
const fadd=(a,b)=>fr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), fsub=(a,b)=>fadd(a,[-b[0],b[1]]),fmul=(a,b)=>fr(a[0]*b[0],a[1]*b[1]), fdiv=(a,b)=>fr(a[0]*b[1],a[1]*b[0]), fle=(a,b)=>a[0]*b[1]<=b[0]*a[1],fmax=(a,b)=>fle(a,b)?b:a,fa=a=>[a[0]<0n?-a[0]:a[0],a[1]],fscale=(a,k)=>fr(a[0]*k,a[1]);
function constants(n){let N=BigInt(n),t=fr(1n,N),one=fr(1n),two=fr(2n),t2=fmul(t,t),z=fsub(one,fscale(t,2n)),dd=fdiv(z,two),k=fscale(fmul(t,fsub(one,t)),2n),M=fadd(t2,fmul(fsub(one,t),fsub(one,t))),c=fdiv(fmul(t2,fmul(z,z)),M),I0=fdiv(one,fmul(c,dd)),B=fadd(fdiv(fr(8n),fmul(dd,dd)),fdiv(one,c)),C0=fadd(two,I0),eta=fdiv(t,fr(4n)),Db=fmax(fdiv(C0,fmul(eta,eta)),fdiv(B,eta)),R=fscale(fadd(fadd(I0,fdiv(fr(8n),k)),fadd(fscale(B,16n),fscale(Db,8n))),N),A0=fscale(C0,N*N),C=1n+N*(1n+2n*(N-1n)+5n*N*(N-1n)),Ko=fadd(fscale(fadd(fscale(A0,2n*N*N),fscale(R,2n*N*(N-1n)**2n+4n*(N-1n))),4n*(C+1n)**2n),fscale(R,2n*(N-1n))),K=fadd(fadd(fscale(Ko,6n),fscale(R,26n)),fadd(fscale(A0,2n),fadd(fscale(B,18n*N),fscale(Db,15n))));return {B,C0,Db,R,A0,Ko,K}}
function gram(P,Q,v){
let n=P.length,N=BigInt(n),S=P.reduce(ma,ZM()),T=Q.reduce(ma,ZM()),delta=P.reduce((s,p,i)=>s+norm(mv(ms(p,Q[i]),v)),0n),sig=norm(mv(ms(S,I),v));
const bmat=seq(n).map(i=>seq(n).map(j=>i===j?ZM():mm(P[i],P[j]))),bv=bmat.map(r=>r.map(m=>mv(m,v)));
let x2=0n,y2=0n,z2=0n,eps2=0n,off=0n,pinch=0n,mirror2=0n;
let b2=seq(n).map(i=>seq(n).map(j=>seq(n).reduce((s,l)=>add(s,mv(bmat[i][l],bv[l][j])),zero())));
let h=seq(n).map(i=>seq(n).map(j=>add(b2[i][j],scl(bv[i][j],D2))));
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
let b=bv[i][j],x=b2[i][j],hh=h[i][j];x2+=norm(x);y2+=norm(hh);z2+=norm(b);
let expected=scl(mv(mm(mm(P[i],ms(S,I)),P[j]),v),D);ok(eq(expected,hh),"H polynomial identity");
let rv=i===j?zero():mv(mm(Q[j],Q[i]),v);eps2+=norm(sub(b,rv));
let rr=seq(n).filter(l=>l!==i&&l!==j).reduce((s,l)=>add(s,mv(mm(mm(Q[j],Q[l]),mm(Q[l],Q[i])),v)),zero());
if(i===j)rr=seq(n).filter(l=>l!==i).reduce((s,l)=>add(s,mv(mm(mm(Q[j],Q[l]),mm(Q[l],Q[i])),v)),zero());
mirror2+=norm(sub(rr,x));
if(i!==j)off+=norm(mv(mm(P[i],Q[j]),v));
let hii=seq(n).reduce((s,l)=>ma(s,mm(bmat[i][l],bmat[l][i])),ZM());
pinch+=N*dot(b,mv(hii,b));
}
const C=1n+N*(1n+2n*(N-1n)+5n*N*(N-1n));
ok(x2<=pinch,"pinching inequality");ok(eps2<=4n*(N-1n)*delta*D2,"mirror error");ok(mirror2<=4n*(N-1n)**2n*eps2*D4,"mirror square");
ok(y2<=(2n*N*(N-1n)**2n*delta+2n*N*N*sig)*D6,"H norm");
ok(x2<=2n*C*C*(y2+eps2*D4),"X bound");ok(z2*D4<=2n*(C+1n)**2n*(y2+eps2*D4),"Z bound");
ok(off<=2n*z2+2n*(N-1n)*delta*D2,"offdiag triangle");
let bound=4n*(C+1n)**2n*(2n*N*N*sig+(2n*N*(N-1n)**2n+4n*(N-1n))*delta)+2n*(N-1n)*delta;
ok(off<=bound*D2,"final Gram lemma");cases++;
}
function table(P,Q,v){return P.map(p=>Q.map(q=>{let a=ms(I,p),b=ms(I,q);return [dot(v,mv(mm(p,q),v)),dot(v,mv(mm(p,b),v)),dot(v,mv(mm(a,q),v)),dot(v,mv(mm(a,b),v))]}))}
function faceCheck(P,Q,v){
let n=P.length,N=BigInt(n),S=P.reduce(ma,ZM()),T=Q.reduce(ma,ZM()),cs=constants(n),mass=norm(v),tab=table(P,Q,v),sum=tab.flat().reduce((s,a)=>s+a[0],0n),dd=tab.reduce((s,r,i)=>s+r[i][0],0n),ww=tab.reduce((s,r,i)=>s+r[i][0]+r[i][3],0n),W=fr(N*sum+ww-2n*N*dd,N**3n*D2);ok(W[0]>=0n,"harmonic");
let parts=seq(4).map(zero);for(let a=0;a<4;a++){let x=S[a][a],y=T[a][a],base=N*D;let core=(4n*x>=3n*D&&4n*x<=5n*D&&4n*y>=3n*D&&4n*y<=5n*D),u=(4n*x>=4n*base-D&&4n*y<=D),vv=(4n*y>=4n*base-D&&4n*x<=D);ok(Number(core)+Number(u)+Number(vv)<=1,"disjoint rectangles");parts[core?0:u?1:vv?2:3][a]=v[a]}
let [xi,u,vv,z]=parts;gram(P,Q,xi);ok(fle(fr(norm(z)),fmul(cs.Db,W)),"bad mass");
let delta=P.reduce((s,p,i)=>s+norm(mv(ms(p,Q[i]),xi)),0n),sig=norm(mv(ms(S,I),xi))+norm(mv(ms(T,I),xi)),coretab=table(P,Q,xi),off=coretab.reduce((s,r,i)=>s+r.reduce((t,a,j)=>t+(i===j?0n:a[0]),0n),0n);
ok(fle(fr(delta,D2),fmul(cs.R,W)),"core sync");ok(fle(fr(sig,D2),fmul(cs.A0,W)),"core sum residual");ok(fle(fr(off,D2),fmul(cs.Ko,W)),"core offdiag");
let ds=coretab.map((r,i)=>r[i][0]),dsum=ds.reduce((s,x)=>s+x,0n),m0=norm(xi),weights=ds.map((d,i)=>dsum?fr(d*m0,dsum):fr(i===0?m0:0n)),au=fr(norm(u)+norm(z)),bv=fr(norm(vv));
let csum=weights.reduce(fadd,fr(0n));ok(csum[0]===m0&&csum[1]===1n,"weights sum");
let cross=false;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
let di=weights[i],dj=weights[j],c=i===j?di:fr(0n),a=fadd(au,di),b=fadd(bv,dj),target=[c,fsub(a,c),fsub(b,c),fadd(fsub(fsub(fr(mass),a),b),c)];
ok(target.every(q=>q[0]>=0n),"face table positivity");
let tv=fdiv(tab[i][j].map((p,k)=>fa(fsub(fr(p,D2),target[k]))).reduce(fadd,fr(0n)),fr(2n));
ok(fle(tv,fmul(cs.K,W)),"critical TV");
let pieces=parts.map(s=>table([P[i]],[Q[j]],s)[0][0]);if(tab[i][j].some((p,k)=>p!==pieces.reduce((s,r)=>s+r[k],0n)))cross=true;
for(let e of [P[i],ms(I,P[i])])for(let f of [Q[j],ms(I,Q[j])]){let op=mm(e,f);for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let cr=fr(dot(parts[a],mv(op,parts[b])),D2);if(b<3)ok(fle(fa(cr),fmul(fadd(fscale(cs.B,N),cs.R),W)),"good-good cross");else{let leak=a===0?fscale(fadd(fscale(cs.R,16n),cs.Ko),2n):fscale(cs.B,N);ok(fle(fmul(cr,cr),fmul(fmul(cs.Db,leak),fmul(W,W))),"good-bad cross");}}}
}
diagcases++;if(cross)crosscases++;
}
function sample(n,diagonal){let l=seq(n).map(()=>lib[rand(lib.length)]);if(diagonal){let p=pair[rand(pair.length)];l=[...p,...seq(n-2).map(()=>lib[rand(4)])];for(let i=n-1;i>0;i--){let j=rand(i+1);[l[i],l[j]]=[l[j],l[i]]}}return l}
for(let n=3;n<=8;n++)for(let k=0;k<50;k++){let a=sample(n,false),b=k%5===0?a:sample(n,false),v=k%5===0?[1n,0n,0n,1n]:seq(4).map(()=>BigInt(rand(17)-8));let P=a.map(x=>kron(x,I2)),Q=b.map(x=>kron(I2,x));gram(P,Q,v);if(k%5===0)near++}
for(let n=3;n<=8;n++)for(let k=0;k<35;k++){let a=sample(n,true),b=sample(n,true),v=seq(4).map(()=>BigInt(rand(13)-6));let P=a.map(x=>kron(x,I2)),Q=b.map(x=>kron(I2,x));gram(P,Q,v);faceCheck(P,Q,v)}
// Deliberate nonzero cross terms: core/bad and outer/outer rectangles.
for(let n=3;n<=8;n++){
let pad=seq(n-2),v=[1n,2n,3n,4n];
let a=[...pair[3],...pad.map((_,i)=>i===0?E1:O2)],b=[...a];
faceCheck(a.map(x=>kron(x,I2)),b.map(x=>kron(I2,x)),v);
a=[...pair[4],...pad.map(()=>E1)];b=[...pair[3],...pad.map(()=>E2)];
faceCheck(a.map(x=>kron(x,I2)),b.map(x=>kron(I2,x)),v);
}
ok(crosscases>=12,"must exercise actual nonzero cross terms");
// Exact family defeating a mirror-free estimate with constant 1000: a=2s/(1+s²), s=1/1000.
let a=fr(2000n,1000001n),a2=fmul(a,a),lower=fscale(a2,2n),sigma=fscale(fmul(a2,a2),4n);ok(!fle(lower,fscale(sigma,1000n)),"mirror-free bound must fail");neg++;
// Critical zero-face need not include arbitrary nonsignaling data: n=3 uniform marginals, diag 00=11=1/2, offdiag 00=11=1/12.
let r=fr(2n,9n),w=fr(1n),d=fr(1n,2n),t=fr(1n,3n);let defect=fsub(fadd(r,fmul(fmul(t,t),w)),fscale(fmul(t,d),2n));let nsdiag=[fr(1n,2n),fr(0n),fr(0n),fr(1n,2n)],nsoff=[fr(1n,12n),fr(5n,12n),fr(5n,12n),fr(1n,12n)];for(let a of [nsdiag,nsoff]){ok(a.every(x=>x[0]>=0n)&&a.reduce(fadd,fr(0n))[0]===1n,"NS normalized");ok(fadd(a[0],a[1])[0]===1n&&fadd(a[0],a[1])[1]===2n&&fadd(a[0],a[2])[1]===2n,"NS marginals");}ok(defect[0]===0n&&nsoff[0][0]>0n,"NS control");neg++;
return {checks,cases,exact_synchronous_cases:near,diagonal_mean_cases:diagcases,nonzero_cross_term_cases:crosscases,negative_controls:neg,seed:20261211,n_range:[3,8],arithmetic:"BigInt, rational constants; author-side only"};
})();
console.log(JSON.stringify(result,null,2));
