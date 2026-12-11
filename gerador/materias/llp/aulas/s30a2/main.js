/* ===== semana 30, aulas 2 e 3 ===== */
quiz('quiz30',[
 {q:'O arquivo tinha "oi\\n". Como ele fica?',code:'with open("a.txt", "w") as arq:\n    arq.write("tchau\\n")',opts:['oi\\ntchau\\n','tchau\\n','oi\\n','vazio'],ok:1,why:'"w" apaga o que tinha e escreve do zero.'},
 {q:'O arquivo tinha "oi\\n". Como ele fica?',code:'with open("a.txt", "a") as arq:\n    arq.write("tchau\\n")',opts:['oi\\ntchau\\n','tchau\\n','tchau\\noi\\n','oi\\n'],ok:0,why:'"a" acrescenta no final, sem apagar.'},
 {q:'Como o arquivo fica?',code:'with open("b.txt", "w") as arq:\n    arq.write("A")\n    arq.write("B")',opts:['A\\nB\\n','AB','A B','B'],ok:1,why:'write não pula linha sozinho. Sem \\n, fica tudo grudado.'},
 {q:'O que acontece?',code:'with open("c.txt", "w") as arq:\n    arq.write(10)',opts:['Escreve 10','Escreve "10"','TypeError','Arquivo vazio'],ok:2,why:'write só aceita texto. Usa str(10) ou f"{10}".'},
 {q:'Quantas linhas tem o arquivo no final?',code:'with open("d.txt", "w") as arq:\n    for i in range(3):\n        arq.write(f"{i}\\n")',opts:['1','2','3','4'],ok:2,why:'Três voltas, três writes com \\n: 0, 1 e 2.'},
 {q:'O que significa CSV?',opts:['Código Sem Vírgula','Valores separados por vírgula','Cópia Salva de Verdade','Arquivo de vídeo'],ok:1,why:'Comma-Separated Values: uma linha por registro, vírgula entre as colunas.'},
 {q:'Qual o resultado?',code:'linha = "Ana,8.5\\n"\nprint(linha.strip().split(","))',opts:['["Ana,8.5"]','["Ana", "8.5"]','["Ana", "8.5\\n"]','"Ana 8.5"'],ok:1,why:'strip tira o \\n e split corta na vírgula.'},
 {q:'O que tem em nota?',code:'nome, nota = "Beto,7".split(",")',opts:['7 (número)','"7" (texto)','"Beto"','Erro'],ok:1,why:'Tudo que vem de split é texto. Para fazer conta, usa float(nota).'},
 {q:'O que acontece?',code:'a, b = "Ana,8,2A".split(",")',opts:['a="Ana", b="8"','ValueError','b="8,2A"','a vira lista'],ok:1,why:'São 3 pedaços para 2 variáveis: o Python reclama.'},
 {q:'Para que serve o arq.readline() antes do for num CSV?',opts:['Fechar o arquivo','Pular o cabeçalho','Ler o arquivo inteiro','Apagar a primeira linha'],ok:1,why:'Lê a linha "nome,nota" e joga fora. O for continua da segunda linha.'}
],{time:25});

const TP=['nome = input("Nome: ")','pontos = input("Pontos: ")','with open("placar.csv", "a") as arq:','    arq.write(f"{nome},{pontos}\\n")','print("Partida salva!")'];
tracer({id:'tplacar',code:()=>TP,trace:()=>autoTrace(TP,['Algo','30'],[
 ['Quem jogou? O Algo!','happy'],
 'Fez 30 pontos.',
 ['Abre com "a". Repara: Ana e Beto continuam lá.','think'],
 ['Monta a linha do CSV com f-string e escreve no FINAL.','happy'],
 ['Três partidas no placar. Se fosse "w", a Ana e o Beto teriam sumido!','happy']],{'placar.csv':'Ana,12\nBeto,25\n'})});

const TR=['total = 0','with open("turma.csv") as arq:','    arq.readline()','    for linha in arq:','        nome, nota = linha.strip().split(",")','        total = total + float(nota)','with open("relatorio.txt", "w") as saida:','    saida.write(f"Média da turma: {total / 3:.1f}\\n")'];
tracer({id:'trelat',code:()=>TR,trace:()=>autoTrace(TR,[],[
 'A soma das notas.',
 ['Abre a planilha para ler.','think'],
 ['Pula o cabeçalho.','think'],
 ['Primeira linha de verdade: Ana.','think'],
 'Desmonta em nome e nota.',
 ['A nota vira número e entra na soma.','happy'],
 ['Próxima: Beto.','think'],
 'nome = "Beto", nota = "5".',
 'Soma 13.5.',
 ['Próxima: Cris.','think'],
 'nome = "Cris", nota = "7".',
 'Soma 20.5.',
 ['Fim da planilha.','think'],
 ['Agora abre OUTRO arquivo, com "w", para a saída.','think'],
 ['20.5 dividido pelos 3 alunos dá 6.8. Relatório criado sem aparecer nada na tela!','happy']],{'turma.csv':'nome,nota\nAna,8.5\nBeto,5\nCris,7\n'})});
