function verifyLocal(){
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;};
class F{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b;}let d=gcd(a,b);this.a=a/d;this.b=b/d;} add(x){return new F(this.a*x.b+x.a*this.b,this.b*x.b)} sub(x){return new F(this.a*x.b-x.a*this.b,this.b*x.b)} mul(x){return new F(this.a*x.a,this.b*x.b)} div(x){return new F(this.a*x.b,this.b*x.a)} cmp(x){let d=this.a*x.b-x.a*this.b;return d<0n?-1:d>0n?1:0;} eq(x){return this.cmp(x)===0;} abs(){return new F(this.a<0n?-this.a:this.a,this.b)} toString(){return this.b===1n?String(this.a):`${this.a}/${this.b}`;}}
const f=(a,b=1)=>new F(a,b),Z=f(0),O=f(1),sum=xs=>xs.reduce((a,b)=>a.add(b),Z),M=(a,b)=>a.cmp(b)>=0?a:b;
let stats={count_triples:0,integer_inequalities:0,matched_weight_cases:0,exact_endpoint_checks:0,exact_facet_checks:0,negative_controls:0,family_threshold_cases:0};
function ck(b){if(!b)throw Error("assertion "+JSON.stringify(stats));}
for(let n=2;n<=32;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=Math.max(0,a+b-n);c<=Math.min(a,b);c++){
 stats.count_triples++;
 for(let k=0;k<n;k++){
 let u=k*(k+1),L=n*a*b-(2*k+1)*n*c+u*(n-a-b+2*c);
 let cp=a-c,bp=n-b,U=n*a*bp-(2*k+1)*n*cp+u*(n-a-bp+2*cp);
 ck(L>=0&&U>=0);stats.integer_inequalities+=2;
 }
}
const syn=(n,k)=>[f(k,n),f(k,n),f(k,n),f(k*k,n*n)],ua=[O,Z,Z,Z],ub=[Z,O,Z,Z],flip=([a,b,d,r])=>[a,O.sub(b),a.sub(d),a.sub(r)];
function lower(n,a,b,d){let w=O.sub(a).sub(b).add(d.mul(f(2))),V=[ua,ub],weights=[a.sub(d),b.sub(d)];if(w.cmp(Z)>0){let t=d.div(w),k=Math.min(n-1,Number(t.a*BigInt(n)/t.b)),u=t.mul(f(n)).sub(f(k));V.push(syn(n,k),syn(n,k+1));weights.push(w.mul(O.sub(u)),w.mul(u));}
 ck(sum(weights).eq(O)&&weights.every(x=>x.cmp(Z)>=0));let p=[0,1,2,3].map(i=>sum(V.map((v,j)=>v[i].mul(weights[j]))));
 ck(p[0].eq(a)&&p[1].eq(b)&&p[2].eq(d));return p;}
