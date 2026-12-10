/* ===== semana 13, aulas 2 e 3 ===== */
const TO=['Termina','Infinito','Não roda nenhuma vez','Dá erro'];
quiz('quiz13',[
 {q:'Este laço termina?',code:'i = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1',opts:TO,ok:0,why:'O i sobe a cada volta e um dia passa de 5.'},
 {q:'E este?',code:'i = 1\nwhile i <= 5:\n    print(i)',opts:TO,ok:1,why:'Ninguém muda o i. Ele fica 1 para sempre.'},
 {q:'E este?',code:'i = 10\nwhile i > 0:\n    print(i)\n    i = i + 1',opts:TO,ok:1,why:'O i deveria descer, mas sobe: 11, 12, 13... sempre maior que 0.'},
 {q:'E este?',code:'i = 0\nwhile i != 7:\n    i = i + 2',opts:TO,ok:1,why:'0, 2, 4, 6, 8... o i pula o 7 e nunca é exatamente 7.'},
 {q:'E este?',code:'i = 20\nwhile i < 10:\n    i = i + 1',opts:TO,ok:2,why:'20 < 10 é False logo de cara. Nenhuma volta.'},
 {q:'O que falta para este laço parar?',code:'n = int(input("Número: "))\nwhile n != 0:\n    print(n * 2)',opts:['Um print','Pedir o n de novo dentro do laço','Trocar != por ==','Nada'],ok:1,why:'Sem um novo input dentro do laço, o n nunca muda e a pessoa nem tem chance de digitar 0.'},
 {q:'Quanto vale soma no fim?',code:'soma = 0\ni = 1\nwhile i <= 4:\n    soma = soma + i\n    i = i + 1',opts:['4','10','5','0'],ok:1,why:'1 + 2 + 3 + 4 = 10.'},
 {q:'Chegam 5, 9 e 2. Quanto vale maior no fim?',code:'maior = 0\n# para cada n que chega:\nif n > maior:\n    maior = n',opts:['5','9','2','0'],ok:1,why:'Vira 5, depois 9. O 2 não bate o 9. Recorde: 9.'},
 {q:'Chegam 5, 9 e 2. E se o menor começar em 0?',code:'menor = 0\n# para cada n que chega:\nif n < menor:\n    menor = n',opts:['2','5','0','9'],ok:2,why:'Nenhum deles é menor que 0! Por isso o menor começa no primeiro valor digitado.'},
 {q:'Por que um laço infinito deixa o computador lento?',opts:['Ele apaga a memória','A CPU fica 100% ocupada dando voltas','Ele desliga a internet','Ele cria vírus'],ok:1,why:'A CPU obedece sem parar, bilhões de vezes por segundo, e sobra pouco para o resto.'}
],{time:30});

const ME=['soma = 0','qtd = 0','nota = float(input("Nota (-1 para parar): "))','while nota != -1:','    soma = soma + nota','    qtd = qtd + 1','    nota = float(input("Nota (-1 para parar): "))','print(f"Média: {soma / qtd:.1f}")'];
tracer({id:'media',code:()=>ME,trace:()=>autoTrace(ME,['7','8.5','6','-1'],[
 'O pote das notas começa vazio.',
 'E o contador de notas também.',
 'Primeira nota: 7. O -1 vai ser o sentinela, porque 0 pode ser uma nota de verdade!',
 ['7 é diferente de -1? True.','think'],'Soma: 7.','Uma nota contada.','Próxima: 8.5.',
 ['8.5 é diferente de -1? True.','think'],'Soma: 15.5.','Duas notas.','Próxima: 6.',
 ['6 é diferente de -1? True.','think'],'Soma: 21.5.','Três notas.','Agora o -1: acabou.',
 ['-1 é diferente de -1? False: sai.','think'],
 ['Média = soma dividida pela quantidade: 21.5 / 3 = 7.2. Dois acumuladores trabalhando juntos!','happy']])});

const TE=['t = float(input("Temperatura: "))','quente = t','frio = t','while t != 99:','    if t > quente:','        quente = t','    if t < frio:','        frio = t','    t = float(input("Temperatura: "))','print("Máx:", quente, "Mín:", frio)'];
tracer({id:'temp',code:()=>TE,trace:()=>autoTrace(TE,['22','31','15','99'],[
 'Primeira temperatura do dia: 22 graus. O 99 vai ser o sentinela para encerrar.',
 'Ela já começa como a mais quente...',
 '...e também como a mais fria. É o primeiro valor de verdade.',
 ['22 é diferente de 99? True.','think'],['22 é maior que 22? False.','think'],['22 é menor que 22? False.','think'],
 'Próxima: 31 graus.',
 ['31 é diferente de 99? True.','think'],['31 é maior que 22? True!','think'],['Novo recorde de calor: 31.','happy'],['31 é menor que 22? False.','think'],
 'Próxima: 15 graus.',
 ['15 é diferente de 99? True.','think'],['15 é maior que 31? False.','think'],['15 é menor que 22? True!','think'],['Novo recorde de frio: 15.','happy'],
 'O 99 encerra.',
 ['99 é diferente de 99? False: sai.','think'],
 ['Máxima de 31 e mínima de 15, igual na previsão do tempo.','happy']])});
