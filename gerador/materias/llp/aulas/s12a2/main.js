/* ===== semana 12, aulas 2 e 3 ===== */
quiz('quiz12',[
 {q:'Quantas vezes o "Oi" aparece?',code:'i = 1\nwhile i <= 4:\n    print("Oi")\n    i = i + 1',opts:['3','4','5','Infinitas'],ok:1,why:'i vale 1, 2, 3 e 4: quatro voltas. Com 5, a condição dá False.'},
 {q:'E agora, com < no lugar de <=?',code:'i = 1\nwhile i < 4:\n    print("Oi")\n    i = i + 1',opts:['3','4','5','Infinitas'],ok:0,why:'1, 2 e 3. O 4 já não é menor que 4. Um sinalzinho muda tudo!'},
 {q:'Quantas voltas?',code:'i = 0\nwhile i < 10:\n    print(i)\n    i = i + 2',opts:['10','5','4','6'],ok:1,why:'0, 2, 4, 6 e 8: cinco voltas. O 10 já não é menor que 10.'},
 {q:'Quantas voltas?',code:'i = 5\nwhile i < 3:\n    print(i)\n    i = i + 1',opts:['Nenhuma','1','2','Infinitas'],ok:0,why:'5 < 3 é False logo de cara. O while pode não rodar nenhuma vez!'},
 {q:'Qual é o último número na tela?',code:'i = 3\nwhile i > 0:\n    print(i)\n    i = i - 1',opts:['0','1','3','-1'],ok:1,why:'Mostra 3, 2 e 1. Quando i vira 0, 0 > 0 é False e para antes de mostrar.'},
 {q:'Quantas vezes o "Oi" aparece?',code:'i = 1\nwhile i <= 3:\n    print("Oi")',opts:['3','1','Nenhuma','Infinitas'],ok:3,why:'Ninguém muda o i! Ele fica 1 para sempre: laço infinito. Semana que vem a gente caça esse bug.'},
 {q:'Qual o valor de soma no fim?',code:'soma = 0\ni = 1\nwhile i <= 3:\n    soma = soma + i\n    i = i + 1',opts:['3','6','4','0'],ok:1,why:'0 + 1 + 2 + 3 = 6. A soma vai acumulando a cada volta.'},
 {q:'A pessoa digita 4, 2 e 0. Quanto dá o total?',code:'t = 0\nn = int(input())\nwhile n != 0:\n    t = t + n\n    n = int(input())',opts:['4','6','0','Dá erro'],ok:1,why:'Soma o 4, soma o 2 e para no 0, o sentinela. Total: 6.'},
 {q:'Quando usar um laço com sentinela?',opts:['Quando sei quantas voltas vou dar','Quando não sei quantas voltas, e paro num valor especial','Nunca','Só com números negativos'],ok:1,why:'Sentinela é para quando a quantidade depende do usuário: "até digitar 0", "até acertar a senha".'},
 {q:'Quem já pensava em repetir cartões na Máquina Analítica, em 1843?',opts:['Grace Hopper','Ada Lovelace','Alan Turing','von Neumann'],ok:1,why:'A Ada Lovelace chamava isso de ciclo: voltar a um cartão e repetir as instruções.'}
],{time:30});

const AT=['n = int(input("Contar até: "))','i = 1','while i <= n:','    print(i)','    i = i + 1','print("Pronto!")'];
tracer({id:'ate',code:()=>AT,trace:()=>autoTrace(AT,['3'],[
 'A pessoa escolhe até onde contar: 3.',
 'O contador começa em 1.',
 ['1 <= 3? True.','think'],'Mostra 1.','i vira 2. Volta para a pergunta!',
 ['2 <= 3? True.','think'],'Mostra 2.','i vira 3.',
 ['3 <= 3? True. Repara: com o "menor ou igual", o 3 entra.','think'],'Mostra 3.','i vira 4.',
 ['4 <= 3? False: sai do laço.','think'],
 ['Pronto! Se a pessoa digitasse 100, o mesmo código contaria até 100.','happy']])});

const CF=['total = 0','vezes = 0','moeda = float(input("Moeda (0 para parar): "))','while moeda != 0:','    total = total + moeda','    vezes = vezes + 1','    moeda = float(input("Moeda (0 para parar): "))','print(f"{vezes} moedas, R$ {total:.2f}")'];
tracer({id:'cofre',code:()=>CF,trace:()=>autoTrace(CF,['1','0.5','0'],[
 'O total do cofrinho começa zerado.',
 'E um contador para saber quantas moedas entraram.',
 'Primeira moeda: R$ 1.',
 ['1 é diferente de 0? True: entra.','think'],
 'O total ganha 1 real.',
 'E o contador de moedas vira 1.',
 'Próxima moeda: 50 centavos.',
 ['0.5 é diferente de 0? True.','think'],
 'Total: 1.5.',
 'Duas moedas.',
 'E agora a pessoa digita 0, o sentinela.',
 ['0 é diferente de 0? False: sai do laço.','think'],
 ['O recibo do cofrinho! Aqui tem as duas ideias juntas: um <b>acumulador</b> (total) e um <b>contador</b> (vezes).','happy']])});
