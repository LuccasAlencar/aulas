/* ===== semana 18, aula 4 ===== */
const DS=['nomes = ["Ana", "Bia", "Caio"]','faltas = [2, 7, 3]','for i in range(len(nomes)):','    if faltas[i] > 5:','        print(nomes[i], "precisa de atenção")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Os alunos...',
 '...e as faltas de cada um, na mesma ordem.',
 ['i vale 0: a Ana.','think'],['2 faltas. Mais que 5? Não.','think'],
 ['i vale 1: a Bia.','think'],['7 faltas! Mais que 5? Sim.','think'],['A Bia aparece no aviso.','confused'],
 ['i vale 2: o Caio.','think'],['3 faltas. Não.','think'],
 ['Fim. Só a Bia precisa de atenção: a coordenação da escola usa exatamente essa lógica.','happy']])});
