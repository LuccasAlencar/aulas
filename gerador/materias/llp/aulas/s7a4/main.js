/* ===== semana 7, aula 4 ===== */
const DS=['temp = 32','if temp >= 30:','    print("Que calor!")','if temp < 15:','    print("Que frio!")','if temp > 20 and temp < 35:','    print("Dia de praia")','print("Previsão encerrada")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Hoje está fazendo 32 graus.',
 ['Primeiro if: 32 >= 30? True!','think'],
 ['Entra no bloco: que calor!','happy'],
 ['Segundo if: 32 < 15? False. O Algo pula o bloco dele...','think'],
 ['...e vai direto para o terceiro: 32 > 20 é True, 32 < 35 é True. True and True!','think'],
 ['Dia de praia! Repara que cada if é uma pergunta separada: mais de um pode rodar.','happy'],
 ['E a última linha, sem recuo, roda sempre.','happy']])});
