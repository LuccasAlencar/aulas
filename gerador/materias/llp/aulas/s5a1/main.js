/* ===== semana 5, aula 1 ===== */
const FS=['nome = "Bia"','idade = 15','print("Oi,", nome, "! Você tem", idade, "anos.")','print(f"Oi, {nome}! Você tem {idade} anos.")'];
tracer({id:'fstr',code:()=>FS,trace:()=>autoTrace(FS,[],[
 'Duas caixas: nome e idade.',
 'Uma idade de 15 anos.',
 ['Do jeito antigo, com vírgulas, o print coloca um espaço entre cada pedaço. Olha o espaço sobrando antes da exclamação!','confused'],
 ['Agora com f-string: coloca um <b>f</b> antes das aspas e escreve a frase inteira. Onde tiver <b>{chaves}</b>, o Python troca pelo valor da variável. Ficou perfeito!','happy']])});

const AR=['media = 43 / 6','print(media)','print(round(media, 1))','print(f"Média: {media:.2f}")','preco = 5','print(f"Preço: R$ {preco:.2f}")'];
tracer({id:'arred',code:()=>AR,trace:()=>autoTrace(AR,[],[
 'A média da Bia deu 43 dividido por 6.',
 ['Sem arredondar, aparece esse número enorme.','confused'],
 ['Jeito 1: a função round. O 1 diz quantas casas você quer. Ficou 7.2.','think'],
 ['Jeito 2: dentro do f-string, depois da variável, coloca <b>:.2f</b>. Quer dizer "duas casas depois do ponto". Ficou 7.17.','think'],
 'E para dinheiro? O preço é 5, um número inteiro...',
 ['...mas com :.2f ele aparece como 5.00, igualzinho numa etiqueta de preço.','happy']])});
