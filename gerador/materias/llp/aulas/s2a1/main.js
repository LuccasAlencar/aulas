/* ===== semana 2, aula 1 ===== */
H.gancho={render(n){setPose($('#gancho-algo'),n>=2?'happy':n>=1?'think':'confused')}};
H.antes={render(n){setPose($('#antes-algo'),n>=4?'happy':'neutral')}};
H.def={render(n){setPose($('#def-algo'),n>=3?'happy':'think')}};
H.quadro={render(n){setPose($('#quadro-algo'),n>=3?'happy':'think')}};

/* ordenar o miojo */
const MIOJO=['Ferver 500 ml de água','Colocar o macarrão na água fervendo','Esperar 3 minutos','Desligar o fogo','Misturar o tempero','Servir e comer'];
const SHUF=[3,0,5,2,4,1];let picked=[];
const drawOrder=()=>{const pool=$('#pool'),mine=$('#mine');$$('.chipbtn',pool).forEach(b=>b.remove());$$('.chipbtn',mine).forEach(b=>b.remove());
  SHUF.forEach(i=>{const b=document.createElement('button');b.className='chipbtn'+(picked.includes(i)?' used':'');b.textContent=MIOJO[i];b.onclick=()=>{picked.push(i);drawOrder()};pool.appendChild(b)});
  picked.forEach((i,k)=>{const b=document.createElement('button');b.className='chipbtn';b.textContent=(k+1)+'. '+MIOJO[i];b.title='Clique para tirar';b.onclick=()=>{picked.splice(k,1);drawOrder()};mine.appendChild(b)})};
const ordReset=()=>{picked=[];drawOrder();$('#ord-bub').style.opacity=0;setPose($('#ord-algo'),'think')};
$('#ord-reset').onclick=ordReset;
$('#ord-check').onclick=()=>{const b=$('#ord-bub');const ok=picked.length===6&&picked.every((v,k)=>v===k);
  $$('#mine .chipbtn').forEach((c,k)=>{c.classList.toggle('good',picked[k]===k);c.classList.toggle('bad',picked[k]!==k)});
  setPose($('#ord-algo'),ok?'happy':'confused');
  b.textContent=picked.length<6?'Ainda faltam passos! Sem eles, eu não chego no miojo.':ok?'Perfeito! Miojo pronto em 3 minutos.':'Hmm, tem passo fora do lugar. Os vermelhos estão trocados.';b.style.opacity=1};
H.ordem={enter:ordReset};drawOrder();

/* fluxograma do café */
const CF={w:1000,h:600,algoGap:92,nodes:{
  ini:{t:'ini',x:230,y:6,w:200,h:52,txt:'Início'},
  fer:{t:'proc',x:180,y:96,w:300,h:60,txt:'Ferver a água'},
  dec:{t:'dec',x:180,y:194,w:300,h:116,txt:'Tem pó\nde café?'},
  com:{t:'proc',x:590,y:212,w:260,h:80,txt:'Comprar pó\nno mercado'},
  pas:{t:'proc',x:180,y:350,w:300,h:60,txt:'Passar o café no filtro'},
  ser:{t:'io',x:180,y:446,w:300,h:60,txt:'Servir na xícara'},
  fim:{t:'ini',x:230,y:542,w:200,h:52,txt:'Fim'}},
 edges:[['ini','fer'],['fer','dec'],['dec','pas','Sim'],['dec','com','Não','M480 252 L586 252'],['com','dec','','M720 212 L720 170 L330 170 L330 190'],['pas','ser'],['ser','fim']]};
const cafe=flow($('#cafe-flow'),CF);let temPo=1;
const cafeTrace=()=>{const t=[['ini','neutral','Todo fluxograma começa no <b>Início</b>. O Algo está pronto para fazer um café.'],['fer','neutral','Primeiro passo: <b>ferver a água</b>. Um retângulo é sempre uma ação.']];
  if(temPo){t.push(['dec','think','Agora vem um losango, que é uma <b>decisão</b>. Tem pó de café? A turma disse que <b>sim</b>, então ele segue reto.'])}
  else{t.push(['dec','think','Chegou no losango: tem pó de café? Dessa vez <b>não</b> tem, então o caminho vai para a direita.']);t.push(['com','confused','Sem pó, nada de café. O Algo vai até o mercado <b>comprar pó</b>.']);t.push(['dec','think','Repara que a seta volta para a pergunta. Agora tem pó? <b>Sim</b>! Então ele segue.'])}
  t.push(['pas','neutral','Agora sim: <b>passar o café</b> no filtro.']);t.push(['ser','neutral','Esse formato inclinado é de <b>saída</b>: o resultado aparece. Café na xícara!']);t.push(['fim','happy','E chegou no <b>Fim</b>. Algoritmo executado, com cheirinho de café!']);return t};
H.cafe={steps:()=>cafeTrace().length-1,render(n){const t=cafeTrace()[n];cafe.walk(t[0],t[1]);const nr=$('#cafe-narr');nr.innerHTML=t[2];nr.classList.remove('flip');void nr.offsetWidth;nr.classList.add('flip')}};
$$('#cafe-tg .btn').forEach(b=>b.onclick=()=>{temPo=+b.dataset.v;$$('#cafe-tg .btn').forEach(x=>x.classList.toggle('sel',x===b));setStep(0)});
$('#cafe').addEventListener('click',e=>{const b=e.target.closest('[data-fl]');if(!b)return;b.dataset.fl==='next'?setStep(step>=maxStep(cur)?0:step+1):setStep(step-1)});
