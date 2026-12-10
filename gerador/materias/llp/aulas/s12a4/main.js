/* ===== semana 12, aula 4 ===== */
const DS=['dia = 1','metros = 0','while dia <= 3:','    metros = metros + 50 * dia','    dia = dia + 1','print(f"Total: {metros} metros")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'O Algo está treinando natação. Começa no dia 1.',
 'E ainda não nadou nada.',
 ['Dia 1 <= 3? True.','think'],
 'No dia 1 ele nada 50 vezes 1: 50 metros.',
 'Passa para o dia 2.',
 ['2 <= 3? True.','think'],
 'No dia 2, 50 vezes 2: mais 100 metros. Total: 150.',
 'Dia 3.',
 ['3 <= 3? True.','think'],
 'Mais 150 metros! Total: 300.',
 'Dia 4.',
 ['4 <= 3? False: fim do treino.','think'],
 ['300 metros em três dias. Acertou de cabeça?','happy']])});
