/* ===== semana 13, aula 4 ===== */
const DS=['dias = 0','d = 1','while d <= 4:','    t = float(input("Temperatura: "))','    if t >= 30:','        dias = dias + 1','    d = d + 1','print("Dias de calor:", dias)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,['28','33','31','25'],[
 'Um contador de dias de calor, começando em 0.',
 'E o contador dos dias da semana: dia 1.',
 ['Dia 1 <= 4? True.','think'],'Dia 1: 28 graus.',['28 >= 30? False. Não conta.','think'],'Vai para o dia 2.',
 ['2 <= 4? True.','think'],'Dia 2: 33 graus.',['33 >= 30? True!','think'],['Um dia de calor.','happy'],'Dia 3.',
 ['3 <= 4? True.','think'],'Dia 3: 31 graus.',['31 >= 30? True!','think'],['Dois dias de calor.','happy'],'Dia 4.',
 ['4 <= 4? True.','think'],'Dia 4: 25 graus.',['25 >= 30? False.','think'],'Dia 5.',
 ['5 <= 4? False: acabou a semana.','think'],
 ['Dois dias de calor. Repara: o laço tem um contador de voltas (d) e um contador com condição (dias).','happy']])});
