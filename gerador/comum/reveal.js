/* ===== ajudantes genéricos =====
   .ans[data-r=n]: resposta que aparece no passo n (antes mostra "?").
   .algo[data-poses="0:think,2:happy"]: pose do Algo em cada passo do slide. */
slides.forEach(s=>{const ans=$$('.ans[data-r]',s),al=$$('.algo[data-poses]',s);if(!ans.length&&!al.length)return;
 ans.forEach(a=>a.dataset.t=a.innerHTML);
 const mx=Math.max(0,...ans.map(a=>+a.dataset.r),...$$('[data-at]',s).map(e=>+e.dataset.at));
 const h=H[s.id]||(H[s.id]={});const or=h.render;if(!h.steps&&ans.length)h.steps=()=>mx;
 h.render=n=>{ans.forEach(a=>{const on=n>=+a.dataset.r;a.classList.toggle('on',on);a.innerHTML=on?a.dataset.t:'?'});
  al.forEach(a=>{let p='neutral';a.dataset.poses.split(',').forEach(x=>{const [k,v]=x.split(':');if(n>=+k)p=v});if(a.dataset.pose!==p)setPose(a,p)});or&&or(n)}});
