/* ===== semana 30, aula 4 ===== */
const DS=['nomes = ["Ana", "Beto"]','notas = [8, 5]','with open("boletim.csv", "w") as arq:','    arq.write("nome,nota\\n")','    for i in range(2):','        arq.write(f"{nomes[i]},{notas[i]}\\n")','print("CSV pronto!")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Os nomes numa lista.',
 'As notas em outra, na mesma ordem.',
 ['Abre com "w": a planilha nasce vazia.','think'],
 ['Primeiro o cabeçalho, com o nome das colunas.','happy'],
 ['O for anda pelas posições 0 e 1.','think'],
 ['Posição 0: "Ana,8". A f-string junta nome, vírgula e nota.','happy'],
 ['Posição 1.','think'],
 '"Beto,5" entra embaixo.',
 ['Acabou o range. O with fecha o arquivo.','think'],
 ['Pronto! Esse boletim.csv abre direto no Google Planilhas.','happy']],{})});
