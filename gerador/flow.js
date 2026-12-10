/* ===== fluxograma: o Algo anda de bloco em bloco =====
   flow(el, {w,h,nodes:{id:{t:'ini|proc|dec|io',x,y,w,h,txt}}, edges:[[from,to,label,pathOverride]]}) desenha o SVG.
   Devolve {walk(id,pose)} para posicionar o Algo ao lado do bloco. */
const FCOL={ini:['#0d2a44','#fff'],proc:['#fff','#0d2a44'],dec:['#ffb26b','#0d2a44'],io:['#bdf0e0','#0d2a44']};
function flow(el,F){
  const sh=(n)=>{const {x,y,w,h}=n,c=FCOL[n.t];
    if(n.t==='ini')return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${c[0]}"/>`;
    if(n.t==='dec')return `<path d="M${x+w/2} ${y} L${x+w} ${y+h/2} L${x+w/2} ${y+h} L${x} ${y+h/2}Z" fill="${c[0]}" stroke="#0d2a44" stroke-width="3"/>`;
    if(n.t==='io')return `<path d="M${x+22} ${y} L${x+w} ${y} L${x+w-22} ${y+h} L${x} ${y+h}Z" fill="${c[0]}" stroke="#0d2a44" stroke-width="3"/>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c[0]}" stroke="#0d2a44" stroke-width="3"/>`};
  const lab=(n)=>{const ls=n.txt.split('\n'),c=FCOL[n.t][1],fs=n.fs||24;return `<text x="${n.x+n.w/2}" y="${n.y+n.h/2-(ls.length-1)*fs*0.6+fs*0.35}" font-family="Nunito" font-weight="800" font-size="${fs}" fill="${c}" text-anchor="middle">${ls.map((l,i)=>`<tspan x="${n.x+n.w/2}" dy="${i?fs*1.2:0}">${l.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</tspan>`).join('')}</text>`};
  const N=F.nodes,cx=n=>N[n].x+N[n].w/2,cy=n=>N[n].y+N[n].h/2;
  const edge=([a,b,label,d])=>{const A=N[a],Bn=N[b];let path=d;
    if(!path){path=Math.abs(cx(a)-cx(b))<4?`M${cx(a)} ${A.y+A.h} L${cx(b)} ${Bn.y-4}`:`M${A.x+A.w} ${cy(a)} L${cx(b)} ${cy(a)} L${cx(b)} ${Bn.y-4}`}
    const m=path.match(/[\d.]+ [\d.]+/g)||[];const p0=m[0]?.split(' ').map(Number)||[0,0],p1=m[1]?.split(' ').map(Number)||p0;
    return `<path d="${path}" fill="none" stroke="#3c5a74" stroke-width="4" marker-end="url(#ah-${el.id})"/>`+(label?`<text x="${(p0[0]+p1[0])/2+(p0[0]===p1[0]?16:0)}" y="${(p0[1]+p1[1])/2-(p0[1]===p1[1]?10:0)}" font-family="Fredoka" font-weight="600" font-size="22" fill="#17a398">${label}</text>`:'')};
  el.innerHTML=`<svg viewBox="0 0 ${F.w} ${F.h}" width="${F.w}" height="${F.h}" aria-label="Fluxograma"><defs><marker id="ah-${el.id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#3c5a74"/></marker></defs>${F.edges.map(edge).join('')}${Object.entries(N).map(([k,n])=>`<g data-node="${k}" class="fnode">${sh(n)}${lab(n)}</g>`).join('')}</svg><div class="algo walker" data-pose="neutral"></div>`;
  mount(el);const a=$('.walker',el);
  return{walk(id,pose){const n=N[id];a.style.transform=`translate(${n.x-(F.algoGap||96)}px,${n.y+n.h/2-62}px)`;$$('.fnode',el).forEach(g=>g.classList.toggle('cur',g.dataset.node===id));
    clearTimeout(a._t);setPose(a,'walk');a._t=setTimeout(()=>setPose(a,pose||'neutral'),650)}};
}
