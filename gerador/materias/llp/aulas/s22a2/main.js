/* ===== semana 22, aula 2 ===== */
quiz('gincana',[
 {q:'Qual é o tipo de "15"?',opts:['int','float','str','bool'],ok:2,why:'Está entre aspas, então é texto: str.'},
 {q:'O que aparece?',code:'print(17 // 5, 17 % 5)',opts:['3 2','3.4 2','2 3','3 3'],ok:0,why:'17 dividido por 5 dá 3 inteiro e sobra 2.'},
 {q:'O que aparece?',code:'idade = 16\nif idade >= 18:\n    print("Adulto")\nelif idade >= 12:\n    print("Adolescente")\nelse:\n    print("Criança")',opts:['Adulto','Adolescente','Criança','Adolescente e Criança'],ok:1,why:'16 >= 18 é falso, 16 >= 12 é verdadeiro. Para no primeiro True.'},
 {q:'Quantas vezes aparece "Algo"?',code:'i = 10\nwhile i > 0:\n    print("Algo")\n    i = i - 3',opts:['3','4','10','Infinitas'],ok:1,why:'i vale 10, 7, 4 e 1. Depois vira -2 e para: 4 vezes.'},
 {q:'Qual é a soma?',code:'s = 0\nfor i in range(1, 5):\n    s = s + i\nprint(s)',opts:['10','15','5','4'],ok:0,why:'1 + 2 + 3 + 4 = 10. O 5 não entra.'},
 {q:'O que aparece?',code:'p = "pinguim"\nprint(len(p), p[0], p[-1])',opts:['7 p m','6 p m','7 i m','7 p i'],ok:0,why:'p-i-n-g-u-i-m tem 7 letras. Primeira p, última m.'},
 {q:'Quantos asteriscos no total?',code:'for i in range(3):\n    for j in range(2):\n        print("*")',opts:['3','5','6','9'],ok:2,why:'3 voltas de fora × 2 de dentro = 6.'},
 {q:'Como fica a lista?',code:'v = [3, 1, 2]\nv.append(0)\nv.sort()\nprint(v)',opts:['[3, 1, 2, 0]','[0, 1, 2, 3]','[3, 2, 1, 0]','[0, 3, 1, 2]'],ok:1,why:'append põe o 0 no fim e o sort arruma do menor para o maior.'},
 {q:'Qual é o valor de m[2][1]?',code:'m = [[1, 2],\n     [3, 4],\n     [5, 6]]',opts:['4','5','6','3'],ok:2,why:'Linha 2 é [5, 6]. Coluna 1 dessa linha: 6.'},
 {q:'O que aparece?',code:'def area(b, h):\n    return b * h\n\nprint(area(3, 4) + area(1, 2))',opts:['14','12','10','24'],ok:0,why:'area(3, 4) = 12 e area(1, 2) = 2. Total 14.'},
 {q:'O que acontece?',code:'def f():\n    x = 5\n\nf()\nprint(x)',opts:['Mostra 5','Mostra None','NameError','Mostra 0'],ok:2,why:'O x nasceu dentro da função e sumiu com ela.'},
 {q:'Qual destas linhas causa laço infinito?',opts:['for i in range(5):','while i < 5: (sem mudar o i)','while i < 5: (com i = i + 1)','for x in [1, 2, 3]:'],ok:1,why:'Sem mudar o i, a condição nunca fica falsa.'}
],{time:20,teams:['Time A','Time B']});
