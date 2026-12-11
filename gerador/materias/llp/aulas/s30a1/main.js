/* ===== semana 30, aula 1 ===== */
/* planilha x texto */
const PL=[['nome','nota','turma'],['Ana','8.5','2A'],['Beto','5.0','2A'],['Cris','7.0','2B']];
$('#pl-tab').innerHTML=PL.map((r,i)=>'<tr>'+r.map((c,j)=>'<td data-r="'+i+'" data-c="'+j+'" style="border:2px solid #9fc3d3;padding:8px 18px;cursor:pointer;'+(i===0?'background:#cfe8f1;font-weight:800':'background:#fff')+'">'+esc(c)+'</td>').join('')+'</tr>').join('');
$('#pl-txt').innerHTML=PL.map((r,i)=>r.map((c,j)=>'<span data-r="'+i+'" data-c="'+j+'">'+esc(c)+'</span>').join('<span style="color:#ff8a2a;font-weight:800">,</span>')).join('\n');
$('#pl-tab').addEventListener('click',e=>{const td=e.target.closest('td');if(!td)return;const r=td.dataset.r,c=td.dataset.c;
 $$('#pl-tab td,#pl-txt span[data-r]').forEach(x=>{const on=x.dataset.r===r&&x.dataset.c===c;x.style.outline=on?'4px solid #ff8a2a':'';x.style.background=on?'#ffe2c8':(x.tagName==='TD'?(x.dataset.r==='0'?'#cfe8f1':'#fff'):'')});
 $('#pl-msg').innerHTML=r==='0'?'A primeira linha costuma ser o <b>cabeçalho</b>: o nome de cada coluna. No Python, a gente geralmente pula ela.':'Linha '+(+r+1)+' do arquivo, '+(+c+1)+'ª coluna. Cada <b>linha</b> da planilha vira uma linha de texto, e cada <b>coluna</b> fica separada por uma vírgula.';
 setPose($('#pl-algo'),'happy')});

/* w x a */
let esFile=null,esNl=true;
const esDraw=()=>{$('#es-code').innerHTML=hl('with open("diario.txt", MODO) as arq:\n    arq.write("Algo entrou'+(esNl?'\\n':'')+'")');
 $('#es-file').innerHTML=esFile===null?'<span style="color:#9ab">(o arquivo ainda não existe)</span>':esFile===''?'<span style="color:#9ab">(vazio)</span>':esc(esFile).replace(/\n/g,'<span style="color:#ff8a2a">↵</span>\n')};
$$('[data-es]').forEach(b=>b.onclick=()=>{const k=b.dataset.es,t='Algo entrou'+(esNl?'\n':'');
 if(k==='w'){const tinha=esFile;esFile=t;$('#es-msg').textContent=tinha?'O "w" apagou tudo que tinha e escreveu de novo. Sempre fica uma linha só!':'O arquivo não existia, então o "w" criou ele.';setPose($('#es-algo'),tinha?'oops':'happy')}
 else if(k==='a'){const tinha=esFile;esFile=(esFile||'')+t;$('#es-msg').textContent=tinha===null?'Não existia, então o "a" criou. Roda de novo!':'O "a" acrescentou no final, sem apagar nada. Perfeito para diário e log.';setPose($('#es-algo'),'happy')}
 else if(k==='nl'){esNl=!esNl;b.textContent=esNl?'Tirar o \\n':'Colocar o \\n';$('#es-msg').textContent=esNl?'Com o \\n, cada write termina pulando para a próxima linha.':'Sem o \\n, roda com "a" algumas vezes e vê o que acontece...';setPose($('#es-algo'),'think')}
 else{esFile=null;$('#es-msg').textContent='Arquivo apagado. Começa de novo!';setPose($('#es-algo'),'neutral')}
 esDraw()});
esDraw();

/* desmontador */
const dmShow=s=>'"'+esc(s).replace(/\n/g,'\\n')+'"';
const dmGo=()=>{const raw=$('#dm-in').value+'\n',st=raw.trim(),pa=st.split(',');
 $('#dm-1').innerHTML=dmShow(raw);$('#dm-2').innerHTML=dmShow(st);$('#dm-3').innerHTML='['+pa.map(dmShow).join(', ')+']';
 if(pa.length===2){$('#dm-4').innerHTML='nome = '+dmShow(pa[0])+'   nota = '+dmShow(pa[1]);setPose($('#dm-algo'),'happy')}
 else{$('#dm-4').innerHTML='<span style="color:#d64545">ValueError: são '+pa.length+' pedaços para 2 variáveis!</span>';setPose($('#dm-algo'),'oops')}};
$('#dm-go').onclick=dmGo;$('#dm-in').addEventListener('keydown',e=>{if(e.key==='Enter')dmGo()});dmGo();

/* tracer relatório */
const TR=['notas = [8, 6, 9]','with open("relatorio.txt", "w") as arq:','    arq.write("BOLETIM DO ALGO\\n")','    for n in notas:','        arq.write(f"Nota: {n}\\n")','print("Relatório salvo!")'];
tracer({id:'trel',code:()=>TR,trace:()=>autoTrace(TR,[],[
 'As notas estão numa lista, lá na RAM.',
 ['Abre com "w": o arquivo nasce vazio, lá no disco.','think'],
 ['Escreve o título. Repara no \\n para pular de linha.','happy'],
 ['Agora o for anda pela lista de notas.','think'],
 'Escreve a primeira nota, com f-string.',
 ['Próxima nota.','think'],
 'Mais uma linha no arquivo.',
 ['Última nota.','think'],
 'Três notas escritas.',
 ['Acabou a lista. Saindo do with, o arquivo fecha e fica salvo.','think'],
 ['Na tela só aparece o aviso. O boletim mesmo está no arquivo, guardado para sempre!','happy']],{})});

/* tracer csv */
const TURMA={'turma.csv':'nome,nota\nAna,8.5\nBeto,5\nCris,7\n'};
const TV=['with open("turma.csv") as arq:','    arq.readline()','    for linha in arq:','        nome, nota = linha.strip().split(",")','        if float(nota) >= 6:','            print(nome, "aprovado")'];
tracer({id:'tcsv',code:()=>TV,trace:()=>autoTrace(TV,[],[
 ['Abre a planilha da turma para ler.','think'],
 ['Lê a primeira linha e joga fora: é só o cabeçalho "nome,nota".','think'],
 ['O for continua de onde o cursor parou: "Ana,8.5".','think'],
 ['strip tira o \\n, split corta na vírgula e cada pedaço vai para uma variável.','happy'],
 ['A nota é texto! float transforma "8.5" em 8.5. É maior ou igual a 6? É.','think'],
 'Ana aprovada!',
 ['Próxima linha: "Beto,5".','think'],
 'nome = "Beto", nota = "5".',
 ['5 é maior ou igual a 6? Não. Pula o print.','think'],
 ['Próxima: "Cris,7".','think'],
 'nome = "Cris", nota = "7".',
 ['7 passa!','happy'],
 'Cris aprovada!',
 ['Fim do arquivo. É assim que um sistema da escola lê a planilha de notas!','happy']],TURMA)});
