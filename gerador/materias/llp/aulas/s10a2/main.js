/* ===== semana 10, aulas 2 e 3 ===== */
quiz('quiz10',[
 {q:'O que está errado?',code:'idade = int(input("Idade: "))\nif idade >= 18\n    print("Pode dirigir")',opts:['Falta os dois-pontos','O int está sobrando','O print devia ser Print','Nada'],ok:0,why:'Todo if termina com dois-pontos. Sem eles, o Python nem começa a rodar: SyntaxError.'},
 {q:'Por que este código dá erro?',code:'n = input("Número: ")\nprint(n * 2 + 1)',opts:['O print está errado','O input devolve texto, falta int()','Não pode multiplicar','Falta aspas no 1'],ok:1,why:'input() sempre devolve texto. "5" * 2 vira "55", e texto + 1 dá TypeError. Tem que converter com int().'},
 {q:'O que está errado?',code:'nota = 8\nif nota >= 6:\nprint("Aprovado")',opts:['Falta o else','Falta o recuo do print','O 6 devia ser texto','Nada'],ok:1,why:'O que fica dentro do if precisa de recuo, 4 espaços. Sem ele: IndentationError.'},
 {q:'O programa roda, mas a média sai errada. Por quê?',code:'a = 6\nb = 8\nmedia = a + b / 2\nprint(media)',opts:['Faltou parênteses','Divisão não funciona','O print está errado','Devia ser //'],ok:0,why:'A divisão vem antes da soma: 6 + 4 = 10. Com (a + b) / 2 dá 7, a média certa.'},
 {q:'O que está errado?',code:'nome = "Algo"\nprint(f"Oi, {Nome}!")',opts:['Falta o f','Nome com N maiúsculo não existe','As chaves estão erradas','Nada'],ok:1,why:'Python diferencia maiúscula de minúscula. nome e Nome são duas caixas diferentes: NameError.'},
 {q:'O que está errado?',code:'senha = input("Senha: ")\nif senha = "1234":\n    print("Entrou")',opts:['Devia ser == na comparação','Devia ser int','Faltou o else','Nada'],ok:0,why:'Um = guarda valor na caixa. Para comparar, são dois: ==.'},
 {q:'Com nota 9, o que aparece?',code:'nota = 9\nif nota >= 5:\n    print("C")\nelif nota >= 9:\n    print("A")',opts:['A','C','A e C','Nada'],ok:1,why:'Bug de lógica: 9 >= 5 é True logo no primeiro degrau. A escada tem que começar pela faixa mais exigente.'},
 {q:'Se a pessoa digitar 5, o que acontece?',code:'op = int(input("Opção: "))\nif op == 1:\n    preco = 10\nelif op == 2:\n    preco = 8\nprint(preco)',opts:['Mostra 0','Mostra 8','NameError: preco não existe','Mostra nada'],ok:2,why:'Nenhum degrau deu True, então a caixa preco nunca foi criada. Faltou um else!'},
 {q:'Qual destas NÃO é uma boa forma de achar um bug?',opts:['Ler a mensagem de erro e a linha','Explicar o código em voz alta (patinho de borracha)','Testar com valores diferentes','Apagar tudo e copiar do colega'],ok:3,why:'Copiar esconde o bug, não resolve. E você não aprende a caçar o próximo!'},
 {q:'Quem encontrou a famosa mariposa dentro do computador em 1947?',opts:['Steve Jobs','A equipe de Grace Hopper','Ada Lovelace','O Algo'],ok:1,why:'A equipe da Grace Hopper colou a mariposa no diário de bordo: o primeiro "bug" de verdade encontrado.'}
],{time:30});

const E1=['lanche = int(input("Lanche (1, 2 ou 3): "))','if lanche == 1:','    preco = 12.00','elif lanche == 2:','    preco = 9.50','elif lanche == 3:','    preco = 4.00','else:','    print("Lanche inválido")'];
tracer({id:'etapa1',code:()=>E1,trace:()=>autoTrace(E1,['2'],[
 'A pessoa escolhe o lanche 2. O int() transforma o texto em número.',
 ['Primeiro degrau: é o lanche 1? False.','think'],
 ['Segundo degrau: é o lanche 2? True!','think'],
 ['O preço é 9.50, o sanduíche de atum. O resto da escada é pulado.','happy']])});

tracer({id:'etapa1b',code:()=>E1,trace:()=>autoTrace(E1,['7'],[
 'Agora alguém digita 7. Não tem lanche 7 no cardápio!',
 ['É 1? False.','think'],
 ['É 2? False.','think'],
 ['É 3? Também False.','think'],
 ['Nenhum degrau deu True, então cai no else.','confused'],
 ['O programa avisa, em vez de quebrar. Repara que a caixa preco nem foi criada: por isso o recibo tem que ficar longe desse caminho.','happy']])});

const E2=['nome = "Bia"','preco = 9.50','qtd = int(input("Quantidade: "))','total = preco * qtd','estudante = input("É estudante? (s/n) ")','if estudante == "s":','    total = total * 0.9','print(f"{nome}, seu total é R$ {total:.2f}")'];
tracer({id:'etapa2',code:()=>E2,trace:()=>autoTrace(E2,['2','s'],[
 'A cliente é a Bia.',
 'Ela escolheu o sanduíche, que custa 9.50.',
 'Quer dois. O int() é importante: sem ele, a conta não funciona.',
 ['Total: 9.50 vezes 2, dá 19.','think'],
 'A Bia é estudante? Ela responde "s".',
 ['"s" é igual a "s"? True!','think'],
 ['Desconto de 10%: multiplicar por 0.9 é o mesmo que tirar 10%. Sobra 17.1.','happy'],
 ['O recibo, com duas casas depois do ponto. Etapa 2 pronta!','happy']])});
