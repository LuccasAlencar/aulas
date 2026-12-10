/* ===== semana 27, aula 4 ===== */
const DS=['nome = "  Ana Maria SOUZA "','partes = nome.strip().lower().split()','usuario = partes[0] + "." + partes[-1]','print(usuario)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 ['Um nome digitado com espaços sobrando e maiúsculas misturadas.','think'],
 ['Três métodos em fila: strip tira os espaços, lower deixa minúsculo e split quebra em palavras.','think'],
 ['A primeira palavra, um ponto e a última: partes[-1] é sempre o último sobrenome.','happy'],
 ['ana.souza! É assim que muitos sistemas de escola criam o seu login.','happy']])});
