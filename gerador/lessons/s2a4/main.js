/* ===== semana 2, aula 4 ===== */
H.pedido={render(n){setPose($('#pedido-algo'),n>=2?'happy':'think')}};
const MO={w:1000,h:600,algoGap:92,nodes:{
  ini:{t:'ini',x:230,y:6,w:200,h:52,txt:'Início'},
  cad:{t:'proc',x:180,y:96,w:300,h:60,txt:'Guardar os cadernos'},
  dec:{t:'dec',x:180,y:194,w:300,h:116,txt:'Amanhã tem\nEd. Física?',fs:22},
  rou:{t:'proc',x:590,y:212,w:260,h:80,txt:'Colocar a roupa\nde treino'},
  est:{t:'proc',x:180,y:350,w:300,h:60,txt:'Colocar o estojo'},
  fec:{t:'proc',x:180,y:446,w:300,h:60,txt:'Fechar a mochila'},
  fim:{t:'ini',x:230,y:542,w:200,h:52,txt:'Fim'}},
 edges:[['ini','cad'],['cad','dec'],['dec','est','Não'],['dec','rou','Sim','M480 252 L586 252'],['rou','est','','M720 292 L720 380 L486 380'],['est','fec'],['fec','fim']]};
const mo=flow($('#mochila-flow'),MO);let ef=1;
const moT=()=>{const t=[['ini','neutral','O exemplo começa no <b>Início</b>, como todo fluxograma.'],['cad','neutral','Primeiro passo: <b>guardar os cadernos</b>.'],['dec','think','Aqui entra a decisão: <b>amanhã tem Educação Física?</b>']];
  if(ef)t.push(['rou','neutral','Tem! Então o Algo coloca a <b>roupa de treino</b> e volta para o caminho principal.']);
  t.push(['est','neutral',ef?'Os dois caminhos se encontram aqui: <b>colocar o estojo</b>.':'Não tem, então ele pula direto para <b>colocar o estojo</b>.']);
  t.push(['fec','neutral','<b>Fechar a mochila</b>.']);t.push(['fim','happy','E pronto, <b>Fim</b>! Repara como cada símbolo tem um papel diferente. Agora você está pronto para a Tarefa.']);return t};
H.exemplo={steps:()=>moT().length-1,render(n){const t=moT()[n];mo.walk(t[0],t[1]);const nr=$('#mochila-narr');nr.innerHTML=t[2];nr.classList.remove('flip');void nr.offsetWidth;nr.classList.add('flip')}};
$$('#ef-tg .btn').forEach(b=>b.onclick=()=>{ef=+b.dataset.v;$$('#ef-tg .btn').forEach(x=>x.classList.toggle('sel',x===b));setStep(0)});

/* cronômetro */
let tbS=40*60,tbI=null;const tbD=()=>{$('#tb').textContent=String(Math.floor(tbS/60)).padStart(2,'0')+':'+String(tbS%60).padStart(2,'0');$('#tb').classList.toggle('low',tbS<=300)};
const tbStop=()=>{clearInterval(tbI);tbI=null;$('#tb-go').textContent='Continuar'};
$('#tb-go').onclick=()=>{if(tbI)return tbStop();$('#tb-go').textContent='Pausar';setPose($('#tb-algo'),'think');tbI=setInterval(()=>{if(tbS<=0){tbStop();setPose($('#tb-algo'),'happy');return}tbS--;tbD()},1000)};
$('#tb-m').onclick=()=>{tbS=Math.max(0,tbS-300);tbD()};$('#tb-p').onclick=()=>{tbS+=300;tbD()};
$('#tb-r').onclick=()=>{tbStop();tbS=40*60;tbD();$('#tb-go').textContent='Começar';setPose($('#tb-algo'),'neutral')};tbD();
