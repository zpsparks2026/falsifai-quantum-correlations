// Exact standalone verification of two Q3 second-gap certificates.
const A=(b,m)=>{if(!b)throw Error(m||'assertion')};
const certs=[
{n:4,alpha:"17/12",rank:16,moments:{
"": "1","0":"17/48","01":"85/1728","012":"-595/41472","0101":"2227/248832","0102":"2873/497664","0123":"323/124416","01012":"-15589/5971968","01023":"-2261/2985984","010101":"1729819/1244160000","010102":"8729293/7464960000","010123":"15826117/44789760000","010203":"1/15000","010212":"17134703/14929920000","010213":"8398883/22394880000","010232":"146579/1658880000","012012":"65215891/44789760000","012013":"1/15000"}},
{n:5,alpha:"31/24",rank:45,moments:{
"":"1","0":"31/120","01":"217/11520","012":"-3689/829440","0101":"776871/451562500","0102":"23556707171/18727200000000","0123":"850580981021/898905600000000","01012":"-86319/212500000","01023":"-12817242467/52876800000000","01234":"-47070668521/253808640000000","010101":"13940463226963/345179750400000000","010102":"159265623519149/1035539251200000000","010123":"138690085228627/2071078502400000000","010203":"21242673431/716636160000000","010212":"4433160349/37324800000000","010213":"1261260871/14929920000000","010232":"97663349012083/2071078502400000000","010234":"206311662221/3583180800000000","012012":"14571/100000000","012013":"7101/100000000","012034":"1621/100000000"}}
];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function frac(s){const x=s.split('/').map(BigInt);return [x[0],x[1]||1n]}
const rev=w=>[...w].reverse().join('');
function red(w){return [...w].filter((x,i)=>!i||x!==w[i-1]).join('')}
function relabel(w){let m=new Map();return [...w].map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)}).join('')}
const cache=new Map();
function orb(w){if(cache.has(w))return cache.get(w);const key=w;w=red(w);if(w.length>1&&w[0]===w.at(-1))w=w.slice(0,-1);let z=w.length?null:'';for(const v of [w,rev(w)])for(let i=0;i<v.length;i++){const t=relabel(v.slice(i)+v.slice(0,i));if(z===null||t<z)z=t}cache.set(key,z);return z}
function words(n,d){let L=[['']];for(let k=1;k<=d;k++)L.push(L[k-1].flatMap(w=>Array.from({length:n},(_,i)=>String(i)).filter(i=>i!==w.at(-1)).map(i=>w+i)));return L}
function verify(c){
const n=c.n,N=BigInt(n),[an,ad]=frac(c.alpha);
let den=1n;for(const s of Object.values(c.moments)){const [a,b]=frac(s);den=den/gcd(den,b)*b}
const f=Object.fromEntries(Object.entries(c.moments).map(([w,s])=>{const [a,b]=frac(s);return [w,a*(den/b)]}));
function val(w){const x=f[orb(w)];A(x!==undefined,'missing orbit '+orb(w));return x}
let checks=0,scalar=0,divs=0,pairs=0,controls=0;
function ck(b,m){checks++;A(b,m)}
const L=words(n,6),W=L.slice(0,4).flat();
ck(f['']===den);
const seen=new Set(L.flat().map(orb));ck(seen.size===Object.keys(f).length&&[...seen].every(k=>k in f));
for(const w of L.slice(0,6).flat()){let t=0n;for(let i=0;i<n;i++)t+=val(w+i);ck(t*ad===an*val(w),'scalar sum at '+w);scalar++}
const p=val('0'),q=val('01');ck(p*N*ad===an*den);ck(q*N*(N-1n)*ad*ad===an*(an-ad)*den);ck(p>=q&&q>=0n&&den-2n*p+q>=0n);ck((p+(N-1n)*q)*den===N*p*p);
ck(an*(N-1n)>N*ad&&an*(N-2n)<(N-1n)*ad);
const G=W.map(u=>W.map(v=>val(rev(u)+v)));
let prev=1n,rank=0;
for(let k=0;k<G.length;k++){
const pivot=G[k][k];ck(pivot>=0n,'negative pivot '+k);
if(pivot===0n){ck(G[k].slice(k+1).every(x=>x===0n),'nonzero row at zero pivot');continue;}
rank++;
for(let i=k+1;i<G.length;i++)for(let j=i;j<G.length;j++){const num=G[i][j]*pivot-G[i][k]*G[k][j];ck(num%prev===0n,'nonexact Bareiss');divs++;G[i][j]=G[j][i]=num/prev}
prev=pivot;
}
ck(rank===c.rank);
const B=[];for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(const u of L[a])for(const v of L[b])B.push([u,v]);
for(const [a,b] of B)for(const [u,v] of B){ck(val(rev(a+rev(b))+u+rev(v))===val(rev(a)+u+rev(v)+b),'bipartite lift');pairs++}
const wrong=f['']+den;ck([...Array(n).keys()].reduce((t,i)=>t+val(String(i)),0n)*ad!==an*wrong);controls++;
return {n,alpha:c.alpha,gram_size:W.length,rank,bipartite_size:B.length,checks,scalar_sum_checks:scalar,bareiss_divisions:divs,bipartite_checks:pairs,negative_controls:controls,common_denominator:String(den)};
}
function main(){return certs.map(verify)}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
