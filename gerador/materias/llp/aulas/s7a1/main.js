/* ===== semana 7, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};

/* a CPU compara e pula */
const PU={w:760,h:600,algoGap:92,nodes:{
  i1:{t:'proc',x:140,y:20,w:360,h:70,txt:'1. Ler a bateria'},
  i2:{t:'dec',x:140,y:130,w:360,h:130,txt:'2. bateria < 20?'},
  i3:{t:'io',x:140,y:310,w:360,h:70,txt:'3. Mostrar o aviso'},
  i4:{t:'proc',x:140,y:450,w:360,h:70,txt:'4. Continuar o app'}},
 edges:[['i1','i2'],['i2','i3','Sim'],['i3','i4'],['i2','i4','Não','M500 195 L640 195 L640 485 L504 485']]};
const pu=flow($('#pulo-flow'),PU);let bat=15;
const puT=()=>bat<20?[['i1','neutral','A CPU lê as instruções uma por uma, de cima para baixo. Primeiro, ela busca o valor da bateria: <b>15</b>.'],['i2','think','Agora ela <b>compara</b>: 15 é menor que 20? Sim, True!'],['i3','neutral','Então ela segue para a instrução 3 e mostra o aviso.'],['i4','happy','E continua o app normalmente. Troca para 80% e vê o que muda!']]
 :[['i1','neutral','Agora a bateria está em <b>80</b>.'],['i2','think','A CPU compara: 80 é menor que 20? Não, False!'],['i4','happy','Então ela <b>pula</b> direto para a instrução 4, sem passar pelo aviso. Comparar e pular: é tudo que um if faz lá dentro!']];
H.pulo={steps:()=>puT().length-1,render(n){const t=puT()[n];pu.walk(t[0],t[1]);nar($('#pulo-narr'),t[2])}};
$$('#pulo-tg .btn').forEach(b=>b.onclick=()=>{bat=+b.dataset.v;$$('#pulo-tg .btn').forEach(x=>x.classList.toggle('sel',x===b));setStep(0)});

/* losango vira if */
const LO={w:600,h:600,algoGap:92,nodes:{
  ini:{t:'ini',x:200,y:6,w:200,h:52,txt:'Início'},
  bat:{t:'proc',x:150,y:96,w:300,h:60,txt:'bateria = 15'},
  dec:{t:'dec',x:150,y:194,w:300,h:116,txt:'bateria < 20?',fs:22},
  avi:{t:'io',x:150,y:350,w:300,h:64,txt:'"Bateria fraca!"',fs:22},
  bom:{t:'io',x:150,y:450,w:300,h:64,txt:'"Bom uso!"',fs:22},
  fim:{t:'ini',x:200,y:545,w:200,h:50,txt:'Fim'}},
 edges:[['ini','bat'],['bat','dec'],['dec','avi','Sim'],['dec','bom','Não','M450 252 L540 252 L540 482 L454 482'],['avi','bom'],['bom','fim']]};
const lo=flow($('#los-flow'),LO);
const LC=['bateria = 15','if bateria < 20:','    print("Bateria fraca!")','print("Bom uso!")'];
$('#los-code').innerHTML=LC.map((l,i)=>'<div class="ln"><span class="no">'+(i+1)+'</span>'+hl(l)+'</div>').join('');
const LT=[['ini',-1,0,'O Algo começa no <b>Início</b>.'],['bat',0,0,'O retângulo de processo vira a linha 1: <b>bateria = 15</b>.'],['dec',1,0,'O <b>losango</b> vira o <b>if</b>, com a mesma pergunta. E os dois-pontos no final!'],['avi',2,1,'O caminho do <b>Sim</b> vira o bloco <b>recuado</b>: só roda quando a condição é True.'],['bom',3,2,'Essa linha está <b>sem recuo</b>, fora do if. É onde os dois caminhos se encontram: ela roda sempre.'],['fim',-1,2,'E o Fim é quando acabam as linhas. Viu? Cada pedaço do desenho tem um pedaço de código.']];
const LO_OUT=['Bateria fraca!','Bom uso!'];
H.losango={steps:()=>LT.length-1,render(n){const t=LT[n];lo.walk(t[0],n===LT.length-1?'happy':t[0]==='dec'?'think':'neutral');$$('#los-code .ln').forEach((l,i)=>l.classList.toggle('cur',i===t[1]));
 $('#los-term').innerHTML=LO_OUT.slice(0,t[2]).map(x=>'<div><span class="pr">&gt; </span>'+x+'</div>').join('');nar($('#los-narr'),t[3])}};

/* tracer com slider */
let bv=15,pred=null;
const BC=()=>['bateria = '+bv,'if bateria < 20:','    print("Bateria fraca!")','    print("Ative a economia")','print("Bom uso!")'];
const BT=()=>{const t=autoTrace(BC(),[],[]),ok=bv<20;
 t[0].n='A bateria está em <b>'+bv+'%</b>. Qual é o palpite da turma: o aviso aparece?';
 t[1].n=bv+' &lt; 20 é <b>'+(ok?'True':'False')+'</b>. '+(ok?'O Algo entra no bloco recuado.':'O Algo pula o bloco recuado inteiro!');t[1].p='think';
 if(ok){t[2].n='Primeira linha do bloco: o aviso.';t[3].n='Segunda linha do bloco, também recuada.'}
 const last=t[t.length-1],ac=pred===null?null:pred===ok;
 last.n='Linha sem recuo: roda sempre, com qualquer bateria. '+(ac===null?'':ac?'<b>A turma acertou!</b>':'<b>Ops, o palpite não bateu.</b> Por quê?');last.p=ac===false?'confused':'happy';return t};
const bt=tracer({id:'bat',code:BC,trace:BT});
$('#bat-v').oninput=e=>{bv=+e.target.value;$('#bat-o').textContent=bv;bt.redraw();if(slides[cur].id==='bat')setStep(0)};
$$('#bat [data-pred]').forEach(b=>b.onclick=()=>{pred=b.dataset.pred==='1';$$('#bat [data-pred]').forEach(x=>x.classList.toggle('sel',x===b));if(slides[cur].id==='bat')render()});
