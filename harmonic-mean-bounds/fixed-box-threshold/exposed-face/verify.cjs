function verify(){
 const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
 const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("zero denominator");const g=gcd(a,b);return [a/g,b/g]};
 const plus=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const O=F(1),Z=F(0),T=F(2),sq=a=>mul(a,a),h=(x,y)=>eq(plus(x,y),Z)?Z:div(mul(T,mul(x,y)),plus(x,y));
 let stats={scalar_exact_grid:0,scalar_zero_cases:0,deterministic_count_cases:0,subcritical_count_cases:0,barycentric_context_checks:0,negative_scope_controls:0,critical_13_probability_checks:0};
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const gap=(x,y,t)=>{let u=sub(O,t),k=mul(T,mul(t,u)),l=div(sq(u),plus(sq(t),sq(u))),s=plus(x,y),H=plus(mul(l,h(x,y)),mul(sub(O,l),plus(sub(s,O),h(sub(O,x),sub(O,y)))));return sub(plus(mul(x,y),mul(sq(t),sub(O,s))),mul(k,H))};
 for(let b=3;b<=15;b++)for(let a=1;a<b;a++){if(2*a===b)continue;let t=F(a,b);for(let m of [b,12])for(let i=0;i<=m;i++)for(let j=0;j<=m;j++){
  let x=F(i,m),y=F(j,m),g=gap(x,y,t),zero=(eq(x,t)&&eq(y,t))||(i===0&&j===m)||(i===m&&j===0);
  ck(g[0]>=0n&&eq(g,Z)===zero,"scalar support");stats.scalar_exact_grid++;if(zero)stats.scalar_zero_cases++;
 }}
 for(let n=3n;n<=40n;n++)for(let c=0n;c<=n;c++)for(let e=0n;e<=n-c;e++)for(let f=0n;f<=n-c-e;f++){
  let g=n-c-e-f,A=c+e,B=c+f,w=c+g,anti=e===n||f===n,critical=anti||(c===1n&&g===n-1n);
  let v=n*A*B+w-2n*n*c;ck(v>=0n&&(v===0n)===critical,"critical deterministic classification");stats.deterministic_count_cases++;
  let u=A*B*(n+1n)**2n+n*w-2n*c*n*(n+1n);ck(u>=0n&&(u===0n)===anti,"subcritical deterministic classification");stats.subcritical_count_cases++;
 }
 for(let n=3;n<=32;n++){
  let weights=Array.from({length:n},(_,i)=>BigInt((i+1)*(i+2))),a=7n,b=11n;
  if(n===13){weights=weights.map(()=>1n);a=b=2n}
  let total=weights.reduce((s,x)=>s+x,a+b),D=weights.reduce((s,x)=>s+x,0n),R=0n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let p=[0n,a,b,0n];for(let k=0;k<n;k++)p[2*Number(i!==k)+Number(j!==k)]+=weights[k];
   let expected=[i===j?weights[i]:0n,a+(i===j?0n:weights[i]),b+(i===j?0n:weights[j]),total-a-b-weights[i]-weights[j]+(i===j?weights[i]:0n)];
   ck(p.every((x,k)=>x===expected[k]&&x>=0n)&&p.reduce((s,x)=>s+x,0n)===total,"barycentric table");R+=p[0];stats.barycentric_context_checks++;
   if(n===13){let d=BigInt(i===j);ck(total===17n&&p.every((x,k)=>x===[d,3n-d,3n-d,11n+d][k]),"Gazi threshold");stats.critical_13_probability_checks+=4}
  }
  ck(R===D&&BigInt(n)*R+D*BigInt(n)-2n*BigInt(n)*D===0n,"mixture witness");
 }
 ck(eq(gap(F(1,4),F(3,4),F(1,2)),Z),"degenerate half parameter");stats.negative_scope_controls++;
 let ns=[F(1,12),F(5,12),F(5,12),F(1,12)];ck(ns.every(x=>x[0]>0n)&&eq(ns.reduce(plus,Z),O)&&eq(plus(ns[0],ns[1]),F(1,2))&&eq(plus(ns[0],ns[2]),F(1,2)),"NS validity");
 ck(eq(sub(plus(F(2,9),F(1,9)),F(1,3)),Z),"NS W");stats.negative_scope_controls++;
 let d=F(3,8),r=F(9,64);ck(eq(sub(plus(r,sq(d)),mul(T,sq(d))),Z)&&eq(mul(F(4),d),F(3,2))&&eq(mul(F(16),r),F(9,4)),"trine equality");
 ck(eq(sub(mul(F(16),r),sq(mul(F(4),d))),Z)&&!eq(mul(F(4),d),F(1)),"noninteger scalar sum");stats.negative_scope_controls++;
 return {...stats,scope:"Exact author-side scalar grid, deterministic classifications, constructive tables and scope controls. Universal operator proof is in manuscript; no native/kernel/independent human verification."}
}
console.log(JSON.stringify(verify(),null,2));
