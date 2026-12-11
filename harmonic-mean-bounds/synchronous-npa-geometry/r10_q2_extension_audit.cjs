function runAudit() {
  const abs=x=>x<0n?-x:x;
  function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
  function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
  const add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1], show=x=>x.join("/");
  const z=f(0),one=f(1),two=f(2),half=f(1,2),assert=(v,m)=>{if(!v)throw Error(m)};
  let checks=0,divisions=0,bipartite=0,negatives=0,rows=[];
  function params(n,a,sOverride){
    const N=f(n),p=div(a,N),q=div(mul(sub(a,one),p),f(n-1)),r=div(mul(sub(a,two),q),f(n-2));
    let s,u,v=z,L=z;
    if(n===3){u=mul(sub(a,two),r);s=sub(mul(sub(a,one),q),u);if(sOverride!==undefined)s=sOverride}
    else{
      const D=add(add(mul(two,mul(a,a)),mul(f(2-4*n),a)),f(n*n+n-2));
      L=neg(div(mul(q,D),f((n-1)*(n-2))));
      s=sOverride===undefined?div(add(L,q),two):sOverride;
      u=div(sub(mul(sub(a,one),q),s),f(n-2));
      v=div(sub(mul(sub(a,two),r),u),f(n-3));
    }
    return {p,q,r,s,u,v,L};
  }
  function reduce(w,cyclic=false){w=w.filter((x,i)=>i===0||w[i-1]!==x);while(cyclic&&w.length>1&&w[0]===w[w.length-1]){w=w.slice(0,-1)}return w}
  const rev=w=>w.slice().reverse();
  function tau(w,t){w=reduce(w,true);const l=w.length;if(l===0)return one;if(l===1)return t.p;if(l===2)return t.q;if(l===3)return t.r;if(l===4){let k=new Set(w).size;return k===2?t.s:k===3?t.u:t.v}throw Error("degree");}
  function words(n){let W=[[]];for(let i=0;i<n;i++)W.push([i]);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)W.push([i,j]);return W}
  function psd(M){let den=1n;for(let row of M)for(let x of row)den=den/gcd(den,x[1])*x[1];let A=M.map(row=>row.map(x=>x[0]*(den/x[1]))),last=1n,rank=0;
    for(let i=0;i<A.length;i++){const p=A[i][i];if(p<0n)return {ok:false,rank};if(p===0n){for(let j=i+1;j<A.length;j++)if(A[i][j]!==0n)return {ok:false,rank};continue}
      rank++;
      for(let j=i+1;j<A.length;j++)for(let k=j;k<A.length;k++){let num=A[j][k]*p-A[j][i]*A[i][k];assert(num%last===0n,"Bareiss remainder");divisions++;A[j][k]=num/last;A[k][j]=A[j][k]}last=p;
    }return {ok:true,rank};
  }
  function matrix(n,t){const W=words(n);return W.map(x=>W.map(y=>tau(rev(x).concat(y),t)))}
  function verify(n,a,t,rankExpected){
    const W=words(n), M=matrix(n,t),r=psd(M);assert(r.ok&&r.rank===rankExpected,`rank ${n} ${show(a)} ${JSON.stringify(r)} wanted ${rankExpected}`);checks++;
    const seq=[...W];for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)if(i!==j&&j!==k)seq.push([i,j,k]);
    for(let w of seq){let sum=z;for(let i=0;i<n;i++)sum=add(sum,tau(w.concat([i]),t));assert(eq(sum,mul(a,tau(w,t))),"scalar relation");checks++}
    const lA=add(sub(t.q,t.s),mul(two,sub(t.u,t.r)));
    assert(eq(lA,mul(f(n,n-2),sub(t.q,t.s))),"lambda A");checks++;
    if(n>=4){const lS=add(add(t.q,t.s),mul(two,sub(sub(t.v,t.r),t.u)));assert(eq(lS,mul(f(n-1,n-3),sub(t.s,t.L))),"lambda S");checks++}
    if(n===3||n===4){
      const B=[];for(const x of W)for(const y of W)if(x.length+y.length<=2)B.push([x,y]);
      for(const [x,y] of B)for(const [u,v] of B){
        const lhs=tau(rev(x.concat(rev(y))).concat(u,rev(v)),t);
        const rhs=tau(rev(x).concat(u,rev(v),y),t);
        assert(eq(lhs,rhs),"bipartite transfer");bipartite++;
      }
    }
    rows.push({n,alpha:show(a),s:show(t.s),rank:r.rank});
  }
  for(let n of [3,4,5,9,10]){
    const A=[one,f(101,100),f(5,4),f(n,2)];
    if(n>=5)A.push(f(9,4));
    for(let a of A){
      let t=params(n,a);
      if(n===3){verify(n,a,t,eq(a,one)?3:4);assert(eq(sub(t.q,t.s),mul(t.q,mul(sub(two,a),sub(f(3),a)))),"n3 antisymmetric");checks++;
        if(!eq(a,one)&&!eq(a,f(3,2))){assert(sub(t.q,t.s)[0]>0n,"n3 degree3 obstruction");checks++}continue;}
      let L=t.L,q=t.q;assert(sub(q,L)[0]>=0n,"interval nonempty");checks++;
      if(eq(a,one)){verify(n,a,t,n);continue}
      verify(n,a,params(n,a,L),n+(n-1)*(n-2)/2);
      verify(n,a,t,(n-1)*(n-1));
      verify(n,a,params(n,a,q),n+n*(n-3)/2);
      for(let s of [sub(L,f(1,100000)),add(q,f(1,100000))]){assert(!psd(matrix(n,params(n,a,s))).ok,"negative endpoint control");negatives++}
      if(sub(a,two)[0]<0n){const upper=sub(q,div(mul(t.r,t.r),t.p));assert(sub(q,upper)[0]>0n,"strict Q3 upper cut");checks++}
    }
  }
  return {checks,exactBareissDivisions:divisions,bipartiteChecks:bipartite,negativeControls:negatives,matrices:rows.length,rows};
}
console.log(JSON.stringify(runAudit(),null,2));
