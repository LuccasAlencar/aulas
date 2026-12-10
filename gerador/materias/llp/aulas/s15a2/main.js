/* ===== semana 15, aulas 2 e 3 ===== */
quiz('quiz15',[
 {q:'Quantas linhas aparecem?',code:'for c in "gelo":\n    print(c)',opts:['1','4','5','gelo'],ok:1,why:'Uma volta para cada letra: g, e, l, o.'},
 {q:'O que aparece?',code:'for c in "oi":\n    print(c * 2)',opts:['oi oi','oo e ii','oioi','2'],ok:1,why:'Cada letra multiplicada por 2: "oo", depois "ii".'},
 {q:'Quantas voltas?',code:'for c in "a b":\n    print(c)',opts:['2','3','1','Dá erro'],ok:1,why:'O espaço também é um caractere: "a", " ", "b".'},
 {q:'Quanto vale n no fim?',code:'n = 0\nfor c in "banana":\n    if c == "a":\n        n = n + 1',opts:['6','3','2','1'],ok:1,why:'b-A-n-A-n-A: três letras "a".'},
 {q:'O que aparece?',code:'t = ""\nfor c in "pato":\n    t = c + t\nprint(t)',opts:['pato','otap','p','tapo'],ok:1,why:'Cada letra nova entra na frente: p, ap, tap, otap.'},
 {q:'O que aparece?',code:'t = ""\nfor c in "pato":\n    t = t + c\nprint(t)',opts:['pato','otap','pppp','Dá erro'],ok:0,why:'Agora cada letra entra no fim: a palavra fica igual!'},
 {q:'Quantas linhas aparecem?',code:'for x in [10, 20, 30]:\n    print(x)',opts:['1','3','60','10'],ok:1,why:'Uma volta para cada item da lista: 10, 20 e 30.'},
 {q:'O que aparece?',code:'for c in "Algo":\n    print(c, end="")',opts:['A l g o, um por linha','Algo','A-l-g-o','Nada'],ok:1,why:'O end="" tira a quebra de linha: as letras ficam grudadas de novo.'},
 {q:'"E" está em "aeiou"?',code:'print("E" in "aeiou")',opts:['True','False','Dá erro','None'],ok:1,why:'Maiúscula é diferente de minúscula! Por isso usamos .lower() antes.'},
 {q:'Para o computador, a letra "A" é...',opts:['Uma imagem','Um número, o 65 na tabela ASCII','Um som','Nada'],ok:1,why:'Toda letra é guardada como um número. O "A" é 65.'}
],{time:30});

const CO=['frase = "abracadabra"','alvo = input("Letra: ")','vezes = 0','for c in frase:','    if c == alvo:','        vezes = vezes + 1','print(f"A letra {alvo} aparece {vezes} vezes")'];
tracer({id:'conta',code:()=>CO,trace:()=>autoTrace(CO,['b'],[
 'A frase que vamos vasculhar.',
 'A pessoa escolhe a letra: "b".',
 'O contador começa em 0.',
 ['"a"...','think'],['É "b"? Não.','think'],
 ['"b"!','think'],['É "b"? Sim!','think'],['Uma.','happy'],
 ['"r".','think'],['Não.','think'],
 ['"a".','think'],['Não.','think'],
 ['"c".','think'],['Não.','think'],
 ['"a".','think'],['Não.','think'],
 ['"d".','think'],['Não.','think'],
 ['"a".','think'],['Não.','think'],
 ['"b" de novo!','think'],['Sim!','think'],['Duas.','happy'],
 ['"r".','think'],['Não.','think'],
 ['"a".','think'],['Não.','think'],
 ['Fim da frase.','think'],
 ['Duas vezes. Onze voltas, uma para cada letra, e o if só contou quando bateu.','happy']])});

const TA=['n = int(input("Tabuada do: "))','ate = int(input("Até: "))','for i in range(1, ate + 1):','    print(f"{n} x {i} = {n * i}")'];
tracer({id:'tabuada',code:()=>TA,trace:()=>autoTrace(TA,['7','4'],[
 'Qual tabuada? A do 7.',
 'E até onde? Até o 4.',
 ['O fim do range é ate + 1, para o 4 entrar. Volta 1.','think'],'7 x 1 = 7.',
 ['i vale 2.','think'],'7 x 2 = 14.',
 ['i vale 3.','think'],'7 x 3 = 21.',
 ['i vale 4.','think'],'7 x 4 = 28.',
 ['O 5 não entra. Fim do laço: a tabuada saiu do tamanho que a pessoa pediu.','happy']])});
