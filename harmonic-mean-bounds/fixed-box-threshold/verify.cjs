// Exact reproducibility checks; no kernel or native certification.
function verify(){
 const P=(c,t=0,s=0)=>new Map(c===0n?[]:[[`${t},${s}`,c]]);
 const add=(...ps)=>{let a=new Map;for(const p of ps)for(const [m,c] of p){let v=(a.get(m)||0n)+c;v?a.set(m,v):a.delete(m)}return a};
 const mul=(...ps)=>ps.reduce((a,b)=>{let out=new Map;for(const [i,c] of a)for(const [j,d] of b){let [t,s]=i.split(",").map(Number),[u,v]=j.split(",").map(Number),m=`${t+u},${s+v}`,w=(out.get(m)||0n)+c*d;w?out.set(m,w):out.delete(m)}return out},P(1n));
 const sc=(n,p)=>mul(P(n),p),neg=p=>sc(-1n,p),sub=(a,b)=>add(a,neg(b)),sq=a=>mul(a,a),eq=(a,b)=>sub(a,b).size===0;
 const one=P(1n),two=P(2n),t=P(1n,1,0),s=P(1n,0,1),T=sq(t),U=sq(sub(one,t)),M=add(T,U),k=sc(2n,mul(t,sub(one,t))),J=sub(two,s),Q=sq(sub(one,sc(2n,t)));
 const g4=(p4)=>sub(mul(M,s,J,add(p4,sc(4n,mul(T,sub(one,s))))),mul(k,add(sc(2n,mul(U,p4,J)),mul(T,s,add(sc(4n,mul(sub(s,one),J)),sc(8n,sub(one,s)),sc(2n,p4))))));
 const pairs=[
  [sub(mul(M,T),mul(k,T)),mul(T,Q)],
  [sub(mul(M,sub(one,T)),mul(k,add(M,U))),mul(U,Q)],
  [g4(sq(s)),mul(M,s,J,sq(sub(s,sc(2n,t))))],
  [g4(P(0n)),sc(4n,mul(sub(one,s),s,sub(mul(M,T,J),mul(k,T,s))))],
  [g4(sc(4n,sub(s,one))),sc(4n,mul(sub(s,one),J,sub(mul(M,s,sub(one,T)),mul(k,add(sc(2n,U),mul(T,s))))))]
 ];
 for(const [a,b] of pairs)if(!eq(a,b))throw Error("symbolic identity");
 let controls=0;
 for(const [a,b] of pairs){if(eq(a,add(b,one)))throw Error("mutant accepted");controls++}
 let settings=0,entries=0,states=0;
 for(let n=1;n<=13;n++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const a=[0,0,0,0]; for(let K=0;K<17;K++){let x=[i,13,14].includes(K)?0:1,y=[j,15,16].includes(K)?0:1;a[2*x+y]++;states++}
  const d=+(i===j),expected=[d,3-d,3-d,11+d];if(a.some((v,l)=>v!==expected[l]))throw Error("witness");settings++;entries+=4;
 }
 let bad=[0,0,0,0];for(let K=0;K<17;K++){let x=[0,13,14].includes(K)?0:1,y=[1,13,16].includes(K)?0:1;bad[2*x+y]++}
 if(bad[0]===0)throw Error("overlap mutation not rejected");controls++;
 let endpoints=[];for(let n=13n;n<=17n;n++){const S=n,D=n,W=12n*n;const G=169n*S+n*(W-25n*D);if(G!==13n*n*(13n-n))throw Error("affine numerator");if((G<0n)!==(n>=14n))throw Error("sign");endpoints.push({n:String(n),G_over_17:`${G}/17`,prior_S44:`${n+2n}/17`})}
 return {symbolicPolynomialIdentities:pairs.length,negativeControls:controls,settingPairs:settings,probabilityEntries:entries,hiddenStateChecks:states,endpoints,scope:"Exact finite witness and polynomial identity checks; universal Hilbert-space argument is in the manuscript, not executed by this script."}
}
console.log(JSON.stringify(verify(),null,2));
