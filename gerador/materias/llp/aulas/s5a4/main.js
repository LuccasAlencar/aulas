/* ===== semana 5, aula 4 ===== */
const DS=['reais = 100','cotacao = 5.4','dolares = reais / cotacao','print("Câmbio", "Algo", sep=" | ")','print(f"R$ {reais:.2f} vira US$ {dolares:.2f}")','print(round(dolares))'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Você tem 100 reais para levar de viagem.',
 'E o dólar está custando 5 reais e 40 centavos.',
 ['Quantos dólares dá? Repara na memória: quanta casa decimal!','think'],
 ['O sep troca o espaço por " | ". Acertou essa?','think'],
 ['Agora o f-string com :.2f nos dois valores. Viu como fica fácil de ler?','happy'],
 ['E o round sem número de casas arredonda para inteiro: 19 dólares, mais ou menos.','happy']])});
