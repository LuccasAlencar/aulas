/* ===== semana 8, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};

/* par ou ímpar no fluxograma */
const PI={w:1000,h:600,algoGap:92,nodes:{
  ini:{t:'ini',x:330,y:6,w:200,h:52,txt:'Início'},
  num:{t:'io',x:280,y:96,w:300,h:64,txt:'Ler o número n',fs:22},
  dec:{t:'dec',x:280,y:200,w:300,h:120,txt:'n % 2 == 0?',fs:22},
  par:{t:'io',x:60,y:370,w:260,h:64,txt:'Mostrar "Par"',fs:22},
  imp:{t:'io',x:560,y:370,w:260,h:64,txt:'Mostrar "Ímpar"',fs:22},
  fim:{t:'ini',x:330,y:530,w:200,h:52,txt:'Fim'}},
 edges:[['ini','num'],['num','dec'],['dec','par','Sim','M280 260 L190 260 L190 366'],['dec','imp','Não','M580 260 L690 260 L690 366'],['par','fim','','M190 434 L190 490 L430 490 L430 526'],['imp','fim','','M690 434 L690 490 L430 490']]};
const pi=flow($('#pi-flow'),PI);let pn=8;
const piT=()=>{const par=pn%2===0;return[['ini','neutral','O Algo começa no Início.'],['num','neutral','Lê o número: <b>'+pn+'</b>.'],['dec','think',pn+' dividido por 2 sobra '+(pn%2)+'. Então '+pn+' % 2 == 0 é <b>'+(par?'True':'False')+'</b>.'],
 [par?'par':'imp','happy',par?'Caminho do <b>Sim</b>: mostra "Par". O outro lado nem é visitado!':'Caminho do <b>Não</b>: mostra "Ímpar". Esse é o lado do <b>senão</b>.'],['fim','happy','Os dois caminhos se encontram no Fim. Troca o número e vê o Algo ir pelo outro lado!']]};
H.parimpar={steps:()=>piT().length-1,render(n){const t=piT()[n];pi.walk(t[0],t[1]);nar($('#pi-narr'),t[2])}};
$$('#pi-tg .btn').forEach(b=>b.onclick=()=>{pn=+b.dataset.v;$$('#pi-tg .btn').forEach(x=>x.classList.toggle('sel',x===b));setStep(0)});

/* tracer com o Algo se dividindo */
let nota=7,pred=null;
const seCode=()=>['nota = '+nota,'if nota >= 6:','    print("Aprovado!")','else:','    print("Recuperação")','print("Fim da correção")'];
const seTrace=()=>{const ok=nota>=6,out=ok?'Aprovado!':'Recuperação',ac=pred===null?null:(pred===ok),v={nota:String(nota)};
 return[
  {l:0,v,o:[],p:'neutral',n:'A nota do aluno é <b>'+nota+'</b>. Antes de seguir, qual é o palpite da turma?'},
  {l:1,v,o:[],p:'think',split:true,hide:true,n:'Hora de decidir! O Algo se divide para olhar os dois caminhos. '+nota+' &gt;= 6 é <b>'+(ok?'True':'False')+'</b>.'},
  {l:ok?2:4,v,o:[out],p:ok?'happy':'neutral',n:ok?'True: o Algo entra no bloco do <b>if</b> e pula o else inteiro.':'False: o Algo pula o bloco do if e entra no bloco do <b>else</b>.'},
  {l:5,v,o:[out,'Fim da correção'],p:ac===false?'confused':'happy',n:'Os caminhos se juntam de novo: essa linha roda sempre. '+(ac===null?'':ac?'<b>A turma acertou o palpite!</b>':'<b>Ops, o palpite não bateu.</b> Por que será?')}]};
const se=tracer({id:'se',code:seCode,trace:seTrace,ghosts:[2,4]});
$('#nota').oninput=e=>{nota=+e.target.value;$('#nota-o').textContent=nota;se.redraw();if(slides[cur].id==='se')setStep(0)};
$$('#se [data-pred]').forEach(b=>b.onclick=()=>{pred=b.dataset.pred==='1';$$('#se [data-pred]').forEach(x=>x.classList.toggle('sel',x===b));if(slides[cur].id==='se')render()});
