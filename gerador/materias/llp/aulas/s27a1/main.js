/* ===== semana 27, aula 1 ===== */
function cdDraw(){const t=$('#cd-in').value;
 $('#cd-out').innerHTML=[...t].slice(0,16).map(c=>'<div style="background:#fff;border-radius:16px;padding:10px 16px;text-align:center;box-shadow:0 5px 0 rgba(13,42,68,.12);min-width:90px"><div style="font:700 44px Nunito;min-height:56px">'+(c===' '?'␣':esc(c))+'</div><div style="font:700 22px JetBrains Mono;color:#ff8a2a">'+c.codePointAt(0)+'</div></div>').join('')}
$('#cd-in').addEventListener('input',cdDraw);$('#cd-in').addEventListener('keydown',e=>e.stopPropagation());cdDraw();

const MT=[['upper()','Tudo maiúsculo'],['lower()','Tudo minúsculo'],['title()','Primeira letra de cada palavra maiúscula'],['strip()','Tira os espaços das pontas'],['replace("e", "3")','Troca um pedaço por outro'],['count("a")','Conta quantas vezes aparece'],['find("peixe")','Posição onde começa (-1 se não achar)'],['split()','Quebra em lista de palavras'],['startswith("Algo")','Começa com isso?'],['isdigit()','Só tem dígitos?']];
$('#mt-btns').innerHTML=MT.map((m,i)=>'<button class="btn" data-i="'+i+'" style="font-family:JetBrains Mono">.'+m[0]+'</button>').join('');
$('#mt-in').addEventListener('keydown',e=>e.stopPropagation());
$$('#mt-btns button').forEach(b=>b.onclick=()=>{const m=MT[+b.dataset.i],t=$('#mt-in').value;
 const src='texto = '+JSON.stringify(t)+'\nprint(repr_(texto.'+m[0]+'))';
 const r=pyRun('texto = '+JSON.stringify(t)+'\nr = texto.'+m[0],{});
 let res=r.err?'Erro: '+r.err:(r.vars.r.t==='str'?'"'+r.vars.r.v+'"':pyRepr(r.vars.r,true));
 $('#mt-out').innerHTML=hl('texto.'+m[0])+'\n<span class="c"># '+esc(m[1])+'</span>\n<b style="color:#ff8a2a">→ '+esc(res)+'</b>';
 $$('#mt-btns button').forEach(x=>x.classList.toggle('main',x===b))});
$('#mt-out').innerHTML='<span class="c"># clica num botão aí em cima</span>';

const TN=['nomes = ["  ana SOUZA", "BETO lima "]','for n in nomes:','    limpo = n.strip().title()','    print(limpo)'];
tracer({id:'tnomes',code:()=>TN,trace:()=>autoTrace(TN,[],[
 ['Dois nomes do jeito que as pessoas digitaram: espaço sobrando e maiúsculas trocadas.','think'],
 ['Primeiro nome: "  ana SOUZA".','think'],
 ['O strip tira os espaços das pontas e o title arruma as maiúsculas. Dá para encadear um método no outro!','happy'],
 'Mostra Ana Souza.',
 ['Próximo: "BETO lima ".','think'],
 'Vira "Beto Lima".',
 'Mostra.',
 ['Fim da lista. Todo cadastro de site faz uma faxina assim antes de salvar seu nome.','happy']])});

const TF=['frase = "algo ama peixe e algo ama gelo"','palavras = frase.split()','print(len(palavras), palavras.count("algo"))','print(frase.find("peixe"))','print(frase.replace("peixe", "sorvete"))'];
tracer({id:'tfrase',code:()=>TF,trace:()=>autoTrace(TF,[],[
 'Uma frase do Algo.',
 ['O split quebra nos espaços e devolve uma lista de palavras.','think'],
 ['7 palavras, e "algo" aparece 2 vezes.','happy'],
 ['O find diz onde "peixe" começa: na posição 9, contando do zero.','think'],
 ['O replace cria uma frase nova trocando peixe por sorvete. A frase original continua igualzinha!','happy']])});
