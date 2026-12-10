/* ===== semana 12, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};

/* fluxograma do laço: contando de 1 a 3 */
const LP={w:1000,h:600,algoGap:92,nodes:{
  ini:{t:'ini',x:330,y:4,w:200,h:50,txt:'Início'},
  set:{t:'proc',x:300,y:86,w:260,h:60,txt:'i = 1',fs:24},
  dec:{t:'dec',x:280,y:178,w:300,h:116,txt:'i <= 3?',fs:24},
  out:{t:'io',x:300,y:336,w:260,h:60,txt:'Mostrar i',fs:22},
  inc:{t:'proc',x:300,y:436,w:260,h:60,txt:'i = i + 1',fs:24},
  fim:{t:'ini',x:690,y:340,w:200,h:50,txt:'Fim'}},
 edges:[['ini','set'],['set','dec'],['dec','out','Sim'],['out','inc'],['inc','dec','volta','M300 466 L150 466 L150 236 L276 236'],['dec','fim','Não','M580 236 L790 236 L790 336']]};
const lp=flow($('#lp-flow'),LP);
const LPT=(()=>{const t=[['ini','neutral','O Algo começa no Início.',[]],['set','neutral','Cria o contador: <b>i = 1</b>.',[]]];const tela=[];
 for(let i=1;i<=4;i++){
  if(i<=3){t.push(['dec','think','i vale '+i+'. '+i+' &lt;= 3? <b>True</b>, entra no laço.',tela.slice()]);tela.push(String(i));
   t.push(['out','happy','Mostra o '+i+' na tela.',tela.slice()]);t.push(['inc','neutral','Soma 1 no contador: i vira <b>'+(i+1)+'</b>. E agora... a seta <b>volta</b> para a pergunta!',tela.slice()])}
  else t.push(['dec','think','i vale 4. 4 &lt;= 3? <b>False</b>! Agora o Algo sai pelo Não.',tela.slice()])}
 t.push(['fim','happy','Fim! A mesma pergunta foi feita <b>4 vezes</b>: 3 deram True e uma deu False.',tela.slice()]);return t})();
H.fluxo={steps:()=>LPT.length-1,render(n){const t=LPT[n];lp.walk(t[0],t[1]);nar($('#lp-narr'),t[2]);$('#lp-term').innerHTML=t[3].map(x=>'<div>&gt; '+x+'</div>').join('')}};

/* tracer do contador, com limite ajustável */
let lim=3;
const CT=()=>['n = '+lim,'i = 1','while i <= n:','    print(i, end=" ")','    i = i + 1','print("Acabou!")'];
const ctTrace=()=>autoTrace(CT(),[],[]).map((t,k,A)=>{const i=+t.v.i;
 if(k===0)t.n='O limite: contar até <b>'+lim+'</b>.';
 else if(t.l===1)t.n='O contador começa em 1.';
 else if(t.l===2){const ok=A[k+1]&&A[k+1].l===3;t.n=ok?'i vale '+i+'. '+i+' &lt;= '+lim+'? <b>True</b>: entra no laço.':'i vale '+i+'. '+i+' &lt;= '+lim+'? <b>False</b>: sai do laço!';t.p='think'}
 else if(t.l===3){t.n='Mostra o '+i+(k<4?'. O end=" " deixa os números lado a lado, separados por espaço.':'.');t.p='happy'}
 else if(t.l===4){t.n='Soma 1: i vira '+i+'. E <b>volta</b> lá para cima, para a pergunta.';t.p='neutral'}
 else if(t.l===5){t.n='Saiu do laço e mostra a mensagem final. Muda o limite e vê o número de voltas mudar!';t.p='happy'}
 return t});
const ct=tracer({id:'conta',code:CT,trace:ctTrace});
$('#lim').oninput=e=>{lim=+e.target.value;$('#lim-o').textContent=lim;ct.redraw();if(slides[cur].id==='conta')setStep(0)};

/* soma até digitar 0 */
const SO=['soma = 0','n = int(input("Número (0 para parar): "))','while n != 0:','    soma = soma + n','    n = int(input("Número (0 para parar): "))','print("Total:", soma)'];
tracer({id:'soma',code:()=>SO,trace:()=>autoTrace(SO,['5','3','0'],[
 'A soma começa zerada. É o nosso "pote" que vai juntando os números.',
 'Pede o primeiro número: 5.',
 ['5 é diferente de 0? True: entra no laço.','think'],
 'Joga o 5 no pote: soma = 0 + 5.',
 'Pede o próximo número, ainda dentro do laço: 3.',
 ['Volta para a pergunta. 3 é diferente de 0? True.','think'],
 'Soma vira 5 + 3 = 8.',
 'Pede de novo. Agora a pessoa digita 0, o sentinela!',
 ['0 é diferente de 0? False! Sai do laço.','think'],
 ['Mostra o total: 8. Se a pessoa digitasse 20 números, o mesmo código daria conta.','happy']])});

/* senha até acertar */
const SE=['senha = input("Senha: ")','while senha != "peixe":','    print("Errou! Tenta de novo.")','    senha = input("Senha: ")','print("Bem-vindo, Algo!")'];
tracer({id:'senha',code:()=>SE,trace:()=>autoTrace(SE,['1234','gelo','peixe'],[
 'Primeira tentativa: 1234.',
 ['"1234" é diferente de "peixe"? True: entra no laço.','think'],
 ['Avisa que errou.','confused'],
 'E pede a senha de novo: gelo.',
 ['Volta para a pergunta. "gelo" é diferente de "peixe"? True.','think'],
 ['Errou de novo!','confused'],
 'Terceira tentativa: peixe.',
 ['"peixe" é diferente de "peixe"? False! Finalmente sai do laço.','think'],
 ['Entrou! É assim que funciona a tela de senha do celular.','happy']])});
