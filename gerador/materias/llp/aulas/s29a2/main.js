/* ===== semana 29, aulas 2 e 3 ===== */
quiz('quiz29',[
 {q:'Qual modo APAGA o que já tinha no arquivo?',opts:['"r"','"w"','"a"','Nenhum'],ok:1,why:'"w" cria o arquivo do zero. Se ele existia, o conteúdo antigo some.'},
 {q:'Qual modo escreve no FINAL, sem apagar nada?',opts:['"r"','"w"','"a"','"f"'],ok:2,why:'"a" vem de append: acrescentar no fim.'},
 {q:'Sem dizer o modo, open("x.txt") abre para...',opts:['Escrever','Acrescentar','Ler','Apagar'],ok:2,why:'O modo padrão é "r", de read.'},
 {q:'O arquivo tem "oi\\ntchau\\n". O que readline() devolve?',opts:['"oi"','"oi\\n"','["oi", "tchau"]','"oi tchau"'],ok:1,why:'Devolve UMA linha, com o \\n do final junto.'},
 {q:'E readlines() no mesmo arquivo?',opts:['"oi\\ntchau\\n"','["oi\\n", "tchau\\n"]','"oi\\n"','2'],ok:1,why:'Com s no final: uma lista com todas as linhas.'},
 {q:'E read()?',opts:['"oi\\ntchau\\n"','["oi", "tchau"]','"oi"','"tchau"'],ok:0,why:'read devolve o arquivo inteiro como um texto só.'},
 {q:'Para que serve o with?',opts:['Deixa o arquivo mais rápido','Fecha o arquivo sozinho no final','Apaga o arquivo','Cria uma pasta'],ok:1,why:'Saiu do bloco do with, o Python fecha o arquivo para você.'},
 {q:'O que acontece aqui se o arquivo não existir?',code:'arq = open("sumiu.txt")',opts:['Cria vazio','Retorna ""','FileNotFoundError','Nada'],ok:2,why:'Para ler, o arquivo precisa existir. Senão: arquivo não encontrado.'},
 {q:'Por que usar strip() na linha lida?',opts:['Para deixar maiúscula','Para tirar o \\n do final','Para contar palavras','Para fechar o arquivo'],ok:1,why:'Sem strip, o print pula uma linha extra por causa do \\n.'},
 {q:'Quantas vezes o for roda?',code:'# notas.txt tem 3 linhas\nwith open("notas.txt") as arq:\n    for linha in arq:\n        print(linha)',opts:['1','2','3','Infinito'],ok:2,why:'O for anda pelo arquivo linha por linha: 3 linhas, 3 voltas.'}
],{time:25});

const F1={'compras.txt':'pão\nleite\npeixe\ngelo\n'};
const TC=['with open("compras.txt") as arq:','    itens = arq.readlines()','print(len(itens), "itens")','print("Primeiro:", itens[0].strip())','print("Último:", itens[-1].strip())'];
tracer({id:'tcompras',code:()=>TC,trace:()=>autoTrace(TC,[],[
 ['Abre a lista de compras para ler.','think'],
 ['readlines puxa tudo de uma vez e devolve uma lista. Repara no \\n grudado em cada item.','think'],
 ['É uma lista normal! len conta 4 itens.','happy'],
 ['itens[0] é o primeiro. O strip tira o \\n.','think'],
 ['itens[-1] é o último. Tudo que você já sabe de listas vale aqui!','happy']],F1)});

const F2={'notas.txt':'7.5\n9\n6\n'};
const TN=['total = 0','n = 0','with open("notas.txt") as arq:','    for linha in arq:','        total = total + float(linha)','        n = n + 1','print(f"Média: {total / n:.1f}")'];
tracer({id:'tnotas',code:()=>TN,trace:()=>autoTrace(TN,[],[
 'Soma das notas.',
 'Quantas notas.',
 ['Abre o boletim. A primeira linha já está pronta: "7.5\\n".','think'],
 ['Primeira volta do for.','think'],
 ['A linha é TEXTO. O float transforma "7.5\\n" em 7.5 (e ignora o \\n).','think'],
 'Uma nota contada.',
 ['Próxima linha: "9\\n".','think'],
 'Total 16.5.',
 '2 notas.',
 ['Próxima: "6\\n".','think'],
 'Total 22.5.',
 '3 notas.',
 ['Acabaram as linhas.','think'],
 ['22.5 dividido por 3 dá 7.5. Boletim lido do disco!','happy']],F2)});
