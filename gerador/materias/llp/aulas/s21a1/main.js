/* ===== semana 21, aula 1 ===== */
/* máquina de funções */
const MQ=[
 {n:'dobro',f:x=>x*2,c:'def dobro(x):\n    return x * 2'},
 {n:'mais_um',f:x=>x+1,c:'def mais_um(x):\n    return x + 1'},
 {n:'quadrado',f:x=>x*x,c:'def quadrado(x):\n    return x * x'},
 {n:'eh_par',f:x=>x%2===0?'True':'False',c:'def eh_par(x):\n    return x % 2 == 0'},
 {n:'f',f:x=>2*x+1,c:'def f(x):\n    return 2 * x + 1'}];
let mqI=0,mqX=3,mqBusy=false;
function mqDraw(){const m=MQ[mqI];
 $('#mq-fns').innerHTML=MQ.map((q,i)=>'<button data-i="'+i+'" style="font:700 22px JetBrains Mono;padding:10px 18px;border-radius:14px;border:3px solid #0d2a44;background:'+(i===mqI?'#0d2a44':'#fff')+';color:'+(i===mqI?'#fff':'#0d2a44')+';cursor:pointer">'+q.n+'</button>').join('');
 $$('#mq-fns button').forEach(b=>b.onclick=()=>{mqI=+b.dataset.i;mqReset();mqDraw()});
 $('#mq-x').textContent=mqX;$('#mq-box').textContent=m.n+'(x)';$('#mq-in').textContent=mqX;
 $('#mq-code').innerHTML=hl(m.c+'\n\nprint('+m.n+'('+mqX+'))')}
function mqReset(){const i=$('#mq-in'),o=$('#mq-out');i.style.top='20px';i.style.opacity=1;o.style.opacity=0;o.style.top='400px'}
$('#mq-menos').onclick=()=>{mqX=Math.max(-9,mqX-1);mqReset();mqDraw()};
$('#mq-mais').onclick=()=>{mqX=Math.min(20,mqX+1);mqReset();mqDraw()};
$('#mq-go').onclick=()=>{if(mqBusy)return;mqBusy=true;mqReset();const i=$('#mq-in'),o=$('#mq-out'),b=$('#mq-box');
 setTimeout(()=>{i.style.top='200px';i.style.opacity=0},50);
 setTimeout(()=>{b.style.transform='scale(1.06) rotate(-1deg)'},500);
 setTimeout(()=>{b.style.transform='scale(1.06) rotate(1deg)'},700);
 setTimeout(()=>{b.style.transform='';o.textContent=MQ[mqI].f(mqX);o.style.opacity=1;o.style.top='420px';mqBusy=false},950)};
mqDraw();

const TD=['def dobro(x):','    r = x * 2','    return r','a = dobro(5)','print(a)','print(dobro(a) + 1)'];
tracer({id:'tdobro',code:()=>TD,trace:()=>autoTrace(TD,[],[
 ['O Python lê o def e guarda a receita com o nome dobro. Repara: nada é executado ainda!','think'],
 ['Aqui está a chamada dobro(5). O programa pula lá para cima e o x recebe 5.','think'],
 'Dentro da função, r vale 5 × 2 = 10.',
 ['O return entrega o 10 para quem chamou, e ele cai dentro do a. Olha: x e r sumiram da memória!','happy'],
 'Mostra 10.',
 ['De novo! Agora dobro(a), então x recebe 10.','think'],
 'r vale 20.',
 ['Volta com 20, soma 1 e mostra 21. Escrevemos a conta uma vez e usamos duas.','happy']])});

const TS=['def situacao(nota):','    if nota >= 6:','        return "Aprovado"','    return "Recuperação"','for n in [7, 4]:','    print(n, situacao(n))'];
tracer({id:'tsituacao',code:()=>TS,trace:()=>autoTrace(TS,[],[
 ['Guarda a receita situacao. Ainda não rodou.','think'],
 ['O for começa: n vale 7.','think'],
 ['O print chama situacao(7). A nota recebe 7.','think'],
 ['7 >= 6? Sim!','think'],
 ['O return "Aprovado" devolve o texto e a função acaba na hora. O print mostra 7 Aprovado.','happy'],
 ['Próxima volta: n vale 4.','think'],
 ['Chama situacao(4).','think'],
 ['4 >= 6? Não. Pula o primeiro return.','oops'],
 ['Chega no segundo return e devolve "Recuperação". O print mostra 4 Recuperação.','think'],
 ['Acabou a lista. Uma função, várias notas: é assim que um sistema de boletim funciona!','happy']])});