function inequalities(n,p){let [a,b,d,r]=p,w=O.sub(a).sub(b).add(d.mul(f(2)));return Array.from({length:n},(_,k)=>r.mul(f(n*n)).sub(d.mul(f((2*k+1)*n))).add(w.mul(f(k*(k+1)))));}
function valid(n,p){let [a,b,d,r]=p,e=r.mul(f(n)).sub(d).div(f(n-1));return [d,a.sub(d),b.sub(d),O.sub(a).sub(b).add(d),e,a.sub(e),b.sub(e),O.sub(a).sub(b).add(e)].every(x=>x.cmp(Z)>=0);}
for(let n of [2,3,4,5,9,10,14,23,32])for(let A=0;A<=10;A++)for(let B=0;B<=10-A;B++)for(let C=0;C<=10-A-B;C++){
 let d=f(A,10),a=f(A+B,10),b=f(A+C,10),l=lower(n,a,b,d),u=flip(lower(n,a,O.sub(b),a.sub(d)));stats.matched_weight_cases++;
 ck(l[3].cmp(d)<=0&&d.cmp(u[3])<=0);
 for(let p of [l,u,l.map((x,i)=>x.add(u[i]).div(f(2)))]){
 ck(valid(n,p)&&inequalities(n,p).every(x=>x.cmp(Z)>=0)&&inequalities(n,flip(p)).every(x=>x.cmp(Z)>=0));stats.exact_endpoint_checks++;
 }
}
function rank(rows){let m=rows.map(r=>r.slice()),r=0;for(let j=0;j<m[0].length&&r<m.length;j++){let i=m.findIndex((row,h)=>h>=r&&row[j].cmp(Z)!==0);if(i<0)continue;[m[r],m[i]]=[m[i],m[r]];let p=m[r][j];m[r]=m[r].map(x=>x.div(p));for(let h=r+1;h<m.length;h++){let q=m[h][j];m[h]=m[h].map((x,k)=>x.sub(q.mul(m[r][k])));}r++;}return r;}
for(let n=2;n<=32;n++){
 for(let k=0;k<n;k++){let points=[syn(n,k),syn(n,k+1),ua,ub];for(let flipped of [false,true]){
 let pp=points.map(p=>flipped?flip(p):p);ck(rank(pp.map(p=>[O,...p]))===4);
 ck(pp.every(p=>inequalities(n,flipped?flip(p):p)[k].eq(Z)));stats.exact_facet_checks++;
 }}
 let points=[syn(n,0),ua,ub,flip(syn(n,1))];ck(rank(points.map(p=>[O,...p]))===4&&points.every(p=>p[2].eq(Z)));stats.exact_facet_checks+=4; // other matched faces are outcome flips
 // Negative controls: lower and upper perturbations at each interior lower segment with w=1.
 for(let k=1;k<n-1;k++){
 let t=f(2*k+1,2*n),p=lower(n,t,t,t);p[3]=p[3].sub(f(1,8*n*n));ck(inequalities(n,p)[k].cmp(Z)<0);let upperBad=flip(p);ck(inequalities(n,flip(upperBad))[k].cmp(Z)<0&&upperBad[3].cmp(flip(lower(n,t,t,t))[3])>0);stats.negative_controls+=2;
 }
}
function thresholds(n,q,m){
 let w0=O.sub(m.mul(f(2))).add(q.mul(f(2))),white=Z,tv=Z,kw=0,kt=0;
 for(let k=0;k<n;k++){
 let L=q.mul(f(2*k*n)).sub(w0.mul(f(k*(k+1))));if(L.cmp(Z)<=0)continue;
 let G=f(n*n-(2*k+1)*n+2*k*(k+1),4),D=f(n*(n-1)-k*(k+1));ck(G.cmp(Z)>0&&D.cmp(Z)>0&&k*4<n);
 let v=L.div(L.add(G)),t=L.div(D);if(v.cmp(white)>0){white=v;kw=k;}if(t.cmp(tv)>0){tv=t;kt=k;}
 }
 let pw=[m.add(f(1,2).sub(m).mul(white)),m.add(f(1,2).sub(m).mul(white)),q.add(f(1,4).sub(q).mul(white)),q.div(f(n)).add(f(1,4).sub(q.div(f(n))).mul(white))];
 let pt=[m.add(tv.div(f(2))),m.add(tv.div(f(2))),q,q.div(f(n)).add(f(n-1,n).mul(tv))];
 for(let p of [pw,pt]){ck(valid(n,p));ck(inequalities(n,p).every(x=>x.cmp(Z)>=0)&&inequalities(n,flip(p)).every(x=>x.cmp(Z)>=0));ck(p[3].cmp(lower(n,...p.slice(0,3))[3])>=0);}
 ck(tv.cmp(q)<=0);
 if(white.cmp(Z)>0)ck(inequalities(n,pw)[kw].eq(Z));
 if(tv.cmp(Z)>0){ck(inequalities(n,pt)[kt].eq(Z));let V=(X,y)=>X.abs().add(y.sub(X).abs().mul(f(2))).add(X.sub(y.mul(f(2))).abs()).div(f(2));ck(V(Z,tv.div(f(2))).eq(tv)&&V(tv,tv.div(f(2))).eq(tv));}
 stats.family_threshold_cases++;
 return {n,white:String(white),tv:String(tv),white_k:kw,tv_k:kt};
}
let selected=[];
for(let n=2;n<=100;n++){
 let a=thresholds(n,f(1,17),f(3,17));if(n===14)selected.push({family:"fixed",...a});
 if(n>=8){let D=17*n*n-80*n+64,b=thresholds(n,f(n*n,D),f(3*n*n-18*n+16,D));if(n===9||n===10)selected.push({family:"optimized",...b});}
}
let expected=[["160/21069","8/5047"],["108/9025","27/10604"],["4/1347","1/1530"]];ck(selected.every((p,i)=>p.white===expected[i][0]&&p.tv===expected[i][1]));
return {stats,selected};
}
console.log(JSON.stringify(verifyLocal(),null,2));
