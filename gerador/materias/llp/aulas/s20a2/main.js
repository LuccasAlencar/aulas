/* ===== semana 20, aulas 2 e 3 ===== */
quiz('gincana',[
 {q:'Quantas vezes aparece "oi"?',code:'i = 0\nwhile i < 3:\n    print("oi")\n    i = i + 1',opts:['2','3','4','Infinitas'],ok:1,why:'i vale 0, 1 e 2. Quando chega em 3, a condição fica falsa.'},
 {q:'O que acontece aqui?',code:'i = 0\nwhile i < 5:\n    print(i)',opts:['Mostra 0 a 4','Mostra 0 a 5','Laço infinito','Erro'],ok:2,why:'Ninguém muda o i. Ele fica 0 para sempre: laço infinito.'},
 {q:'Para que serve a sentinela?',opts:['Para somar números','Para avisar que a entrada acabou','Para ordenar a lista','Para criar variável'],ok:1,why:'É o valor combinado (tipo 0 ou -1) que diz: pode parar de perguntar.'},
 {q:'Quais números aparecem?',code:'for i in range(2, 10, 3):\n    print(i)',opts:['2 5 8','2 5 8 11','3 6 9','2 4 6 8'],ok:0,why:'Começa no 2, pula de 3 em 3 e para antes do 10.'},
 {q:'Quantas letras "a" ele conta?',code:'c = 0\nfor letra in "banana":\n    if letra == "a":\n        c = c + 1\nprint(c)',opts:['1','2','3','6'],ok:2,why:'b-A-n-A-n-A: três letras a.'},
 {q:'Quantas vezes o print roda?',code:'for i in range(3):\n    for j in range(4):\n        print(i, j)',opts:['3','4','7','12'],ok:3,why:'Para cada uma das 3 voltas de fora, o de dentro dá 4 voltas: 3 × 4 = 12.'},
 {q:'O que aparece?',code:'v = [10, 20, 30, 40]\nprint(v[1], v[-1])',opts:['10 40','20 40','20 30','10 30'],ok:1,why:'O índice começa no 0, então v[1] é 20. O -1 é o último: 40.'},
 {q:'Como fica a lista?',code:'v = [5, 7]\nv.append(9)\nv.pop(0)\nprint(v)',opts:['[5, 7, 9]','[7, 9]','[5, 7]','[9, 7]'],ok:1,why:'append põe o 9 no fim. pop(0) tira o primeiro, o 5.'},
 {q:'O que aparece?',code:'v = [3, 8, 1]\nprint(len(v), sum(v))',opts:['3 12','3 8','12 3','8 1'],ok:0,why:'len conta os itens: 3. sum soma tudo: 3 + 8 + 1 = 12.'},
 {q:'Qual é o valor de m[1][0]?',code:'m = [[1, 2],\n     [3, 4],\n     [5, 6]]',opts:['2','3','4','5'],ok:1,why:'Primeiro a linha 1 (a segunda), depois a coluna 0: 3.'},
 {q:'Depois de uma rodada do Bubble Sort em [4, 2, 3, 1], quem fica no fim?',opts:['1','2','3','4'],ok:3,why:'O maior vai sendo trocado até borbulhar para o final: o 4.'},
 {q:'Qual é a diferença entre sort() e sorted()?',opts:['Nenhuma','sort() muda a lista; sorted() cria uma nova','sorted() muda a lista; sort() cria uma nova','sort() só ordena textos'],ok:1,why:'lista.sort() bagunça (ou melhor, arruma) a própria lista. sorted(lista) devolve uma cópia ordenada.'}
],{time:20,teams:['Time A','Time B']});
