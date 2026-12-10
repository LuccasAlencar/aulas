/* ===== semana 17, aula 4 ===== */
const DS=['nomes = ["Ana", "Bia", "Caio"]','pontos = [40, 75, 60]','i = pontos.index(max(pontos))','print(f"Vencedor: {nomes[i]} com {pontos[i]}")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Duas listas lado a lado: os jogadores...',
 '...e os pontos de cada um, na mesma ordem. pontos[0] é da Ana, pontos[1] da Bia...',
 ['O max() acha o maior: 75. E o index() diz em que posição ele está: 1.','think'],
 ['Com a posição 1, a gente pega o nome na outra lista: Bia! Duas listas "casadas" pelo índice.','happy']])});
