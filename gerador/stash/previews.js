/* laço for */
const LOOP=['voltas = 3','for i in range(voltas):','    print("Passo", i)','print("Cheguei!")'];
const loopTrace=(()=>{const t=[];let o=[];
  t.push({l:0,v:{voltas:3},o:[],c:0,p:'neutral',n:'O Algo começa na linha 1 e cria a variável <b>voltas</b> valendo 3.'});
  for(let i=0;i<3;i++){
    t.push({l:1,v:{voltas:3,i},o:[...o],c:i,p:'think',n:'O <b>for</b> pega o próximo número de range(3): agora <b>i = '+i+'</b>.'});
    o=[...o,'Passo '+i];
    t.push({l:2,v:{voltas:3,i},o:[...o],c:i+1,p:'happy',n:'Dentro do laço, o print mostra "Passo '+i+'". Volta nº '+(i+1)+': mais um Algo!'});
  }
  t.push({l:1,v:{voltas:3,i:2},o:[...o],c:3,p:'think',n:'Acabaram os números (0, 1 e 2). O laço termina e o Algo sai do bloco recuado.'});
  t.push({l:3,v:{voltas:3,i:2},o:[...o,'Cheguei!'],c:3,p:'happy',n:'Fora do laço, essa linha roda <b>uma vez só</b>. Programa concluído!'});
  return t})();
tracer({id:'laco',code:()=>LOOP,trace:()=>loopTrace});

/* se / senão */
let nota=7,pred=null;
const seCode=()=>['nota = '+nota,'if nota >= 6:','    print("Aprovado!")','else:','    print("Recuperação")','print("Fim da correção")'];
const seTrace=()=>{const ok=nota>=6,out=ok?'Aprovado!':'Recuperação',acertou=pred===null?null:(pred===ok);
  return[
   {l:0,v:{},o:[],p:'neutral',n:'Guardamos a nota do aluno: <b>nota = '+nota+'</b>. Antes de seguir, qual é o palpite da turma?'},
   {l:1,v:{},o:[],p:'think',split:true,hide:true,n:'Hora de decidir! O Algo se divide para olhar os dois caminhos. '+nota+' >= 6 é <b>'+(ok?'verdadeiro':'falso')+'</b>.'},
   {l:ok?2:4,v:{},o:[out],p:ok?'happy':'neutral',n:ok?'Verdadeiro: o Algo entra no bloco do <b>if</b> e pula o else inteiro.':'Falso: o Algo pula o bloco do if e entra no <b>else</b>.'},
   {l:5,v:{},o:[out,'Fim da correção'],p:acertou===false?'confused':'happy',n:'Os caminhos se juntam de novo: essa linha roda sempre. '+(acertou===null?'':acertou?'<b>A turma acertou o palpite!</b>':'<b>Ops, o palpite não bateu.</b> Por que será?')}
  ]};
const se=tracer({id:'se',code:seCode,trace:seTrace,ghosts:[2,4]});
$('#nota').oninput=e=>{nota=+e.target.value;$('#nota-o').textContent=nota;se.redraw();if(slides[cur].id==='se')setStep(0)};
$$('#se [data-pred]').forEach(b=>b.onclick=()=>{pred=b.dataset.pred==='1';$$('#se [data-pred]').forEach(x=>x.classList.toggle('sel',x===b));if(slides[cur].id==='se')render()});

