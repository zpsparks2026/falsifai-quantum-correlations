const result=(function verifyNear(){
let checks=0,vertices=0,params=0,negative=0;
function ok(c,s){if(!c)throw Error(s);checks++}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return[a/d,b/d]}
const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sc=(a,b)=>mul(a,f(b)),sq=a=>mul(a,a),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],eq=(a,b)=>le(a,b)&&le(b,a),min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
function K(n){let t=f(1n,n),one=f(1n),z=sub(one,sc(t,2n)),del=div(z,f(2n)),k=sc(mul(t,sub(one,t)),2n),M=add(sq(t),sq(sub(one,t))),c=div(mul(sq(t),sq(z)),M),I0=div(one,mul(c,del)),B=add(div(f(8n),sq(del)),div(one,c)),C0=add(f(2n),I0),eta=div(t,f(4n)),Db=max(div(C0,sq(eta)),div(B,eta)),R=sc(add(add(I0,div(f(8n),k)),add(sc(B,16n),sc(Db,8n))),n),A0=sc(C0,n*n),Cg=1n+n*(1n+2n*(n-1n)+5n*n*(n-1n)),Ko=add(sc(add(sc(A0,2n*n*n),sc(R,2n*n*(n-1n)**2n+4n*(n-1n))),4n*(Cg+1n)**2n),sc(R,2n*(n-1n)));return add(add(sc(Ko,6n),sc(R,26n)),add(sc(A0,2n),add(sc(B,18n*n),sc(Db,15n))))}
function W(r,d,w,t){return sub(add(r,mul(sq(t),w)),sc(mul(t,d),2n))}
for(let ni=3;ni<=30;ni++){let n=BigInt(ni),t0=f(1n,n),k=K(n),h0=min(div(t0,f(2n)),div(f(1n),sc(k,3n)));
for(let s of [1n,2n,7n]){let h=div(h0,f(s)),t=sub(t0,h),hh=sq(h),a=add(sc(mul(h,sub(f(1n),t0)),2n),hh),b=sub(hh,sc(mul(h,t0),2n));ok(h[0]>0n&&le(h,div(t0,f(2n))),"upper half");ok(le(mul(k,add(sc(h,2n),hh)),f(1n)),"positive interval");ok(b[0]<0n&&a[0]>0n&&eq(sub(a,b),sc(h,2n)),"coefficient range");ok(eq(sub(sq(t),sq(t0)),sub(hh,sc(mul(h,t0),2n))),"w coefficient");ok(eq(sc(sub(t0,t),2n),sc(h,2n)),"d coefficient");params++;
for(let j=0;j<ni+2;j++){let hot=j<ni,r=hot?sq(t0):f(0n),d=hot?t0:f(0n),w=hot?f(1n):f(0n);ok(eq(W(r,d,w,t0),f(0n)),"face witness");for(let a=0;a<ni;a++)for(let b=0;b<ni;b++){let e=hot&&((a===j)===(b===j))?f(1n):f(0n),ff=add(sc(mul(h,sub(d,mul(t0,w))),2n),mul(hh,sub(w,e)));ok(ff[0]>=0n,"face f");ok(eq(sub(W(r,d,w,t),mul(hh,e)),add(W(r,d,w,t0),ff)),"identity");if(hot&&a===b)ok(eq(W(r,d,w,t),hh),"sharp vertex");vertices++}}
}}
let n=3n,t0=f(1n,n),t=f(1n,100n),h=sub(t0,t),r=f(0n),d=f(0n),w=f(1n,n);ok(!le(sq(h),W(r,d,w,t)),"near-critical conclusion false outside interval");negative++;
return{checks,parameters:params,face_contexts:vertices,negative_controls:negative,n_range:[3,30],arithmetic:"BigInt rational; author-side only"};
})();
console.log(JSON.stringify(result,null,2));
