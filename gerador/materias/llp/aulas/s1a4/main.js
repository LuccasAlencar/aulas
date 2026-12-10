/* ===== aula 4: quiz diagnóstico ===== */
quiz('diag',[
 {q:'Qual número vem depois nessa sequência?',code:'2, 4, 8, 16, ?',opts:['18','24','32','20'],ok:2,why:'Cada número é o dobro do anterior: 16 × 2 = 32.'},
 {q:'Quanto é 7 × 8?',opts:['54','56','63','48'],ok:1,why:'7 × 8 = 56. Tabuada vai aparecer bastante nos nossos programas!'},
 {q:'Para fazer um sanduíche, qual passo vem primeiro?',opts:['Passar a manteiga','Pegar o pão','Comer','Fechar o sanduíche'],ok:1,why:'Sem pão não tem como passar manteiga. A ordem dos passos importa, e muito.'},
 {q:'Se hoje é sexta-feira, que dia vai ser daqui a 3 dias?',opts:['Domingo','Segunda-feira','Terça-feira','Sábado'],ok:1,why:'Sexta, mais um é sábado, mais um é domingo, mais um é segunda.'},
 {q:'Quanto é 25% de 80?',opts:['20','25','40','8'],ok:0,why:'25% é a quarta parte. 80 dividido por 4 dá 20.'},
 {q:'Todo pinguim é uma ave. O Algo é um pinguim. Então...',opts:['O Algo é uma ave','Toda ave é pinguim','O Algo não é ave','Não dá para saber'],ok:0,why:'Se todo pinguim é ave e o Algo é pinguim, ele só pode ser ave. Mas cuidado: nem toda ave é pinguim!'},
 {q:'Qual desses números é o maior?',opts:['0,5','0,25','0,75','0,125'],ok:2,why:'0,75 é o mesmo que três quartos, mais do que a metade (0,5).'},
 {q:'17 dividido por 5 dá 3. Quanto sobra?',opts:['1','2','3','4'],ok:1,why:'5 × 3 = 15, e de 15 até 17 sobram 2. Esse "resto" vai ser muito útil em programação.'},
 {q:'"Está chovendo E eu tenho guarda-chuva." Se está chovendo, mas eu esqueci o guarda-chuva, essa frase é...',opts:['Verdadeira','Falsa'],ok:1,why:'Com o E, as duas partes precisam ser verdade. Uma falhou, a frase toda fica falsa.'},
 {q:'Qual figura vem depois?',code:'Algo, Algo, Bola, Algo, Algo, Bola, Algo, ?',opts:['Algo','Bola'],ok:0,why:'O padrão é "Algo, Algo, Bola". Depois de um Algo, vem outro Algo.'},
 {q:'Quanto é 2 + 3 × 4?',opts:['20','14','24','9'],ok:1,why:'A multiplicação vem antes: 3 × 4 = 12, e 12 + 2 = 14. O Python segue essa mesma regra.'},
 {q:'Qual é a média de 6, 8 e 10?',opts:['7','8','9','24'],ok:1,why:'Soma tudo (24) e divide pela quantidade (3): dá 8.'}
],{time:60});
H.pos={render(n){setPose($('#pos-algo'),n>=1?'happy':'think')}};
H.tarefa={render(n){setPose($('#tarefa-algo'),n>=2?'happy':'neutral')}};
