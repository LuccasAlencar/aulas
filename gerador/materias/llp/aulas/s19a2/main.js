/* ===== semana 19, aulas 2 e 3 ===== */
const MZ='m = [[4, 7, 1],\n     [9, 2, 8]]';
quiz('quiz19',[
 {q:'Qual elemento está em m[1][2]?',code:MZ,opts:['7','8','2','1'],ok:1,why:'Linha 1 é [9, 2, 8]. Coluna 2 dessa linha: 8.'},
 {q:'E em m[0][0]?',code:MZ,opts:['4','9','0','1'],ok:0,why:'Primeira linha, primeira coluna: 4.'},
 {q:'O que é m[1]?',code:MZ,opts:['7','[7, 2]','[9, 2, 8]','Dá erro'],ok:2,why:'Com um índice só, vem a linha inteira.'},
 {q:'Qual a soma da linha 0?',code:MZ,opts:['12','19','13','11'],ok:0,why:'4 + 7 + 1 = 12.'},
 {q:'Qual a soma da coluna 1?',code:MZ,opts:['9','16','19','12'],ok:0,why:'Coluna 1: o 7 da linha 0 e o 2 da linha 1. 7 + 2 = 9.'},
 {q:'Quanto vale len(m)?',code:MZ,opts:['6','3','2','1'],ok:2,why:'len de uma matriz conta as linhas: 2.'},
 {q:'Quanto vale len(m[0])?',code:MZ,opts:['2','3','6','4'],ok:1,why:'A linha 0 tem 3 itens: são as colunas.'},
 {q:'Qual destes dá erro?',code:MZ,opts:['m[1][0]','m[0][2]','m[2][0]','m[-1][-1]'],ok:2,why:'Só existem as linhas 0 e 1. m[2] não existe: IndexError.'},
 {q:'Quantas vezes o print roda?',code:'for linha in m:\n    for x in linha:\n        print(x)',opts:['2','3','6','5'],ok:2,why:'2 linhas × 3 colunas = 6 valores.'},
 {q:'Como se chamava a primeira planilha eletrônica, de 1979?',opts:['Excel','VisiCalc','Google Planilhas','Lotus'],ok:1,why:'O VisiCalc, para o Apple II. O Excel veio anos depois.'}
],{time:30});

const VD=['nomes = ["Ana", "Beto", "Cris"]','vendas = [[12, 15, 9], [8, 20, 14], [17, 11, 13]]','for i in range(3):','    total = sum(vendas[i])','    print(f"{nomes[i]}: {total} sorvetes")'];
tracer({id:'vend',code:()=>VD,trace:()=>autoTrace(VD,[],[
 'Os vendedores.',
 'A planilha: uma linha por vendedor, uma coluna por mês.',
 ['i vale 0: a Ana.','think'],['vendas[0] é a linha dela, [12, 15, 9]. Soma: 36.','think'],'Ana: 36.',
 ['i vale 1: o Beto.','think'],['[8, 20, 14]: 42.','think'],'Beto: 42.',
 ['i vale 2: a Cris.','think'],['[17, 11, 13]: 41.','think'],'Cris: 41.',
 ['Parte 1 pronta: o total de cada linha.','happy']])});

const CP=['nomes = ["Ana", "Beto", "Cris"]','vendas = [[12, 15, 9], [8, 20, 14], [17, 11, 13]]','totais = []','for linha in vendas:','    totais.append(sum(linha))','i = totais.index(max(totais))','print(f"Campeão: {nomes[i]} com {totais[i]}")'];
tracer({id:'campeao',code:()=>CP,trace:()=>autoTrace(CP,[],[
 'Os vendedores.',
 'A planilha.',
 'Uma lista vazia para guardar o total de cada um.',
 ['Linha da Ana.','think'],'Guarda 36.',
 ['Linha do Beto.','think'],'Guarda 42.',
 ['Linha da Cris.','think'],'Guarda 41.',
 ['Fim das linhas: totais = [36, 42, 41].','think'],
 ['O maior é 42, que está na posição 1.','think'],
 ['nomes[1] é o Beto! A matriz virou uma lista de totais, e a lista virou uma resposta.','happy']])});
