// Pure-JS PCA + k-means (no dependencies). Works in browser and Node.
(function(root){
function standardize(rows, attrs){
  const X = rows.map(r => attrs.map(a => a.log ? Math.log1p(r[a.key]) : r[a.key]));
  const n = X.length, p = attrs.length;
  const mean = Array(p).fill(0), sd = Array(p).fill(0);
  X.forEach(x => x.forEach((v,j)=> mean[j]+=v/n));
  X.forEach(x => x.forEach((v,j)=> sd[j]+=(v-mean[j])**2/(n-1)));
  for(let j=0;j<p;j++) sd[j]=Math.sqrt(sd[j])||1;
  return X.map(x => x.map((v,j)=>(v-mean[j])/sd[j]));
}
function jacobiEigen(A){ // symmetric matrix -> {values, vectors(columns)}
  const n=A.length, a=A.map(r=>r.slice()), V=a.map((r,i)=>r.map((_,j)=>i===j?1:0));
  for(let sweep=0;sweep<100;sweep++){
    let off=0; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)off+=a[i][j]**2;
    if(off<1e-12)break;
    for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
      if(Math.abs(a[p][q])<1e-15)continue;
      const th=(a[q][q]-a[p][p])/(2*a[p][q]);
      const t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1));
      const c=1/Math.sqrt(t*t+1), s=t*c;
      for(let k=0;k<n;k++){const akp=a[k][p],akq=a[k][q];a[k][p]=c*akp-s*akq;a[k][q]=s*akp+c*akq;}
      for(let k=0;k<n;k++){const apk=a[p][k],aqk=a[q][k];a[p][k]=c*apk-s*aqk;a[q][k]=s*apk+c*aqk;}
      for(let k=0;k<n;k++){const vkp=V[k][p],vkq=V[k][q];V[k][p]=c*vkp-s*vkq;V[k][q]=s*vkp+c*vkq;}
    }
  }
  const idx=[...Array(n).keys()].sort((i,j)=>a[j][j]-a[i][i]);
  return {values:idx.map(i=>a[i][i]), vectors:idx.map(i=>V.map(r=>r[i]))};
}
function pca(Z){
  const n=Z.length,p=Z[0].length;
  const C=Array.from({length:p},()=>Array(p).fill(0));
  Z.forEach(z=>{for(let i=0;i<p;i++)for(let j=0;j<p;j++)C[i][j]+=z[i]*z[j]/(n-1);});
  const {values,vectors}=jacobiEigen(C);
  // sign convention: largest-magnitude loading positive
  vectors.forEach(v=>{let m=0;v.forEach(x=>{if(Math.abs(x)>Math.abs(m))m=x;}); if(m<0)v.forEach((x,i)=>v[i]=-x);});
  const total=values.reduce((s,v)=>s+v,0);
  const scores=Z.map(z=>vectors.slice(0,2).map(v=>v.reduce((s,w,i)=>s+w*z[i],0)));
  return {values, explained:values.map(v=>v/total), loadings:vectors, scores};
}
function rng(seed){return ()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296;};}
const d2=(a,b)=>a.reduce((s,v,i)=>s+(v-b[i])**2,0);
function kmeans(X,k,restarts=50,seed=42){
  const rand=rng(seed); let best=null;
  for(let r=0;r<restarts;r++){
    const cents=[X[Math.floor(rand()*X.length)].slice()];
    while(cents.length<k){ // k-means++
      const D=X.map(x=>Math.min(...cents.map(c=>d2(x,c)))), tot=D.reduce((a,b)=>a+b,0);
      let u=rand()*tot,i=0; while(u>D[i]&&i<D.length-1){u-=D[i];i++;} cents.push(X[i].slice());
    }
    let lab=Array(X.length).fill(-1);
    for(let it=0;it<100;it++){
      const nl=X.map(x=>{let bi=0,bd=Infinity;cents.forEach((c,j)=>{const d=d2(x,c);if(d<bd){bd=d;bi=j;}});return bi;});
      if(nl.every((l,i)=>l===lab[i]))break; lab=nl;
      for(let j=0;j<k;j++){const m=X.filter((_,i)=>lab[i]===j); if(m.length) cents[j]=m[0].map((_,d)=>m.reduce((s,x)=>s+x[d],0)/m.length);}
    }
    const sse=X.reduce((s,x,i)=>s+d2(x,cents[lab[i]]),0);
    if(!best||sse<best.sse-1e-9)best={labels:lab,centroids:cents,sse};
  }
  return best;
}
function silhouette(X,lab){
  const k=Math.max(...lab)+1; let s=0;
  X.forEach((x,i)=>{
    const dist=j=>{const m=X.filter((_,t)=>lab[t]===j&&t!==i);return m.length?m.reduce((a,y)=>a+Math.sqrt(d2(x,y)),0)/m.length:0;};
    if(lab.filter(l=>l===lab[i]).length===1)return; // singleton contributes 0
    const a=dist(lab[i]); let b=Infinity; for(let j=0;j<k;j++)if(j!==lab[i]&&lab.includes(j))b=Math.min(b,dist(j));
    s+=(b-a)/Math.max(a,b);
  });
  return s/X.length;
}
function relabel(res,scores){ // order clusters left-to-right on PC1 so colors are stable
  const k=res.centroids.length, m=Array.from({length:k},(_,j)=>{const pts=scores.filter((_,i)=>res.labels[i]===j);return pts.reduce((s,p)=>s+p[0],0)/(pts.length||1);});
  const order=[...Array(k).keys()].sort((a,b)=>m[a]-m[b]), map={}; order.forEach((o,i)=>map[o]=i);
  return res.labels.map(l=>map[l]);
}
function run(brands,attrs,k){
  const Z=standardize(brands,attrs), P=pca(Z);
  const sil={}; for(let kk=2;kk<=6;kk++) sil[kk]=silhouette(Z,kmeans(Z,kk).labels);
  const chosen=k||+Object.keys(sil).reduce((a,b)=>sil[b]>sil[a]?b:a);
  const km=kmeans(Z,chosen);
  return {Z,pca:P,k:chosen,silhouettes:sil,labels:relabel(km,P.scores)};
}
root.Analysis={standardize,pca,kmeans,silhouette,run};
})(typeof window!=="undefined"?window:globalThis);
