console.log(JSON.stringify((function replay(){
 const B=BigInt,abs=x=>x<0n?-x:x, sum=a=>a.reduce((s,x)=>s+x,0n), max=a=>a.reduce((s,x)=>s>x?s:x),min=a=>a.reduce((s,x)=>s<x?s:x);
 let counts={deterministic:0,non_signaling:0,local_mixtures:0,quantum:0,context_checks:0,parameter_checks:0,sharp_witnesses:0,negative_controls:0};let seed=20261211n;const rng=m=>{seed=(1103515245n*seed+12345n)%2147483648n;return Number((seed>>8n)%B(m))};
 function ok(x,m){if(!x)throw Error(m)}function reject(x,m){ok(!x,m);counts.negative_controls++}
 function det(n,a,b){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let p=[0n,0n,0n,0n];p[2*((a>>i)&1)+((b>>j)&1)]=1n;return p}))}
 function examine(p,D,Q){let n=B(p.length),S=0n,G=0n,H=0n,E=0n,x=D,y=D;let aa=p.map(row=>row[0][0]+row[0][1]),bb=p[0].map(q=>q[0]+q[2]);
 for(let i=0;i<p.length;i++)for(let j=0;j<p.length;j++){let q=p[i][j];ok(sum(q)===D&&q.every(z=>z>=0n)&&q[0]+q[1]===aa[i]&&q[0]+q[2]===bb[j],"NS");S+=q[0];if(i===j){G+=q[0];H+=q[0]+q[3]}E=max([E,q[0]+q[3]]);x=min([x,q[1]]);y=min([y,q[2]])}
 let l=max([0n,D-y-E]),u=min([D,x+E]);ok(l<=u,"edge interval");let lambda2=l+u;
 for(let row of p)for(let q of row){ok(2n*(q[0]+q[3])+abs(2n*q[1]-lambda2)+abs(2n*q[2]-2n*D+lambda2)<=4n*E,"edge TV");counts.context_checks++}
 ok(E<=H+2n*(S-G),"sharp aggregate agreement inequality");if(Q)ok(S*H>=n*G*G,"harmonic");
 if(n*G>= (n-1n)*H)ok(S>=(2n*n-1n)*G-(n-1n)*H,"flip lower envelope");
 return {n,S,G,H,E,D}}
 function test(v,a,b,local){let {n,S,G,H,E}=v,z=b*b*S+a*a*n*H-2n*a*b*n*G,first=2n*n*a<=b,c=first?n*n*a*a:(b-n*a)**2n;
 ok(n*a<b&&a>0n,"domain");let F=n*S+H-2n*n*G;
 if(first)ok(z===b*b*(S-G)+a*a*n*H+(b*b-2n*a*b*n)*G,"first decomposition");
 else ok(n*z===(2n*n*a-b)*b*F+(2n*b-2n*n*a)*b*n*(S-G)+(b-n*a)**2n*H,"second decomposition");
 ok(n*z>=c*H&&c*E<=n*z,"linear theorem");if(local)ok(z>=min([n*a*a,(b-n*a)**2n])*E,"local optimum");counts.parameter_checks++;return {z,c}}
 function grid(v,local){for(let a=1n;a<8n;a++)test(v,a,8n*v.n,local)}
 for(let n=2;n<=7;n++){let M=1<<n;for(let a=0;a<M;a++)for(let b=0;b<M;b++){grid(examine(det(n,a,b),1n,true),true);counts.deterministic++}
 for(let a=1n;a<=7n;a++){let N=B(n),b=8n*N,v=examine(det(n,M-1,1),1n,true),u=examine(det(n,(M-1)^1,(M-1)^1),1n,true),w=examine(det(n,M-1,M-1),1n,true),s=test(v,a,b,true),h=test(u,a,b,true),j=test(w,a,b,true);
 ok(v.E===1n&&u.E===1n&&s.z===N*a*a&&h.z===(b-N*a)**2n&&j.z===N*N*a*a,"sharp examples");ok(min([h.z,j.z])===s.c,"sharp agreement");if(2n*N*a<=b)ok(s.c===N*s.z,"sharp quantum");counts.sharp_witnesses++}
 for(let k=0;k<=10;k++){let A=det(n,M-1,M-1),C=det(n,(M-1)^1,(M-1)^1),p=A.map((row,i)=>row.map((q,j)=>q.map((x,l)=>B(10-k)*x+B(k)*C[i][j][l]))),v=examine(p,10n,true),u=examine(p.map(row=>row.map(q=>q.slice().reverse())),10n,true);ok(v.S===v.G&&v.H===10n*B(n)&&u.S===(2n*B(n)-1n)*u.G-(B(n)-1n)*u.H,"envelope examples");counts.sharp_witnesses+=2}}
 for(let z=0;z<1200;z++){let n=2+rng(6),D=60n,a=Array.from({length:n},()=>B(rng(61))),b=Array.from({length:n},()=>B(rng(61))),p=a.map(x=>b.map(y=>{let l=max([0n,x+y-D]),h=min([x,y]),c=l+B(rng(Number(h-l+1n)));return[c,x-c,y-c,D-x-y+c]}));examine(p,D,false);counts.non_signaling++}
 for(let z=0;z<400;z++){let n=2+rng(6),p=Array.from({length:n},()=>Array.from({length:n},()=>[0n,0n,0n,0n])),D=0n;for(let k=0;k<9;k++){let w=B(1+rng(20)),q=det(n,rng(1<<n),rng(1<<n));D+=w;p=p.map((row,i)=>row.map((x,j)=>x.map((y,l)=>y+w*q[i][j][l])))}grid(examine(p,D,true),true);counts.local_mixtures++}
 const I=[[100n,0n],[0n,100n]],pool=[I,[[0n,0n],[0n,0n]],[[100n,0n],[0n,0n]],[[36n,48n],[48n,64n]],[[64n,-48n],[-48n,36n]],[[60n,20n],[20n,40n]],[[10n,0n],[0n,80n]]];
 const cp=A=>I.map((row,i)=>row.map((x,j)=>x-A[i][j]));function exp(A,C,v){let s=0n;for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)for(let l=0;l<2;l++)s+=v[2*i+j]*A[i][k]*C[j][l]*v[2*k+l];return s}
 for(const A of pool)for(const C of [A,cp(A)])ok(C[0][0]>=0n&&C[1][1]>=0n&&C[0][1]===C[1][0]&&C[0][0]*C[1][1]>=C[0][1]**2n,"effect PSD");
 for(let z=0;z<240;z++){let n=2+rng(5),P=Array.from({length:n},()=>pool[rng(pool.length)]),Q=Array.from({length:n},()=>pool[rng(pool.length)]),v=Array.from({length:4},()=>B(rng(15)-7));if(v.every(x=>x===0n))v[0]=1n;let D=10000n*sum(v.map(x=>x*x));grid(examine(P.map(A=>Q.map(C=>[exp(A,C,v),exp(A,cp(C),v),exp(cp(A),C,v),exp(cp(A),cp(C),v)])),D,true),false);counts.quantum++}
 let p=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>i===j?[1n,0n,0n,1n]:[0n,1n,1n,0n])),v=examine(p,2n,false);reject(v.S*v.H>=v.n*v.G*v.G,"NS not quantum");reject(100n*v.S+9n*v.n*v.H-60n*v.n*v.G>=0n,"NS negative W");let sig=[[0n,1n,0n,0n],[0n,0n,1n,0n]],Es=max(sig.map(q=>q[0]+q[3])),ls=max(sig.map(q=>1n-q[2]-Es)),us=min(sig.map(q=>q[1]+Es));reject(Es===0n&&ls<=us,"signaling edge intervals disjoint");let u=examine(det(4,15,1),1n,true),a=test(u,1n,32n,true),b=test(u,3n,20n,true);reject(a.c*u.E<=3n*a.z,"mutated sharp n");reject(b.c*u.E<=b.z,"false upper-half coefficient 1");
 return counts;
})(),null,2));
