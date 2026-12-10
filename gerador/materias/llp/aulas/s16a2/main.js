/* ===== semana 16, aulas 2 e 3 ===== */
quiz('quiz16',[
 {q:'Quantas vezes o print roda?',code:'for i in range(2):\n    for j in range(5):\n        print("oi")',opts:['7','10','5','2'],ok:1,why:'2 voltas de fora × 5 de dentro = 10.'},
 {q:'Quantas vezes o print roda?',code:'for i in range(4):\n    for j in range(4):\n        print(i, j)',opts:['8','16','4','12'],ok:1,why:'4 × 4 = 16.'},
 {q:'Quantas linhas e quantas estrelas por linha?',code:'for i in range(3):\n    for j in range(6):\n        print("*", end="")\n    print()',opts:['3 linhas de 6','6 linhas de 3','1 linha de 18','18 linhas'],ok:0,why:'O de fora faz as linhas (3), o de dentro faz as estrelas de cada linha (6).'},
 {q:'Que desenho sai?',code:'for i in range(1, 4):\n    print("*" * i)',opts:['Um quadrado de 3 por 3','Escadinha crescente: 1, 2 e 3 estrelas','Escadinha que diminui: 3, 2 e 1','Uma estrela só'],ok:1,why:'Linha 1: uma estrela, linha 2: duas, linha 3: três. Um triângulo!'},
 {q:'Que desenho sai?',code:'for i in range(3, 0, -1):\n    print("*" * i)',opts:['Escadinha crescente: 1, 2 e 3','Escadinha que diminui: 3, 2 e 1','Um quadrado de 3 por 3','Nada'],ok:1,why:'O range desce: 3, 2, 1. Triângulo de cabeça para baixo.'},
 {q:'Qual o último par mostrado?',code:'for i in range(2):\n    for j in range(3):\n        print(i, j)',opts:['2 3','1 2','3 2','0 0'],ok:1,why:'i vai até 1 e j vai até 2. O último é 1 2.'},
 {q:'Quantas vezes o "oi" aparece?',code:'for i in range(3):\n    print("oi")\n    for j in range(2):\n        print("tchau")',opts:['3','6','9','2'],ok:0,why:'O "oi" está no laço de fora: roda 3 vezes. O "tchau" roda 6.'},
 {q:'Sem o print() vazio, o que acontece?',code:'for i in range(2):\n    for j in range(3):\n        print("*", end="")',opts:['Duas linhas de 3','Uma linha só com 6 estrelas','Dá erro','Nada aparece'],ok:1,why:'Sem o print() que quebra a linha, todas as estrelas ficam grudadas: ******.'},
 {q:'O j recomeça do zero a cada volta do i?',opts:['Sim','Não','Só às vezes','Depende do print'],ok:0,why:'Sim! O laço de dentro começa do zero toda vez que o de fora dá uma volta.'},
 {q:'Por que a tela é desenhada com laços aninhados?',opts:['Porque é redonda','Porque é uma grade de linhas e colunas de pixels','Porque usa Python','Não é'],ok:1,why:'Linhas × colunas: o computador percorre cada pixel com um laço dentro do outro.'}
],{time:30});

const TB=['for n in range(1, 3):','    print(f"Tabuada do {n}:")','    for i in range(1, 3):','        print(f"{n} x {i} = {n * i}")'];
tracer({id:'tabs',code:()=>TB,trace:()=>autoTrace(TB,[],[
 ['Laço de fora: as tabuadas. n vale 1.','think'],'Um título para a tabuada do 1.',
 ['Laço de dentro: i vale 1.','think'],'1 x 1 = 1.',
 ['i vale 2.','think'],'1 x 2 = 2.',
 ['Fim da tabuada do 1.','think'],
 ['n vale 2!','think'],'Título da tabuada do 2.',
 ['E o i recomeça do 1.','think'],'2 x 1 = 2.',
 ['i vale 2.','think'],'2 x 2 = 4.',
 ['Fim da tabuada do 2.','think'],
 ['Fim das tabuadas. Se os dois ranges fossem range(1, 11), seriam as dez tabuadas completas, em quatro linhas de código!','happy']])});

const RE=['alt = int(input("Altura: "))','larg = int(input("Largura: "))','for i in range(alt):','    for j in range(larg):','        print("#", end="")','    print()'];
tracer({id:'ret',code:()=>RE,trace:()=>autoTrace(RE,['2','3'],[
 'A pessoa escolhe a altura: 2 linhas.',
 'E a largura: 3 colunas.',
 ['Linha 0.','think'],
 ['Coluna 0.','think'],'#',['Coluna 1.','think'],'#',['Coluna 2.','think'],'#',
 ['Fim da linha.','think'],'Quebra a linha.',
 ['Linha 1.','think'],
 ['Coluna 0 de novo.','think'],'#',['Coluna 1.','think'],'#',['Coluna 2.','think'],'#',
 ['Fim da linha.','think'],'Quebra a linha.',
 ['Um retângulo 2 por 3, do tamanho que a pessoa pediu.','happy']])});
