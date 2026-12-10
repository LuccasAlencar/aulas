/* ===== semana 24, aula 4 ===== */
const DS=['def calcular_pontos(vitorias, empates):','    return vitorias * 3 + empates','pontos_gelo = calcular_pontos(4, 1)','pontos_foca = calcular_pontos(3, 3)','if pontos_gelo > pontos_foca:','    print("Gelo campeão com", pontos_gelo)','else:','    print("Foca campeã com", pontos_foca)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 ['Vitória vale 3, empate vale 1. A regra mora numa função só.','think'],
 ['O time Gelo: 4 vitórias e 1 empate.','think'],
 ['4 × 3 + 1 = 13 pontos.','happy'],
 ['O time Foca: 3 vitórias e 3 empates.','think'],
 ['3 × 3 + 3 = 12 pontos.','think'],
 ['13 > 12?','think'],
 ['Gelo campeão com 13! Repara como dá para ler o código quase como uma frase.','happy']])});
