function verifyRowSOS() {
  class Q {
    constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}this.n=n/a;this.d=d/a}
    static of(x){return x instanceof Q?x:new Q(x)}
    add(y){y=Q.of(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)}
    sub(y){y=Q.of(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)}
    mul(y){y=Q.of(y);return new Q(this.n*y.n,this.d*y.d)}
    div(y){y=Q.of(y);return new Q(this.n*y.d,this.d*y.n)}
    pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))}
    abs(){return new Q(this.n<0n?-this.n:this.n,this.d)}
    lt(y){y=Q.of(y);return this.n*y.d<y.n*this.d}
    eq(y){y=Q.of(y);return this.n===y.n&&this.d===y.d}
    toString(){return `${this.n}/${this.d}`}
  }
  const q=(n,d=1)=>new Q(n,d), one=q(1), zero=q(0), min=(a,b)=>a.lt(b)?a:b;
  function check(x,msg){if(!x)throw Error(msg)}
  const specs=[[14,"white",1505,1506,57],[14,"TV",350,351,57],[9,"white",3646,3647,33],[9,"TV",828,829,33],[10,"TV",1415,1416,51]];
  const rows=[];
  for(const [n,kind,vl,vh,oldE] of specs){
    const N=q(n), qm=n===14?q(1,17):q(n*n,17*n*n-80*n+64), m=n===14?q(3,17):q(3*n*n-18*n+16,17*n*n-80*n+64);
    const w=one.sub(m.mul(2)).add(qm.mul(2)),r=qm.div(n);
    const dv=kind==="white"?q(1,4).sub(qm):zero,wv=kind==="white"?q(1,2).sub(w):q(-1),rv=kind==="white"?q(1,4).sub(r):one.sub(q(1,n));
    const A=rv.mul(wv).sub(dv.pow(2)),B=r.mul(wv).add(rv.mul(w)).sub(qm.mul(dv).mul(2)),C=r.mul(w).sub(qm.pow(2));
    const f=v=>A.mul(v.pow(2)).add(B.mul(v)).add(C),t=v=>qm.add(dv.mul(v)).div(w.add(wv.mul(v)));
    let lo=q(vl,1000000),hi=q(vh,1000000);
    check(A.lt(0)&&C.lt(0)&&zero.lt(B.add(A.mul(hi).mul(2)))&&f(lo).lt(0)&&zero.lt(f(hi)),"smaller root bracket");
    check(zero.lt(w.add(wv.mul(hi)))&&zero.lt(dv.mul(w).sub(qm.mul(wv))),"t strictly increasing");
    for(let k=0;k<40;k++){const mid=lo.add(hi).div(2);if(f(mid).lt(0))lo=mid;else hi=mid}
    const scale=10n**12n, tl=t(lo),th=t(hi),l=q(tl.n*scale/tl.d,scale),h=q((th.n*scale+th.d-1n)/th.d,scale);
    check(l.lt(tl)||l.eq(tl),"lower directed");check(th.lt(h)||th.eq(h),"upper directed");
    const gap=n===9?[q(1,9),q(1,8)]:n===10?[q(1,9),q(9,80)]:[q(1,13),q(13,168)];
    check(gap[0].lt(l)&&l.lt(h)&&h.lt(gap[1]),"gap containment");
    const al=N.mul(l),ah=N.mul(h),bl=one.sub(one.div(al)),bh=one.sub(one.div(ah)),gl=N.sub(one.div(bl)),gh=N.sub(one.div(bh));
    const c=n===9?bl.mul(one.sub(N.mul(bh))):gl.mul(one.sub(gh));check(zero.lt(c),"positive gap c");
    let D=1;while(D*D<13*n)D++;
    const H=one.div(al.sub(1)),M1=one.add(H),M2=M1.pow(2),T1=q(1+D),T2=q(1+2*D),T3=q(1+3*D);
    const B0=q(n*n).mul(T1).div(al.pow(2));
    const B1=q(n*(n-1)).mul(M1).mul(T1.add(H.mul(T2))).div(al.pow(2));
    const b2a=q(n-2).mul(M2).mul(T1.add(H.mul(2).mul(T2)).add(H.pow(2).mul(T3)));
    const b2b=H.add(H.pow(2)).mul(H.mul(T2).add(H.pow(2).mul(T3)));
    const B2=N.mul(b2a.add(b2b)).div(al.pow(2));
    const R=n===9?bh.mul(B0).add(bh.pow(2).mul(n).mul(B1)):one.sub(gl).div(bl).mul(B0).add(N.div(bl).mul(B1)).add(q(n*(n-1)).mul(B2));
    const K=c.mul(bl).mul(n).div(40),z=min(q(1,160),K.div(R.mul(2))),W=l.pow(2).mul(one.sub(h.mul(2)).pow(2)).mul(z.pow(2));
    const L=kind==="white"?rv.abs().add(h.pow(2).mul(wv.abs())).add(h.mul(2).mul(dv.abs())):one.sub(q(1,n));
    let E=1;while(!L.mul(q(1,10n**BigInt(E))).lt(W))E++;
    const delta=q(1,10n**BigInt(E));
    check(E<oldE&&zero.lt(W)&&L.mul(delta).lt(W),"strict improvement");
    check(q(1,20).lt(qm.sub(hi).sub(delta)),"d floor");
    check(!L.mul(q(1,10n**BigInt(E-1))).lt(W),"larger decimal not certified by this estimate");
    rows.push({n,kind,oldE,newE:E,orders:oldE-E,D,l:l.toString(),h:h.toString(),R:R.toString(),K:K.toString(),z:z.toString(),W:W.toString(),L:L.toString(),delta:delta.toString()});
  }
  const empty=()=>new Map(), term=(word,coef=one)=>new Map([[word.join(","),coef]]);
  function add(a,b,scale=one){const c=new Map(a);for(const [k,v] of b){const x=(c.get(k)||zero).add(v.mul(scale));if(x.eq(0))c.delete(k);else c.set(k,x)}return c}
  function mul(a,b){let c=empty();for(const [ka,va] of a)for(const [kb,vb] of b){const s=(ka?ka.split(","):[]).concat(kb?kb.split(","):[]),w=s.filter((x,i)=>!i||x!==s[i-1]);c=add(c,term(w,va.mul(vb)))}return c}
  const eq=(a,b)=>add(a,b,q(-1)).size===0;
  let rowChecks=0,mutations=0,coeffChecks=0;
  for(const n of [9,10,14]){
    const alpha=n===9?q(17,16):n===10?q(67,60):q(109,100),beta=one.sub(one.div(alpha)),H=one.div(alpha.sub(1));
    const V=Array.from({length:n},(_,p)=>term([p+1]));
    const F=(p,i)=>p===i?term([p+1],beta):term([p+1,i+1],q(-1).div(alpha));
    const apply=(i,col)=>col.map((v,p)=>add(v,mul(F(p,i),col[i]),q(-1).div(beta)));
    const coeff=(v)=>[...v.values()].reduce((a,b)=>a.add(b.abs()),zero);
    const expected1=(i,p)=>p===i?empty():add(V[p],term([p+1,i+1],H));
    for(let i=0;i<n;i++){
      const col=apply(i,V);
      for(let p=0;p<n;p++){check(eq(col[p],expected1(i,p)),"first row identity");rowChecks++;check(coeff(col[p]).eq(p===i?zero:one.add(H)),"first coefficient sum");coeffChecks++}
      for(let j=0;j<n;j++)if(i!==j){
        const col2=apply(j,col);
        for(let p=0;p<n;p++){
          let ex=p===j?empty():add(expected1(i,p),add(term([p+1,j+1],H),term([p+1,j+1,i+1],H.pow(2))));
          check(eq(col2[p],ex),"second row identity");rowChecks++;
          const bound=p===j?zero:p===i?H.add(H.pow(2)):one.add(H).pow(2);
          check(!bound.lt(coeff(col2[p])),"second coefficient sum");coeffChecks++;
          if(p!==j){const wrong=add(ex,term([p+1,j+1,i+1],H.pow(2)),q(-1));check(!eq(col2[p],wrong),"omitted cubic term detected");mutations++}
        }
      }
    }
  }
  return {rows,rowChecks,coeffChecks,mutations,scope:"exact root and coefficient replay; universal proof separate; author-side only, no native execution"};
}
console.log(JSON.stringify(verifyRowSOS(),null,2));
