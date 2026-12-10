/* ===== semana 19, aula 4 ===== */
const DS=['tab = [["X", "O", "O"], ["O", "X", " "], [" ", " ", "X"]]','marcas = 0','for i in range(3):','    if tab[i][i] == "X":','        marcas = marcas + 1','if marcas == 3:','    print("X venceu na diagonal!")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Um tabuleiro de jogo da velha: uma matriz 3 por 3.',
 'Quantos X tem na diagonal?',
 ['i vale 0: a casa tab[0][0].','think'],['É "X"? Sim!','think'],['1.','happy'],
 ['i vale 1: tab[1][1], o meio.','think'],['"X"!','think'],['2.','happy'],
 ['i vale 2: tab[2][2], o canto de baixo.','think'],['"X"!','think'],['3.','happy'],
 ['Fim da diagonal. Repara: na diagonal, a linha e a coluna são o mesmo número, tab[i][i].','think'],
 ['3 marcas?','think'],
 ['X venceu! Os jogos de tabuleiro do celular conferem a vitória exatamente assim.','happy']])});
