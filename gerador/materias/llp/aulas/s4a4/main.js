/* ===== semana 4, aula 4 ===== */
const DS=['ano = int(input("Ano em que você nasceu: "))','idade = 2027 - ano','print("Em 2027 você faz", idade, "anos")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,['2011'],[
 ['Entrada: a pessoa digita 2011, e o int() já transforma em número antes de guardar. Repara que na caixa não tem aspas.','think'],
 'Processamento: 2027 menos 2011. Agora é número com número, então a conta funciona.',
 ['Saída: 16 anos! Testa com o seu ano de nascimento lá no Colab.','happy']])});
