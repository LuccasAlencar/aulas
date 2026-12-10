/* ===== semana 9, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};

/* escada de elif com slider */
let ev=8,ep=null;
const EC=()=>['nota = '+ev,'if nota >= 9:','    print("Conceito A")','elif nota >= 7:','    print("Conceito B")','elif nota >= 5:','    print("Conceito C")','else:','    print("Conceito D")'];
const conc=()=>ev>=9?'A':ev>=7?'B':ev>=5?'C':'D';
const ET=()=>{const t=autoTrace(EC(),[],[]);const lim={1:9,3:7,5:5};
 t.forEach((s,i)=>{if(i===0){s.n='A nota é <b>'+ev+'</b>. Qual é o palpite da turma?';return}
  if(lim[s.l]!==undefined){const ok=ev>=lim[s.l];s.p='think';s.n=(s.l===1?'Primeiro degrau':'Próximo degrau')+': '+ev+' &gt;= '+lim[s.l]+'? <b>'+(ok?'True':'False')+'</b>. '+(ok?'Achou! O Algo entra nesse bloco.':'Não é esse. O Algo desce para o próximo.');return}
  if(s.l===7){s.p='think';s.n='Nenhum degrau deu True. Sobrou o <b>else</b>, que pega todo o resto.';return}
  const ac=ep===null?null:ep===conc();s.p=ac===false?'confused':'happy';s.n='Mostra o conceito '+conc()+' e <b>pula todo o resto da escada</b>. '+(ac===null?'':ac?'<b>A turma acertou!</b>':'<b>Ops, o palpite não bateu.</b>')});return t};
const es=tracer({id:'escada',code:EC,trace:ET});
$('#es-v').oninput=e=>{ev=+e.target.value;$('#es-o').textContent=ev;es.redraw();if(slides[cur].id==='escada')setStep(0)};
$$('#escada [data-pred]').forEach(b=>b.onclick=()=>{ep=b.dataset.pred;$$('#escada [data-pred]').forEach(x=>x.classList.toggle('sel',x===b));if(slides[cur].id==='escada')render()});

/* menu do telefone: if dentro de if */
const UR={w:1000,h:600,algoGap:92,nodes:{
  ini:{t:'ini',x:120,y:6,w:200,h:52,txt:'Ligação'},
  cli:{t:'dec',x:70,y:96,w:300,h:116,txt:'Já é cliente?',fs:22},
  sen:{t:'dec',x:70,y:262,w:300,h:116,txt:'Senha certa?',fs:22},
  cad:{t:'io',x:560,y:122,w:300,h:64,txt:'"Vamos fazer seu cadastro"',fs:19},
  ok:{t:'io',x:40,y:440,w:300,h:64,txt:'"Olá! Seu saldo é..."',fs:20},
  err:{t:'io',x:440,y:440,w:300,h:64,txt:'"Senha inválida"',fs:20}},
 edges:[['ini','cli'],['cli','sen','Sim'],['cli','cad','Não','M370 154 L556 154'],['sen','ok','Sim','M220 378 L190 378 L190 436'],['sen','err','Não','M370 320 L590 320 L590 436']]};
const ur=flow($('#ura-flow'),UR);let uc=1,us=1;
const urT=()=>{const t=[['ini','neutral','Você liga para a operadora do celular.'],['cli','think','Primeira pergunta: você já é cliente? '+(uc?'<b>Sim</b>.':'<b>Não</b>.')]];
 if(!uc)t.push(['cad','happy','Quem não é cliente vai direto para o cadastro. Repara: <b>nem perguntaram a senha</b>! A segunda pergunta só existe dentro do caminho do Sim.']);
 else{t.push(['sen','think','Como é cliente, aí sim vem a segunda pergunta, <b>lá dentro</b> do primeiro caminho: a senha está certa? '+(us?'<b>Sim</b>.':'<b>Não</b>.')]);
  t.push(us?['ok','happy','Senha certa: mostra o saldo.']:['err','confused','Senha errada: "senha inválida". É uma decisão <b>dentro</b> de outra decisão.'])}
 return t};
H.ura={steps:()=>urT().length-1,render(n){const t=urT()[n];ur.walk(t[0],t[1]);nar($('#ura-narr'),t[2])}};
const tg=(id,f)=>$$('#'+id+' .btn').forEach(b=>b.onclick=()=>{f(+b.dataset.v);$$('#'+id+' .btn').forEach(x=>x.classList.toggle('sel',x===b));setStep(0)});
tg('ura-c',v=>uc=v);tg('ura-s',v=>us=v);

const AN=['cliente = True','senha = "1234"','if cliente:','    if senha == "1234":','        print("Olá! Seu saldo é R$ 20")','    else:','        print("Senha inválida")','else:','    print("Vamos fazer seu cadastro")'];
tracer({id:'aninh',code:()=>AN,trace:()=>autoTrace(AN,[],[
 'A pessoa é cliente.',
 'E digitou a senha 1234.',
 ['Primeira pergunta: é cliente? True. O Algo entra no primeiro bloco, um recuo para dentro.','think'],
 ['Lá dentro, a segunda pergunta: a senha bate? True! Mais um recuo: agora são <b>8 espaços</b>.','think'],
 ['Mostra o saldo. O else de dentro e o else de fora são pulados. Cada else pertence ao if que está na mesma coluna que ele!','happy']])});
