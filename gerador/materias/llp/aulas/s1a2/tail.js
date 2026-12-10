/* ===== hardware ===== */
const HW=[
 ['Imagina que você vai abrir um jogo, o <b>jogo.py</b>. Antes de tudo, ele está guardadinho no <b>armazenamento</b>, que é a despensa do computador. Lá ele não some nunca.',140,'neutral'],
 ['Quando você clica para abrir, o computador faz uma cópia do jogo e coloca na <b>RAM</b>, que é a bancada, porque ali fica tudo à mão e pertinho do cozinheiro.',690,'walk'],
 ['Agora o cozinheiro, a <b>CPU</b>, começa a trabalhar. Ele pega uma instrução da bancada, executa, pega a próxima, e assim vai, bilhões de vezes por segundo.',1160,'happy'],
 ['E se acabar a energia? A bancada fica vazia na hora, porque a <b>RAM esquece tudo</b>. Mas fica tranquilo, que o que estava salvo na despensa continua lá.',690,'confused'],
 ['Então, resumindo: cada parte tem o seu trabalho, e é por isso que você precisa salvar antes de desligar.',476,'happy']
];
/* ===== encenação ===== */
const CENA=[
 ['Escolham cinco voluntários, um para cada papel. O resto da turma vai ser a plateia e fiscalizar se ninguém está "trapaceando".',-1,'neutral'],
 ['Tudo começa na <b>entrada</b>: o Teclado lê o pedido em voz alta para a turma toda ouvir.',0,'think'],
 ['O Armazenamento tira os cartões do programa da mochila e entrega para a <b>RAM</b>, que espalha tudo na mesa.',2,'walk'],
 ['A <b>CPU</b> pega um cartão por vez, faz o que ele manda e devolve o resultado. Sem pular nenhum!',3,'think'],
 ['A <b>Tela</b> escreve o resultado no quadro. Programa executado com sucesso!',4,'happy'],
 ['Agora o professor apaga a luz. A RAM solta tudo... e o que sobrou? Só o que estava guardado na mochila do Armazenamento.',1,'confused']
];
H.cena={steps:()=>CENA.length-1,render(n){const c=CENA[n],nr=$('#cena-narr');nr.innerHTML=c[0];nr.classList.remove('flip');void nr.offsetWidth;nr.classList.add('flip');
  $$('#cena .role').forEach((r,i)=>{r.classList.toggle('lit',i===c[1]);r.classList.toggle('dim',n===5&&i===2)});
  const a=$('#cena-algo');clearTimeout(a._t);setPose(a,c[2]);if(c[2]==='walk')a._t=setTimeout(()=>setPose(a,'neutral'),900)}};

/* ===== quiz ===== */
$$('#quiz .opt').forEach(o=>o.onclick=()=>{const ok=o.dataset.ok==='1',b=$('#quiz-bub');
  $$('#quiz .opt').forEach(x=>x.classList.remove('right','wrong'));o.classList.add(ok?'right':'wrong');
  setPose($('#quiz-algo'),ok?'happy':'confused');
  b.textContent=ok?'Isso aí! O armazenamento guarda tudo, mesmo desligado.':(o.textContent.includes('RAM')?'Quase! Mas lembra que a RAM esquece tudo quando desliga?':'Hmm, a CPU é quem faz as contas, mas ela não guarda arquivo nenhum.');
  b.style.opacity=1});
H.quiz={enter(){$$('#quiz .opt').forEach(x=>x.classList.remove('right','wrong'));$('#quiz-bub').style.opacity=0;setPose($('#quiz-algo'),'think')}};
