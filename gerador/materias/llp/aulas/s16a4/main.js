/* ===== semana 16, aula 4 ===== */
const DS=['times = ["Gelo", "Peixe", "Foca"]','jogos = 0','for casa in times:','    for fora in times:','        if casa != fora:','            jogos = jogos + 1','print("Total de jogos:", jogos)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Três times num campeonato de ida e volta. Todo mundo joga em casa contra todo mundo.',
 'Contador de jogos.',
 ['Time da casa: Gelo.','think'],
 ['Visitante: Gelo.','think'],['Um time não joga contra ele mesmo! Pula.','think'],
 ['Visitante: Peixe.','think'],['Times diferentes?','think'],['Jogo 1: Gelo × Peixe.','happy'],
 ['Visitante: Foca.','think'],['Diferentes.','think'],['Jogo 2.','happy'],
 ['Acabaram os visitantes.','think'],
 ['Casa: Peixe.','think'],
 ['Visitante: Gelo.','think'],['Diferentes.','think'],['Jogo 3.','happy'],
 ['Visitante: Peixe.','think'],['O mesmo time. Pula.','think'],
 ['Visitante: Foca.','think'],['Diferentes.','think'],['Jogo 4.','happy'],
 ['Fim dos visitantes.','think'],
 ['Casa: Foca.','think'],
 ['Visitante: Gelo.','think'],['Diferentes.','think'],['Jogo 5.','happy'],
 ['Visitante: Peixe.','think'],['Diferentes.','think'],['Jogo 6.','happy'],
 ['Visitante: Foca.','think'],['O mesmo. Pula.','think'],
 ['Fim dos visitantes.','think'],
 ['Fim dos times da casa.','think'],
 ['6 jogos: 3 × 3 combinações, menos as 3 em que o time enfrentaria ele mesmo. É assim que a tabela do Brasileirão é montada!','happy']])});
