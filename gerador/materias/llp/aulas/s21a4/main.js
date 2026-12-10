/* ===== semana 21, aula 4 ===== */
const DS=['def preco(lanche, qtd):','    if lanche == "x-peixe":','        valor = 12','    else:','        valor = 8','    return valor * qtd','total = preco("x-peixe", 2) + preco("suco", 1)','print("Total: R$", total)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 ['A lanchonete do Algo guardou a receita do preço numa função.','think'],
 ['Primeira chamada: lanche recebe "x-peixe" e qtd recebe 2.','think'],
 ['É x-peixe? É sim!','think'],
 ['valor vale 12.','think'],
 ['O return devolve 12 × 2 = 24. E já vem a segunda chamada: lanche agora é "suco", qtd é 1.','think'],
 ['É x-peixe? Não.','oops'],
 ['Vai para o else.','think'],
 'valor vale 8.',
 ['Devolve 8 × 1 = 8. O total soma as duas respostas: 24 + 8 = 32.','think'],
 ['Total: R$ 32. Uma função, dois pedidos diferentes!','happy']])});
