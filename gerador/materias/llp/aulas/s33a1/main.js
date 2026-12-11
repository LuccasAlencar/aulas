/* ===== semana 33, aula 1 ===== */
const TB=['notas = "9,10,7".split(",")','maior = notas[0]','for n in notas:','    if n > maior:','        maior = n','print("Maior:", maior)'];
tracer({id:'tbug',code:()=>TB,trace:()=>autoTrace(TB,[],[
 ['As notas vieram de um texto, então o split devolve TEXTOS: "9", "10" e "7".','think'],
 'O primeiro vira o maior por enquanto.',
 ['Primeira volta: n é "9".','think'],
 ['"9" > "9"? Não. Normal.','think'],
 ['Segunda volta: n é "10". Esse tem que ganhar!','think'],
 ['"10" > "9"? O Python diz que NÃO! Texto se compara letra por letra, e "1" vem antes de "9".','oops'],
 ['Terceira volta: "7".','think'],
 ['"7" > "9"? Não.','think'],
 ['Acabou a lista.','think'],
 ['Mostra 9 em vez de 10. O conserto: converte antes de comparar, com int(n) ou float(n). Número se compara como número!','happy']])});
