/* ===== semana 5, aulas 2 e 3 ===== */
quiz('quiz5',[
 {q:'O que aparece na tela?',code:'nome = "Algo"\nprint(f"Oi, {nome}!")',opts:['Oi, {nome}!','Oi, Algo!','Oi, nome!','Oi, "Algo"!'],ok:1,why:'No f-string, o {nome} é trocado pelo valor da caixa: Algo.'},
 {q:'E aqui, sem o f?',code:'nome = "Algo"\nprint("Oi, {nome}!")',opts:['Oi, {nome}!','Oi, Algo!','Oi, nome!','Dá erro'],ok:0,why:'Esqueceu o f, as chaves viram texto comum. Pegadinha clássica!'},
 {q:'O que aparece?',code:'preco = 3\nprint(f"R$ {preco:.2f}")',opts:['R$ 3','R$ 3.0','R$ 3.00','R$ 3,00'],ok:2,why:':.2f mostra sempre duas casas depois do ponto.'},
 {q:'E este?',code:'print(round(4.567, 1))',opts:['4.5','4.6','4.57','5'],ok:1,why:'Uma casa decimal: 4.567 fica mais perto de 4.6.'},
 {q:'O que o print mostra?',code:'print("A", "B", "C", sep="")',opts:['A B C','ABC','A,B,C','"A""B""C"'],ok:1,why:'O sep vazio tira os espaços: fica tudo grudado.'},
 {q:'Quantas linhas aparecem na tela?',code:'print("Olá", end=" ")\nprint("mundo")',opts:['1 linha','2 linhas','3 linhas','Nenhuma'],ok:0,why:'O end=" " trocou a quebra de linha por um espaço: "Olá mundo" numa linha só.'},
 {q:'O que aparece?',code:'x = 10\ny = 4\nprint(f"{x} / {y} = {x / y}")',opts:['x / y = 2.5','10 / 4 = 2.5','10 / 4 = 2','2.5'],ok:1,why:'Cada chave vira o valor: 10, 4 e o resultado da conta, 2.5.'},
 {q:'O que aparece?',code:'media = 6.75\nprint(f"Média: {media:.1f}")',opts:['Média: 6.75','Média: 6.7','Média: 6.8','Média: 7'],ok:2,why:'Com uma casa, 6.75 arredonda para 6.8.'},
 {q:'Por que o comando de mostrar se chama print?',opts:['Porque é curto','Porque os primeiros computadores imprimiam a saída em papel','Porque foi inventado por um Mr. Print','Porque mostra fotos'],ok:1,why:'Antes das telas, a saída saía impressa num teletipo. O nome ficou!'},
 {q:'Qual linha mostra "Total: R$ 12.50"?',code:'total = 12.5',opts:['print("Total: R$ {total:.2f}")','print(f"Total: R$ {total:.2f}")','print(f"Total: R$ total:.2f")','print(f"Total: R$ {total}")'],ok:1,why:'Precisa do f antes das aspas, das chaves e do :.2f para as duas casas.'}
],{time:30});

const TR=['compra = float(input("Valor da compra: "))','pago = float(input("Valor pago: "))','troco = pago - compra','print(f"Troco: R$ {troco:.2f}")'];
tracer({id:'troco',code:()=>TR,trace:()=>autoTrace(TR,['7.5','10'],[
 'Entrada: a compra deu R$ 7,50. A pessoa digita 7.5, com ponto.',
 'Entrada: ela pagou com uma nota de 10.',
 ['Processamento: o que foi pago menos o valor da compra.','think'],
 ['Saída: troco de R$ 2.50, com as duas casas certinhas. Bem melhor que "2.5", né?','happy']])});

const RE=['conta = float(input("Valor da conta: "))','pessoas = int(input("Quantas pessoas? "))','total = conta * 1.10','cada = total / pessoas','print(f"Total com 10%: R$ {total:.2f}")','print(f"Cada um paga: R$ {cada:.2f}")'];
tracer({id:'rest',code:()=>RE,trace:()=>autoTrace(RE,['86','4'],[
 'A pizza deu R$ 86.',
 'E são 4 amigos. Pessoa é número inteiro, então int().',
 ['Multiplicar por 1.10 é o mesmo que somar 10%. Olha o número cheio de casas que apareceu na memória!','think'],
 'Agora divide o total pelos 4.',
 ['Na saída, o :.2f deixa tudo bonitinho...','happy'],
 ['...e cada um sabe exatamente quanto passar no Pix. Programa útil de verdade!','happy']])});
