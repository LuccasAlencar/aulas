/* ===== semana 18, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};

/* busca linear passo a passo */
const BN=['Ana','Beto','Bianca','Caio','Davi','Elisa'];
const bsT=()=>($('#bs-in').value||'').trim();
const bsHit=()=>BN.findIndex(n=>n.toLowerCase()===bsT().toLowerCase());
H.busca={steps:()=>{const h=bsHit();return h<0?BN.length+1:h+1},render(n){const h=bsHit(),last=h<0?BN.length:h+1,t=esc(bsT());
 $('#bs-row').innerHTML=BN.map((v,i)=>{const seen=i<n&&i<last,cur=i===n-1&&n<=last,ok=cur&&i===h;
  return '<div class="var" style="min-width:150px;transition:transform .3s;'+(cur?'transform:translateY(-14px);box-shadow:0 0 0 5px '+(ok?'#17a398':'#ff8a2a'):'')+';opacity:'+(seen||n===0?1:.5)+'"><div class="vn">['+i+']</div><div class="vv" style="font-size:30px;line-height:70px">'+v+'</div></div>'}).join('');
 const al=$('#bs-algo');
 if(n===0){nar($('#bs-narr'),'Vamos procurar <b>"'+t+'"</b>. O Algo começa pelo índice 0.');setPose(al,'neutral')}
 else if(n<=last){const v=BN[n-1];if(n-1===h){nar($('#bs-narr'),'"'+v+'" é igual a "'+t+'"? <b>Sim!</b> Achou na posição '+h+'. Não precisa olhar o resto.');setPose(al,'happy')}
  else{nar($('#bs-narr'),'"'+v+'" é igual a "'+t+'"? Não. Vai para o próximo.');setPose(al,'think')}}
 else{nar($('#bs-narr'),'Chegou ao fim da lista e não achou. Teve que olhar <b>todos os '+BN.length+'</b> para ter certeza de que "'+t+'" não está lá.');setPose(al,'confused')}}};
$('#bs-in').addEventListener('keydown',e=>e.stopPropagation());
$('#bs-in').oninput=()=>{if(slides[cur].id==='busca')setStep(0)};

const AC=['nomes = ["Ana", "Bia", "Caio", "Davi"]','alvo = input("Buscar: ")','achou = False','for n in nomes:','    if n == alvo:','        achou = True','if achou:','    print("Encontrado!")','else:','    print("Não está na lista")'];
tracer({id:'achou',code:()=>AC,trace:()=>autoTrace(AC,['Caio'],[
 'A agenda.',
 'Quem vamos procurar? Caio.',
 'Uma variável bool, a "bandeirinha". Começa abaixada: ainda não achamos.',
 ['n vale "Ana".','think'],['"Ana" é igual a "Caio"? Não.','think'],
 ['"Bia".','think'],['Não.','think'],
 ['"Caio".','think'],['Sim!','think'],['Levanta a bandeirinha: achou = True.','happy'],
 ['"Davi".','think'],['Não. Repara: esse for continua até o fim, mesmo depois de achar.','think'],
 ['Fim da lista.','think'],
 ['A bandeirinha está levantada?','think'],
 ['Encontrado! Se o alvo não existisse, achou continuaria False e cairia no else.','happy']])});

const PO=['nomes = ["Ana", "Bia", "Caio", "Davi"]','alvo = "Zé"','pos = -1','for i in range(len(nomes)):','    if nomes[i] == alvo:','        pos = i','        break','print("Posição:", pos)'];
tracer({id:'posicao',code:()=>PO,trace:()=>autoTrace(PO,[],[
 'A mesma agenda.',
 'Agora vamos procurar alguém que não está lá: o Zé.',
 'pos começa em -1. É um combinado dos programadores: -1 quer dizer "não achei", porque nenhum item fica na posição -1 de verdade.',
 ['i vale 0: "Ana".','think'],['É o Zé? Não.','think'],
 ['i vale 1: "Bia".','think'],['Não.','think'],
 ['i vale 2: "Caio".','think'],['Não.','think'],
 ['i vale 3: "Davi".','think'],['Não.','think'],
 ['Acabou a lista. O break nem foi usado: ele só serve para <b>parar o for na hora</b> quando acha.','think'],
 ['Posição -1: não está na lista. Se fosse "Bia", pos seria 1 e o break pularia o resto.','confused']])});

const AP=['notas = [8, 4.5, 6, 9, 5]','aprovados = 0','for n in notas:','    if n >= 6:','        aprovados = aprovados + 1','print(aprovados, "aprovados de", len(notas))'];
tracer({id:'aprov',code:()=>AP,trace:()=>autoTrace(AP,[],[
 'As notas da turma.',
 'O contador de aprovados.',
 ['Nota 8.','think'],['8 >= 6? Sim!','think'],['Um aprovado.','happy'],
 ['Nota 4.5.','think'],['Não.','think'],
 ['Nota 6.','think'],['6 >= 6? Sim, raspando!','think'],['Dois.','happy'],
 ['Nota 9.','think'],['Sim.','think'],['Três.','happy'],
 ['Nota 5.','think'],['Não.','think'],
 ['Fim.','think'],
 ['3 aprovados de 5. É o mesmo for + if + contador da semana das vogais, agora com números!','happy']])});
