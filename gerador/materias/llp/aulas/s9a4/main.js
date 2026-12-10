/* ===== semana 9, aula 4 ===== */
const DS=['total = 120','cidade = "SP"','if cidade == "SP":','    if total >= 100:','        frete = 0','    else:','        frete = 10','else:','    frete = 25','print(f"Frete: R$ {frete}")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'A compra deu R$ 120.',
 'E vai ser entregue em São Paulo.',
 ['Pergunta de fora: a cidade é SP? True. Entra no primeiro nível.','think'],
 ['Pergunta de dentro: o total é pelo menos 100? True!','think'],
 ['Frete grátis! Os dois else são pulados.','happy'],
 ['Fora de tudo, mostra o frete. Se a cidade fosse outra, o frete seria 25, não importa o valor.','happy']])});
