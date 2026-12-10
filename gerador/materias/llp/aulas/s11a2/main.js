/* ===== semana 11, aulas 2 e 3 ===== */
quiz('gincana',[
 {q:'Um algoritmo é...',opts:['Um tipo de computador','Uma sequência de passos para resolver um problema','Uma linguagem de programação','Um vírus'],ok:1,why:'Uma receita bem explicada já é um algoritmo, com ou sem computador.'},
 {q:'No fluxograma, qual forma faz uma pergunta?',opts:['Retângulo','Paralelogramo','Losango','Oval'],ok:2,why:'O losango é a decisão: tem uma saída para Sim e outra para Não.'},
 {q:'Qual é o tipo de 3.14?',opts:['int','float','str','bool'],ok:1,why:'Número com ponto é float.'},
 {q:'Qual destes NÃO é um nome válido de variável?',opts:['nota_final','idade2','2idade','media'],ok:2,why:'Nome de variável não pode começar com número.'},
 {q:'O que aparece?',code:'x = 5\nx = x + 3\nprint(x)',opts:['5','3','8','x + 3'],ok:2,why:'A caixa x tinha 5, soma 3 e guarda de novo: 8.'},
 {q:'O que aparece?',code:'a = input("Número: ")  # digitou 4\nprint(a + a)',opts:['8','44','Erro','a + a'],ok:1,why:'input devolve texto. "4" + "4" gruda os textos: 44.'},
 {q:'O que aparece?',code:'print(10 // 3, 10 % 3)',opts:['3.33 1','3 1','3 3','1 3'],ok:1,why:'// é a divisão inteira, 3. % é o resto, 1.'},
 {q:'O que aparece?',code:'p = 4.5\nprint(f"R$ {p:.2f}")',opts:['R$ 4.5','R$ 4.50','R$ 4,50','R$ {p:.2f}'],ok:1,why:':.2f mostra sempre duas casas depois do ponto.'},
 {q:'Qual é o resultado?',code:'print(7 > 3 and 2 > 5)',opts:['True','False','Erro','7'],ok:1,why:'and só dá True se os dois lados forem True. 2 > 5 é False.'},
 {q:'Qual é o resultado?',code:'print(not (4 == 4) or 1 < 2)',opts:['True','False','Erro','None'],ok:0,why:'not True dá False. False or True dá True.'},
 {q:'O que aparece?',code:'n = 7\nprint(n % 2 == 0)',opts:['True','False','1','Erro'],ok:1,why:'7 dividido por 2 sobra 1. E 1 == 0 é False: 7 é ímpar.'},
 {q:'O que aparece?',code:'v = 70\nif v > 80:\n    print("Multa")\nelif v > 60:\n    print("Atenção")',opts:['Multa','Atenção','Nada','Multa e Atenção'],ok:1,why:'70 > 80 é False. 70 > 60 é True: para ali.'}
],{time:20,teams:['Time A','Time B']});
