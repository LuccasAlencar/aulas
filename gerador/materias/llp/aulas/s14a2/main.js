/* ===== semana 14, aulas 2 e 3 ===== */
quiz('quiz14',[
 {q:'Que sequência sai?',code:'range(1, 5)',opts:['1 2 3 4 5','1 2 3 4','0 1 2 3 4','2 3 4 5'],ok:1,why:'Começa no 1 e para antes do 5.'},
 {q:'E esta?',code:'range(4)',opts:['1 2 3 4','0 1 2 3 4','0 1 2 3','4'],ok:2,why:'Um número só: começa no 0 e para antes do 4. Quatro números.'},
 {q:'E esta?',code:'range(2, 10, 3)',opts:['2 5 8','2 5 8 11','3 6 9','2 4 6 8'],ok:0,why:'2, mais 3 dá 5, mais 3 dá 8. O 11 já passou do 10.'},
 {q:'E esta?',code:'range(0, 10, 2)',opts:['0 2 4 6 8 10','2 4 6 8','0 2 4 6 8','0 1 2 ... 10'],ok:2,why:'De 2 em 2, e o 10 não entra.'},
 {q:'E esta?',code:'range(5, 0, -1)',opts:['5 4 3 2 1 0','5 4 3 2 1','4 3 2 1 0','Nenhum número'],ok:1,why:'Passo negativo desce. E o 0, que é o fim, não entra.'},
 {q:'E esta?',code:'range(5, 1)',opts:['5 4 3 2','1 2 3 4 5','Nenhum número','5 1'],ok:2,why:'Passo é 1 (sobe), mas o início já é maior que o fim. Laço com zero voltas!'},
 {q:'Quantas voltas este for dá?',code:'for i in range(10, 20):\n    print(i)',opts:['10','11','9','20'],ok:0,why:'De 10 até 19: dez números.'},
 {q:'Qual range gera 1 2 3 ... 10?',opts:['range(10)','range(1, 10)','range(1, 11)','range(0, 10)'],ok:2,why:'Para incluir o 10, o fim tem que ser 11.'},
 {q:'Qual range gera 10 20 30 40?',opts:['range(10, 40, 10)','range(10, 41, 10)','range(1, 5, 10)','range(10, 50)'],ok:1,why:'De 10 em 10, e o fim 41 deixa o 40 entrar. range(10, 50, 10) também dava!'},
 {q:'O que aparece por último?',code:'for i in range(3):\n    print(i)',opts:['3','2','1','0'],ok:1,why:'0, 1 e 2. O último é 2.'},
 {q:'Quanto vale soma no fim?',code:'soma = 0\nfor i in range(1, 4):\n    soma = soma + i',opts:['3','6','10','4'],ok:1,why:'1 + 2 + 3 = 6.'},
 {q:'Quando o for é melhor que o while?',opts:['Quando não sei quantas voltas','Quando sei quantas voltas vou dar','Nunca','Para pedir senha'],ok:1,why:'Se dá para saber a quantidade (10 alunos, 1 a 100), o for é mais simples e seguro.'}
],{time:20,teams:['Time A','Time B']});

const PA=['soma = 0','for i in range(2, 9, 2):','    soma = soma + i','print("Soma dos pares:", soma)'];
tracer({id:'pares',code:()=>PA,trace:()=>autoTrace(PA,[],[
 'Um acumulador começando em 0, igual na semana passada.',
 ['O range de 2 em 2 já entrega só os pares. Primeiro: 2.','think'],'Soma: 2.',
 ['Próximo par: 4.','think'],'Soma: 6.',
 ['6.','think'],'Soma: 12.',
 ['8.','think'],'Soma: 20.',
 ['O 10 não entra. Fim do laço.','think'],
 ['2 + 4 + 6 + 8 = 20. Troca o 9 por 101 e o mesmo código soma todos os pares até 100: 2550!','happy']])});

const NO=['qtd = int(input("Quantas notas? "))','soma = 0','for i in range(qtd):','    nota = float(input(f"Nota {i + 1}: "))','    soma = soma + nota','print(f"Média: {soma / qtd:.1f}")'];
tracer({id:'notas',code:()=>NO,trace:()=>autoTrace(NO,['3','6','9','7.5'],[
 'Agora a pessoa diz quantas notas vai digitar: 3. Já sabemos quantas voltas: é caso de for!',
 'O pote da soma.',
 ['range(3) dá 0, 1 e 2. Primeira volta: i vale 0.','think'],
 'Por isso a pergunta mostra i + 1: "Nota 1". Ninguém fala "nota zero"!',
 'Soma: 6.',
 ['i vale 1.','think'],'Nota 2: 9.','Soma: 15.',
 ['i vale 2.','think'],'Nota 3: 7.5.','Soma: 22.5.',
 ['Acabou o range.','think'],
 ['22.5 dividido por 3: média 7.5. Sem sentinela: o for já sabia quando parar.','happy']])});
