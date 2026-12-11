/* ===== semana 32, aula 1 ===== */
const SO=[
 ['🧩 Funções e return','Qual a diferença entre print e return? O que é parâmetro?','def dobro(x):\n    return x * 2\n\nr = dobro(4)\nprint(r + 1)   # ?'],
 ['🏷️ Nomes claros e DRY','Por que "m" é um nome ruim? Quando um código repetido vira função?','# antes\nprint(8 * 0.9)\nprint(15 * 0.9)\n# depois\ndef com_desconto(preco):\n    return preco * 0.9'],
 ['✅ Testes e depuração','O que o assert faz? Como o pinguim de borracha ajuda a achar bug?','def eh_par(n):\n    return n % 2 == 0\n\nassert eh_par(4) == True\nassert eh_par(7) == False'],
 ['🔤 Métodos de string','strip, split, upper, replace: o que cada um faz? Por que o texto não muda sozinho?','nome = "  ana  "\nnome.upper()\nprint(nome)   # ?\nnome = nome.strip().upper()\nprint(nome)   # ?'],
 ['✂️ Fatias e f-strings','Como funcionam início, fim e passo? Como alinhar e arredondar com f-string?','p = "algoritmo"\nprint(p[:4])     # ?\nprint(p[::-1])   # ?\nprint(f"{7.456:.1f}")'],
 ['📄 Arquivos e CSV','Para que servem "r", "w" e "a"? Como desmontar uma linha de CSV?','with open("turma.csv") as arq:\n    arq.readline()\n    for linha in arq:\n        nome, nota = linha.strip().split(",")\n        print(nome)']];
let soLeft=[];
const soChips=()=>{$('#so-chips').innerHTML=SO.map((s,i)=>'<span class="kcard" style="padding:8px 16px;font:700 20px Nunito;'+(soLeft.includes(i)?'':'opacity:.45;text-decoration:line-through')+'">'+s[0]+'</span>').join('')};
const soReset=()=>{soLeft=SO.map((_,i)=>i);$('#so-tema').textContent='Aperta em sortear!';$('#so-guia').textContent='Cada tema sai uma vez só.';$('#so-code').innerHTML='<span class="c"># o exemplo aparece aqui</span>';setPose($('#so-algo'),'think');soChips()};
$('#so-go').onclick=()=>{if(!soLeft.length){$('#so-tema').textContent='Todos os temas sorteados!';$('#so-guia').textContent='Agora é só ensinar. Bora!';setPose($('#so-algo'),'happy');return}
 let n=0;const roll=setInterval(()=>{const k=soLeft[Math.floor(Math.random()*soLeft.length)];$('#so-tema').textContent=SO[k][0];if(++n>8){clearInterval(roll);
  soLeft=soLeft.filter(x=>x!==k);$('#so-guia').textContent=SO[k][1];$('#so-code').innerHTML=hl(SO[k][2]);setPose($('#so-algo'),'happy');soChips()}},90)};
$('#so-reset').onclick=soReset;soReset();

const TJ=['def iniciais(nome):','    partes = nome.split()','    return partes[0][0] + partes[-1][0]','with open("turma.txt") as arq:','    for linha in arq:','        print(iniciais(linha.strip()))'];
tracer({id:'tjunto',code:()=>TJ,trace:()=>autoTrace(TJ,[],[
 ['Tema 1: uma função. Ela fica guardada até alguém chamar.','think'],
 ['Tema 6: abre o arquivo da turma para ler.','think'],
 ['Primeira linha: "Ana Souza\\n".','think'],
 ['Tema 4: strip tira o \\n e o texto limpo vai para a função.','happy'],
 ['split quebra o nome em partes: ["Ana", "Souza"].','think'],
 ['Tema 5: partes[0][0] é o "A" e partes[-1][0] é o "S". Devolve "AS".','happy'],
 ['Próxima linha: "Beto Lima\\n".','think'],
 'Chama a função de novo.',
 '["Beto", "Lima"].',
 'Devolve "BL".',
 ['Acabou o arquivo. Três temas do bimestre em seis linhas!','happy']],{'turma.txt':'Ana Souza\nBeto Lima\n'})});
