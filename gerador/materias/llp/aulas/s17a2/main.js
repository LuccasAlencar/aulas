/* ===== semana 17, aulas 2 e 3 ===== */
quiz('quiz17',[
 {q:'Qual é o valor de notas[2]?',code:'notas = [6, 8, 10, 7]',opts:['8','10','7','6'],ok:1,why:'Conta os passos: [0] é 6, [1] é 8, [2] é 10.'},
 {q:'E notas[-1]?',code:'notas = [6, 8, 10, 7]',opts:['6','7','Dá erro','-1'],ok:1,why:'O -1 é sempre o último item.'},
 {q:'Qual índice dá erro?',code:'notas = [6, 8, 10, 7]',opts:['notas[0]','notas[3]','notas[4]','notas[-4]'],ok:2,why:'São 4 itens: os índices vão de 0 a 3. O [4] não existe: IndexError.'},
 {q:'Quanto vale len(x)?',code:'x = ["a", "b", "c"]',opts:['2','3','4','"c"'],ok:1,why:'Três itens.'},
 {q:'O que aparece?',code:'x = [1, 2]\nx.append(5)\nprint(x)',opts:['[1, 2]','[5, 1, 2]','[1, 2, 5]','[1, 2, [5]]'],ok:2,why:'O append coloca o item no fim.'},
 {q:'O que aparece?',code:'x = [4, 4, 4]\nx[1] = 9\nprint(x)',opts:['[9, 4, 4]','[4, 9, 4]','[4, 4, 9]','Dá erro'],ok:1,why:'O índice 1 é o segundo item.'},
 {q:'Quanto vale s no fim?',code:'s = 0\nfor n in [3, 4, 5]:\n    s = s + n',opts:['5','12','3','0'],ok:1,why:'3 + 4 + 5 = 12.'},
 {q:'Quantas linhas aparecem?',code:'nomes = ["Ana", "Bia"]\nfor i in range(len(nomes)):\n    print(i, nomes[i])',opts:['1','2','3','Dá erro'],ok:1,why:'len é 2, então range(2): i vale 0 e 1. Mostra "0 Ana" e "1 Bia".'},
 {q:'Por que o índice começa no 0?',opts:['Porque o Python é estranho','Porque o índice é quantos passos andar desde o começo','Porque o 1 já está ocupado','Não começa'],ok:1,why:'O primeiro item está a zero passos do começo da lista na memória.'},
 {q:'O que aparece?',code:'p = [10, 20, 30]\nprint(p[len(p) - 1])',opts:['10','30','Dá erro','3'],ok:1,why:'len(p) - 1 é 2, e p[2] é 30: o último. É o mesmo que p[-1].'}
],{time:30});

const CH=['turma = ["Ana", "Bia", "Caio"]','for i in range(len(turma)):','    print(f"{i + 1}. {turma[i]}")','print("Total:", len(turma), "alunos")'];
tracer({id:'chamada',code:()=>CH,trace:()=>autoTrace(CH,[],[
 'A turma, numa lista.',
 ['len(turma) é 3, então range(3): i vale 0.','think'],'turma[0] é "Ana". E mostra i + 1, porque ninguém é o aluno número zero!',
 ['i vale 1.','think'],'2. Bia.',
 ['i vale 2.','think'],'3. Caio.',
 ['Acabou o range.','think'],
 ['Lista de chamada pronta. Esse é o jeito de percorrer pela <b>posição</b>.','happy']])});

const NT=['notas = []','for b in range(1, 4):','    n = float(input(f"Nota do {b}º bimestre: "))','    notas.append(n)','print(notas)','print(f"Média: {sum(notas) / len(notas):.1f}")'];
tracer({id:'notas',code:()=>NT,trace:()=>autoTrace(NT,['6','7.5','9'],[
 'Começa com uma lista vazia.',
 ['Bimestre 1.','think'],'Nota 6.','Vai para a lista.',
 ['Bimestre 2.','think'],'Nota 7.5.','Entra no fim.',
 ['Bimestre 3.','think'],'Nota 9.','A lista tem 3 notas.',
 ['Fim do laço.','think'],
 'A lista inteira na tela.',
 ['O sum() soma a lista toda de uma vez: um atalho para o acumulador! Média 7.5.','happy']])});
