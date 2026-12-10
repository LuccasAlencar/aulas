/* ===== semana 29, aula 1 ===== */
$('#dl-off').onclick=()=>{$('#dl-ram').style.opacity=0;$('#dl-txt').textContent='Apagou! As variáveis da RAM sumiram. Mas o notas.txt continua no disco, igualzinho.';setPose($('#dl-algo'),'oops')};
$('#dl-on').onclick=()=>{$('#dl-txt').textContent='Ligou de novo: a RAM está vazia. Para recuperar as notas, o programa precisa LER o arquivo.';setPose($('#dl-algo'),'happy')};

const LT=['Hoje nadei muito\n','Comi três peixes\n','Dormi no gelo\n'];const LTS=LT.join('');let ltPos=0;
const shw=s=>'"'+s.replace(/\n/g,'\\n')+'"';
function ltDraw(){let acc=0;$('#lt-file').innerHTML=LT.map(l=>{const st=acc;acc+=l.length;const lido=acc<=ltPos;const cur=st===ltPos;
  return '<div style="'+(lido?'color:#9ab':'')+'">'+(cur?'<span style="color:#ff8a2a">▶</span>':'&nbsp;&nbsp;')+esc(l.trimEnd())+'</div>'}).join('')+(ltPos>=LTS.length?'<div><span style="color:#ff8a2a">▶</span> (fim do arquivo)</div>':'')}
$$('[data-lt]').forEach(b=>b.onclick=()=>{const k=b.dataset.lt;let r,t;
 if(k==='reset'){ltPos=0;$('#lt-out').innerHTML='<span class="c"># arquivo aberto, cursor no começo</span>';$('#lt-txt').textContent='';ltDraw();return}
 if(k==='readline'){const i=LTS.indexOf('\n',ltPos),e=i<0?LTS.length:i+1;r=shw(LTS.slice(ltPos,e));ltPos=e;t='Lê UMA linha, com o \\n do final, e o cursor desce. No fim do arquivo, devolve "" (vazio).'}
 if(k==='read'){r=shw(LTS.slice(ltPos));ltPos=LTS.length;t='Lê TUDO que falta de uma vez, num texto só.'}
 if(k==='readlines'){const rest=LTS.slice(ltPos).match(/[^\n]*\n/g)||[];r='['+rest.map(shw).join(', ')+']';ltPos=LTS.length;t='Lê tudo que falta e devolve uma LISTA, uma linha em cada posição.'}
 $('#lt-out').innerHTML=hl('arq.'+k+'()')+'\n<b style="color:#ff8a2a">→ '+esc(r)+'</b>';$('#lt-txt').textContent=t;ltDraw()});
ltPos=0;ltDraw();$('#lt-out').innerHTML='<span class="c"># arquivo aberto, cursor no começo</span>';

const DIARIO={'diario.txt':'Hoje nadei muito\nComi três peixes\nDormi no gelo\n'};
const TC=['linhas = 0','palavras = 0','with open("diario.txt") as arq:','    for linha in arq:','        linhas = linhas + 1','        palavras = palavras + len(linha.split())','print(linhas, "linhas,", palavras, "palavras")'];
tracer({id:'tcontar',code:()=>TC,trace:()=>autoTrace(TC,[],[
 'Contador de linhas.',
 'Contador de palavras.',
 ['Abre o diário para ler. Sem modo, é "r".','think'],
 ['O for anda pelo arquivo como andava por uma lista: cada volta é uma linha.','think'],
 'Conta 1 linha.',
 ['O split quebra a linha em 3 palavras.','think'],
 ['Segunda linha: "Comi três peixes".','think'],
 '2 linhas.',
 '6 palavras.',
 ['Terceira linha.','think'],
 '3 linhas.',
 '9 palavras.',
 ['Fim do arquivo. Saindo do with, ele fecha sozinho.','think'],
 ['3 linhas, 9 palavras. É assim que o editor de texto conta as palavras da sua redação!','happy']],DIARIO)});

const TB=['n = 0','with open("diario.txt") as arq:','    for linha in arq:','        n = n + 1','        if "peixe" in linha:','            print(f"Linha {n}: {linha.strip()}")'];
tracer({id:'tbuscar',code:()=>TB,trace:()=>autoTrace(TB,[],[
 'O número da linha.',
 ['Abre o diário.','think'],
 ['Primeira linha.','think'],
 'Linha 1.',
 ['Tem "peixe" nela? Não.','think'],
 ['Segunda linha.','think'],
 'Linha 2.',
 ['Tem "peixe"? Tem, dentro de "peixes"!','happy'],
 ['Mostra. O strip tira o \\n do final para não pular linha na tela.','happy'],
 ['Terceira linha.','think'],
 'Linha 3.',
 ['Não tem peixe.','think'],
 ['Acabou. É exatamente isso que o Ctrl+F faz quando você procura uma palavra!','happy']],DIARIO)});
