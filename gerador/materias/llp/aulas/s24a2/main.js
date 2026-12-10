/* ===== semana 24, aulas 2 e 3 ===== */
quiz('quiz24',[
 {q:'Qual o melhor nome para a variável que guarda a idade de um aluno?',opts:['x','idade_aluno','IdadeDoAlunoQueEstudaAqui','i2'],ok:1,why:'Diz o que guarda, em minúsculas com _ e sem exagero.'},
 {q:'Qual o melhor nome para esta função?',code:'def ???(lista):\n    return sum(lista) / len(lista)',opts:['f','lista','calcular_media','Media'],ok:2,why:'Função faz algo, então começa com verbo: calcular_media.'},
 {q:'E para esta?',code:'def ???(n):\n    return n % 2 == 0',opts:['eh_par','par_numero','resto','calcular'],ok:0,why:'Responde sim ou não: eh_par(4) se lê quase como português.'},
 {q:'Qual destes nomes segue o jeito Python (snake_case)?',opts:['precoFinal','PrecoFinal','preco_final','preco-final'],ok:2,why:'Minúsculas com underline. O traço nem é permitido: o Python acha que é uma conta de menos.'},
 {q:'Onde está a repetição?',code:'print("Ana", 7 * 2)\nprint("Beto", 5 * 2)\nprint("Cris", 9 * 2)',opts:['Nos nomes','No * 2 de cada linha','No print','Não tem'],ok:1,why:'A mesma conta aparece três vezes. Cabe uma função dobro ou um laço.'},
 {q:'Qual versão segue o DRY?',opts:['Copiar a conta em cada lugar','Uma função usada em todo lugar','Uma variável com nome curto','Um comentário em cada linha'],ok:1,why:'DRY: a regra mora num lugar só, a função, e todo mundo chama ela.'},
 {q:'O código funciona, mas tem nomes ruins. Qual troca ajuda MAIS?',code:'a = 50\nb = a * 0.9\nprint(b)',opts:['a vira A','b vira preco_com_desconto','print vira mostrar','Nenhuma'],ok:1,why:'Agora qualquer um entende que o 0.9 é um desconto de 10%.'},
 {q:'Mudar os nomes das variáveis muda o resultado do programa?',opts:['Sim, sempre','Não, o computador nem liga para o nome','Só se tiver acento','Só em funções'],ok:1,why:'O nome é para quem lê. Desde que você troque em todos os lugares, o resultado é igual.'}
],{time:30});

const TN=['def calcular_media(nota1, nota2, nota3):','    return (nota1 + nota2 + nota3) / 3','media_ana = calcular_media(7, 5, 9)','media_beto = calcular_media(4, 6, 5)','print("Ana:", media_ana)','print("Beto:", media_beto)'];
tracer({id:'tnotas',code:()=>TN,trace:()=>autoTrace(TN,[],[
 ['Antes era só d = (a + b + c) / 3. Agora o nome da função já explica tudo.','think'],
 ['Chama para a Ana: as notas entram em nota1, nota2 e nota3.','think'],
 ['Devolve 7.0 para media_ana. Lê em voz alta: dá para entender sem ninguém explicar!','happy'],
 ['A mesma regra para o Beto, sem copiar a conta.','think'],
 'Devolve 5.0.',
 'Ana: 7.0.',
 ['Beto: 5.0. Mesmo resultado que o código bagunçado, só que agora qualquer um entende.','happy']])});

const TA=['def area_retangulo(largura, comprimento):','    return largura * comprimento','print("Sala:", area_retangulo(3, 4))','print("Cozinha:", area_retangulo(5, 2))'];
tracer({id:'tarea',code:()=>TA,trace:()=>autoTrace(TA,[],[
 ['Antes eram x, y e z, cada um com uma conta. Agora a conta tem nome.','think'],
 ['Sala: largura 3, comprimento 4.','think'],
 ['Devolve 12 e mostra.','happy'],
 ['Cozinha: 5 e 2.','think'],
 ['Devolve 10. Se um dia o cômodo for redondo, a gente cria area_circulo e pronto.','happy']])});
