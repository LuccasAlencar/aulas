/* ===== semana 3, aulas 2 e 3 ===== */
quiz('quiz3',[
 {q:'Qual é o tipo deste valor?',code:'27',opts:['int','float','str','bool'],ok:0,why:'Número inteiro, sem vírgula e sem aspas: int.'},
 {q:'E deste aqui?',code:'9.5',opts:['int','float','str','bool'],ok:1,why:'Tem casa decimal, então é float. E lembra: no Python é ponto, não vírgula!'},
 {q:'E este?',code:'"Algo"',opts:['int','float','str','bool'],ok:2,why:'Está entre aspas, então é texto: str.'},
 {q:'Pegadinha: qual é o tipo deste valor?',code:'"3.14"',opts:['int','float','str','bool'],ok:2,why:'Parece número, mas as aspas transformam tudo em texto. É str!'},
 {q:'Qual destes valores é do tipo bool?',opts:['"True"','True','1','"Sim"'],ok:1,why:'True sem aspas é bool. Com aspas, vira texto.'},
 {q:'Qual destes nomes de variável é válido?',opts:['1lugar','nome aluno','nome_aluno','nome-aluno'],ok:2,why:'O sublinhado pode. Começar com número, ter espaço ou ter hífen não pode.'},
 {q:'O que este programa mostra na tela?',code:'x = 10\nx = 20\nprint(x)',opts:['10','20','10 20','x'],ok:1,why:'A caixa x recebeu 10, mas depois recebeu 20. O valor antigo foi embora, então aparece 20.'},
 {q:'E este, o que mostra?',code:'a = 5\nb = a + 3\nprint(b)',opts:['a + 3','5','8','b'],ok:2,why:'O Python pega o 5 da caixa a, soma 3 e guarda 8 na caixa b.'},
 {q:'Quantos bits cabem em um byte?',opts:['2','4','8','16'],ok:2,why:'Oito bits formam um byte, igual às oito lâmpadas da aula passada.'},
 {q:'O que acontece com a memória RAM quando o computador desliga?',opts:['Guarda tudo para sempre','Apaga tudo','Envia para a internet','Vira um arquivo'],ok:1,why:'A RAM só guarda enquanto tem energia. Para guardar de verdade, o programa salva no armazenamento.'}
],{time:30});

const FI=['nome = "Algo"','idade = 3','altura = 0.75','gosta_de_peixe = True','print("Nome:", nome)','print("Idade:", idade)','print("Altura:", altura)'];
tracer({id:'ficha',code:()=>FI,trace:()=>autoTrace(FI,[],[
 'Primeira caixa: <b>nome</b>, guardando um texto. Por isso as aspas.',
 'Segunda caixa: <b>idade</b>, um número inteiro. O Algo é um pinguim jovem!',
 'Terceira: <b>altura</b>, com ponto no lugar da vírgula. Isso é um float.',
 ['E uma caixa bool: o Algo gosta de peixe? True! Repara no nome com sublinhado no meio.','happy'],
 ['Agora o print. O texto entre aspas aparece igualzinho, e depois da vírgula vem o que está <b>dentro</b> da caixa nome.','think'],
 'Mesma ideia para a idade...',
 ['...e para a altura. Pronto: a ficha está na tela. Agora imagina a sua!','happy']])});

const CO=['preco = 4.5','quantidade = 3','total = preco * quantidade','print("Total a pagar:", total)'];
tracer({id:'contas',code:()=>CO,trace:()=>autoTrace(CO,[],[
 'O salgado custa 4 reais e 50 centavos. A caixa <b>preco</b> guarda 4.5, sem o R$ e com ponto.',
 'Você vai levar 3. A caixa <b>quantidade</b> guarda 3.',
 ['Aqui está o truque: o Python abre as duas caixas, multiplica 4.5 por 3 e guarda o resultado numa caixa nova, a <b>total</b>.','think'],
 ['E mostra o total. Se o preço mudar amanhã, você só troca a primeira linha e o resto se ajusta sozinho!','happy']])});
