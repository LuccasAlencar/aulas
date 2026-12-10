/* ===== semana 9, aulas 2 e 3 ===== */
const ESC='t = TEMP\nif t >= 30:\n    print("Quente")\nelif t >= 20:\n    print("Agradável")\nelif t >= 10:\n    print("Frio")\nelse:\n    print("Congelando")';
const FX=['Quente','Agradável','Frio','Congelando'];
quiz('quiz9',[
 {q:'Qual mensagem aparece?',code:ESC.replace('TEMP','25'),opts:FX,ok:1,why:'25 >= 30 é False. 25 >= 20 é True: para ali. Agradável!'},
 {q:'E com esta temperatura?',code:ESC.replace('TEMP','30'),opts:FX,ok:0,why:'30 >= 30 é True logo no primeiro degrau.'},
 {q:'E agora?',code:ESC.replace('TEMP','5'),opts:FX,ok:3,why:'Nenhum degrau deu True, então sobrou o else.'},
 {q:'Quantas mensagens aparecem?',code:'x = 50\nif x > 10:\n    print("A")\nelif x > 20:\n    print("B")\nelif x > 30:\n    print("C")',opts:['1','2','3','Nenhuma'],ok:0,why:'50 > 10 já é True. A escada para no primeiro True, mesmo que os outros também fossem.'},
 {q:'E aqui, com ifs separados?',code:'x = 50\nif x > 10:\n    print("A")\nif x > 20:\n    print("B")\nif x > 30:\n    print("C")',opts:['1','2','3','Nenhuma'],ok:2,why:'Ifs separados são perguntas independentes: os três rodam! Essa é a diferença para o elif.'},
 {q:'O que aparece?',code:'cliente = False\nif cliente:\n    if saldo > 0:\n        print("Saldo ok")\nelse:\n    print("Faça cadastro")',opts:['Saldo ok','Faça cadastro','Dá erro','Nada'],ok:1,why:'cliente é False: pula o bloco de dentro inteiro e vai para o else de fora. O if de dentro nem é testado!'},
 {q:'O que aparece?',code:'idade = 17\nif idade >= 16:\n    if idade >= 18:\n        print("Obrigatório")\n    else:\n        print("Opcional")',opts:['Obrigatório','Opcional','Nada','Os dois'],ok:1,why:'17 >= 16 é True, entra. Lá dentro, 17 >= 18 é False: vai para o else de dentro.'},
 {q:'Qual é o problema desta escada?',code:'if nota >= 5:\n    print("C")\nelif nota >= 7:\n    print("B")\nelif nota >= 9:\n    print("A")',opts:['Falta o else','A ordem está errada','O elif devia ser else if','Nenhum'],ok:1,why:'Qualquer nota acima de 5 para no primeiro degrau. Tem que começar pela faixa mais exigente.'},
 {q:'Como se escreve "senão, se" em Python?',opts:['else if','elseif','elif','senaose'],ok:2,why:'elif: o else e o if grudados num só.'},
 {q:'O que a triagem do pronto-socorro tem a ver com elif?',opts:['Nada','As perguntas são feitas em ordem e param na primeira resposta grave','Ela usa Python','Ela sorteia a cor'],ok:1,why:'É uma escada de perguntas em ordem de gravidade: na primeira que dá sim, decide a cor e para.'}
],{time:30});

const IM=['peso = float(input("Peso (kg): "))','altura = float(input("Altura (m): "))','imc = peso / altura ** 2','if imc < 18.5:','    print("Abaixo do peso")','elif imc < 25:','    print("Peso adequado")','else:','    print("Acima do peso")'];
tracer({id:'imc',code:()=>IM,trace:()=>autoTrace(IM,['54','1.62'],[
 'Entrada: o peso, 54 quilos.',
 'E a altura em metros, com ponto: 1.62.',
 ['O IMC é o peso dividido pela altura ao quadrado. O ** é a potência: altura elevado a 2.','think'],
 ['Primeiro degrau: o IMC é menor que 18.5? False.','think'],
 ['Segundo degrau: menor que 25? True!','think'],
 ['Peso adequado. E o else é pulado. Lembrando: o IMC é só uma referência, quem avalia a saúde de verdade é o médico!','happy']])});

const CA=['a = float(input("Primeiro número: "))','op = input("Operação (+ - * /): ")','b = float(input("Segundo número: "))','if op == "+":','    print(a + b)','elif op == "-":','    print(a - b)','elif op == "*":','    print(a * b)'];
tracer({id:'calc',code:()=>CA,trace:()=>autoTrace(CA,['6','*','7'],[
 'O primeiro número: 6.',
 'A operação escolhida: um asterisco, que é a multiplicação. Repara que op é texto!',
 'O segundo número: 7.',
 ['op é igual a "+"? False.','think'],
 ['É "-"? Também não.','think'],
 ['É "*"? True!','think'],
 ['6 vezes 7: 42. No lab, a calculadora tem a divisão e um else para operação inválida.','happy']])});
