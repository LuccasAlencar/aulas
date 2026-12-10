/* ===== aula 1 ===== */
H.porque={render(n){setPose($('#porque-algo'),n>=4?'happy':'think')}};
H.robo={render(n){const b=$('#robo-bub');setPose($('#robo-algo'),n>=6?'happy':n>=2?'think':'confused');
  b.textContent=n>=6?'Agora sim! Dentes brilhando.':n>=2?'Hmm, assim eu consigo seguir...':'Escovar? Com o quê? Por onde eu começo?'}};
H.mapa={steps:()=>3,render(n){$$('#mapa .stage-c').forEach((c,i)=>{c.classList.toggle('on2',i<=n);c.classList.toggle('cur',i===n)});
  const c=$$('#mapa .stage-c')[n],a=$('#mapa-algo');a.style.transform='translateX('+(c.offsetLeft+c.offsetWidth/2-45)+'px)';
  setPose(a,'walk');clearTimeout(a._t);a._t=setTimeout(()=>setPose(a,n===3?'happy':'neutral'),900)}};
H.semana={render(n){setPose($('#semana-algo'),n>=4?'happy':'neutral')}};
/* combinados da turma: ficam salvos só neste navegador */
const DK='algo-combinados-v1';let mine=[];try{mine=JSON.parse(localStorage.getItem(DK)||'[]')}catch(e){mine=[]}
const drawDeals=()=>{$$('#deals .mine').forEach(d=>d.remove());mine.forEach((t,i)=>{const d=document.createElement('div');d.className='deal mine';d.title='Clique para remover';
  const h=document.createElement('h3');h.textContent='Combinado da turma';const p=document.createElement('p');p.textContent=t;d.append(h,p);d.onclick=()=>{mine.splice(i,1);save();drawDeals()};$('#deals').appendChild(d)})};
const save=()=>{try{localStorage.setItem(DK,JSON.stringify(mine))}catch(e){}};
$('#add-deal').addEventListener('submit',e=>{e.preventDefault();const v=$('#deal-in').value.trim();if(!v||mine.length>=4)return;mine.push(v);save();$('#deal-in').value='';drawDeals()});
drawDeals();
