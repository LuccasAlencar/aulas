/* ===== semana 31, aula 1 ===== */
$$('.pj-ar').forEach(a=>{a.style.cssText+='font:800 40px Fredoka;color:#ff8a2a'});

/* caixa de peças */
const PC=[
 ['🧩 Funções','Uma tarefa, um nome, um return.','def dobro(x):\n    return x * 2\nprint(dobro(21))   # 42'],
 ['🏷️ Nomes claros','O nome conta o que a variável guarda.','# ruim:  m = (a + b) / 2\nmedia = (nota1 + nota2) / 2'],
 ['✅ Testes','assert confere se a peça funciona.','assert dobro(5) == 10\nassert dobro(0) == 0   # passou calado = ok'],
 ['🔤 Métodos de texto','strip, split, upper, replace, find...','"  Ana,8 ".strip().split(",")\n# ["Ana", "8"]'],
 ['✂️ Fatias e f-strings','Pedaços de texto e saída bonita.','data = "30/08/2027"\nprint(f"Ano: {data[6:]}")   # Ano: 2027'],
 ['📄 Arquivos','Ler, escrever e trocar planilhas.','with open("notas.csv") as arq:\n    for linha in arq:\n        print(linha.strip())']];
$('#pc-grid').innerHTML=PC.map((p,i)=>'<button class="kcard" data-pc="'+i+'" style="text-align:left;cursor:pointer;border:3px solid transparent;font:inherit"><h3>'+p[0]+'</h3><p>'+p[1]+'</p></button>').join('');
const pcSeen=new Set();
$('#pc-grid').addEventListener('click',e=>{const b=e.target.closest('[data-pc]');if(!b)return;const i=+b.dataset.pc;pcSeen.add(i);
 $$('[data-pc]').forEach(x=>{x.style.borderColor=x===b?'#ff8a2a':(pcSeen.has(+x.dataset.pc)?'#17a398':'transparent')});
 $('#pc-code').innerHTML=hl(PC[i][2]);setPose($('#pc-algo'),pcSeen.size===PC.length?'happy':'think')});

/* tracer do sistema mini */
const TS=['def situacao(nota):','    if nota >= 6:','        return "aprovado"','    return "recuperação"','with open("notas.csv") as arq:','    for linha in arq:','        nome, nota = linha.strip().split(",")','        print(nome, situacao(float(nota)))'];
tracer({id:'tsis',code:()=>TS,trace:()=>autoTrace(TS,[],[
 ['Primeiro a peça: uma função que decide a situação. Ela só fica guardada.','think'],
 ['Abre a planilha de notas.','think'],
 ['Primeira linha: "Ana,7.5".','think'],
 ['strip e split desmontam a linha em nome e nota.','happy'],
 ['float transforma a nota em número e chama a peça situacao.','think'],
 ['Dentro da função: 7.5 é maior ou igual a 6? É!','think'],
 ['Devolve "aprovado" e o print mostra.','happy'],
 ['Próxima linha: "Beto,5".','think'],
 'Desmonta de novo.',
 ['Chama a mesma peça, agora com 5.','think'],
 ['5 é maior ou igual a 6? Não.','think'],
 ['Devolve "recuperação".','oops'],
 ['Arquivo, texto e função juntos em 9 linhas. Esse é o coração do nosso projeto!','happy']],{'notas.csv':'Ana,7.5\nBeto,5\n'})});
