/* ===== semana 26, aulas 2 e 3 ===== */
quiz('quiz26',[
 {q:'Esse teste passa ou falha?',code:'def triplo(x):\n    return x * 3\n\nassert triplo(4) == 12',opts:['Passa','Falha','Dá erro de sintaxe','Mostra 12'],ok:0,why:'4 × 3 = 12, a comparação é True e o assert fica quietinho.'},
 {q:'E esse?',code:'def metade(x):\n    return x // 2\n\nassert metade(7) == 3.5',opts:['Passa','Falha'],ok:1,why:'// é divisão inteira: 7 // 2 = 3. E 3 não é 3.5.'},
 {q:'O que acontece quando um assert passa?',opts:['Mostra "OK"','Mostra True','Nada, o programa segue','O programa para'],ok:2,why:'O assert só faz barulho quando falha.'},
 {q:'Onde está o bug?',code:'soma = 0\nfor n in [2, 4, 6]:\n    soma = n\nprint(soma)',opts:['No for','Em soma = n: devia ser soma = soma + n','No print','Não tem bug'],ok:1,why:'Do jeito que está, soma só guarda o último número: 6.'},
 {q:'Onde está o bug?',code:'nome = input("Nome: ")\nif nome == "ana":\n    print("Oi, Ana!")',opts:['Se digitar "Ana" com A maiúsculo, não funciona','Falta o else','O input está errado','Não tem bug'],ok:0,why:'"Ana" é diferente de "ana". Um nome.lower() resolve.'},
 {q:'O que é uma docstring?',opts:['Um tipo de erro','O texto com três aspas que explica a função','Um comentário com #','Um teste'],ok:1,why:'Fica logo abaixo do def e conta o que a função faz.'},
 {q:'Qual destes é o comentário mais útil?',opts:['# soma 1 no i','# variável','# 0 é o valor que encerra o laço','# código'],ok:2,why:'Explica o porquê, coisa que o código sozinho não conta.'},
 {q:'O que o Ariane 5 ensina?',opts:['Foguete é perigoso','Funcionou uma vez não quer dizer que está certo: tem que testar','Nunca copiar código','Python é melhor'],ok:1,why:'O código funcionava no foguete velho. Faltou testar com os números do novo.'}
],{time:30});

const TM=['def maior(lista):','    m = 0','    for x in lista:','        if x > m:','            m = x','    return m','print(maior([-5, -2]))'];
tracer({id:'tmaior',code:()=>TM,trace:()=>autoTrace(TM,[],[
 ['Uma função que passou em vários testes com números positivos...','think'],
 ['...mas hoje vamos testar com negativos: [-5, -2].','think'],
 ['O m começa em 0. Primeiro número: -5.','think'],
 ['-5 > 0? Não.','oops'],
 ['Próximo: -2.','think'],
 ['-2 > 0? Também não!','oops'],
 ['Acabou a lista e o m nunca mudou.','think'],
 ['O m ainda vale 0, e 0 nem está na lista!','confused'],
 ['Mostra 0, mas o certo é -2. O conserto: começar com m = lista[0]. Mesma lição do Ariane 5: testar com números diferentes!','happy']])});

const TK=['def somar(a, b):','    return a + b','assert somar(2, 3) == 5','assert somar(-1, 1) == 0','assert somar(0.5, 0.5) == 1','print("Todos os testes passaram!")'];
tracer({id:'tkata',code:()=>TK,trace:()=>autoTrace(TK,[],[
 ['A função mais simples do mundo. Mesmo assim, merece testes!','think'],
 ['Teste 1: somar(2, 3) tem que dar 5.','think'],
 ['Deu 5. True: o assert fica quieto.','happy'],
 ['Teste 2, com número negativo.','think'],
 ['-1 + 1 = 0. Passou.','happy'],
 ['Teste 3, com decimais.','think'],
 ['0.5 + 0.5 = 1.0, e 1.0 == 1 é True. Passou.','happy'],
 ['Se algum falhasse, o programa parava antes. Chegou aqui: todos passaram!','happy']])});
