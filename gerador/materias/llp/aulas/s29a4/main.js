/* ===== semana 29, aula 4 ===== */
const PL={'placar.txt':'12\n30\n25\n'};
const DS=['maior = 0','with open("placar.txt") as arq:','    for linha in arq:','        pontos = int(linha)','        if pontos > maior:','            maior = pontos','print("Recorde:", maior)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Começa com recorde zero.',
 ['Abre o placar do jogo para ler.','think'],
 ['Primeira linha: "12\\n". Ainda é texto!','think'],
 ['int transforma o texto em número: 12.','think'],
 ['12 é maior que 0? É!','happy'],
 'Novo recorde: 12.',
 ['Segunda linha: "30\\n".','think'],
 'Vira o número 30.',
 ['30 é maior que 12? É!','happy'],
 'Novo recorde: 30.',
 ['Terceira linha: "25\\n".','think'],
 'Vira 25.',
 ['25 é maior que 30? Não. O recorde fica.','think'],
 ['Acabou o arquivo.','think'],
 ['Recorde: 30. Sem o int, ele compararia textos e podia errar!','happy']],PL)});
