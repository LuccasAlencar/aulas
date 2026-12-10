/* ===== semana 10, aula 4 ===== */
const DS=['nome = "Léo"','lanche = 5','if lanche == 1:','    preco = 12.00','elif lanche == 2:','    preco = 9.50','else:','    preco = 0','if preco == 0:','    print(f"{nome}, esse lanche não existe!")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'O cliente é o Léo.',
 'Ele pediu o lanche 5. Será que existe?',
 ['É o lanche 1? False.','think'],
 ['É o 2? False também.','think'],
 ['Nenhum degrau deu True. Sobrou o else.','confused'],
 ['O preço vira 0, uma marca de "não achei".','think'],
 ['Agora o programa pergunta: o preço é 0? True!','think'],
 ['Em vez de quebrar, avisa com educação. Esse truque do preço 0 é o que separa o caminho do erro do caminho do recibo.','happy']])});
