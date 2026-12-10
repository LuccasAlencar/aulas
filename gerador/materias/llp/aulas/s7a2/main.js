/* ===== semana 7, aulas 2 e 3 ===== */
const RN=['Roda','Não roda'];
quiz('quiz7',[
 {q:'A linha do print roda?',code:'x = 10\nif x > 5:\n    print("Grande!")',opts:RN,ok:0,why:'10 > 5 é True, então o bloco recuado roda.'},
 {q:'E agora, roda?',code:'x = 3\nif x > 5:\n    print("Grande!")',opts:RN,ok:1,why:'3 > 5 é False. O Algo pula o bloco.'},
 {q:'O que aparece na tela?',code:'nota = 4\nif nota >= 6:\n    print("Aprovado")\nprint("Fim")',opts:['Aprovado','Fim','Aprovado e Fim','Nada'],ok:1,why:'O if é False, então "Aprovado" não aparece. Mas "Fim" está sem recuo e roda sempre.'},
 {q:'E aqui?',code:'nota = 8\nif nota >= 6:\n    print("Aprovado")\nprint("Fim")',opts:['Aprovado','Fim','Aprovado e Fim','Nada'],ok:2,why:'Agora é True: roda o bloco e depois a linha de fora.'},
 {q:'Quantas linhas aparecem?',code:'idade = 15\nif idade >= 18:\n    print("Pode dirigir")\n    print("Boa viagem")',opts:['0','1','2','3'],ok:0,why:'As duas linhas estão recuadas, dentro do if. Como é False, nenhuma aparece.'},
 {q:'Onde está o erro?',code:'if nota >= 6\n    print("Aprovado")',opts:['Falta o recuo','Faltam os dois-pontos','O >= está errado','Não tem erro'],ok:1,why:'Toda linha de if termina com dois-pontos.'},
 {q:'E neste, qual é o erro?',code:'if nota >= 6:\nprint("Aprovado")',opts:['Falta o recuo','Faltam os dois-pontos','O if está em maiúscula','Não tem erro'],ok:0,why:'A linha de dentro do if precisa de 4 espaços na frente: IndentationError.'},
 {q:'O que tem de errado aqui?',code:'if nota = 10:\n    print("Nota máxima!")',opts:['Falta o recuo','Devia ser ==','Falta o print','Não tem erro'],ok:1,why:'Para perguntar se é igual, são dois iguais: ==.'},
 {q:'O que aparece, se a pessoa digitar 150?',code:'total = float(input())\nif total > 100:\n    total = total - 10\nprint(total)',opts:['150','140.0','10','150.0'],ok:1,why:'150 > 100, então tira 10: fica 140.0 (é float por causa do float()).'},
 {q:'O que aparece?',code:'chuva = True\nif not chuva:\n    print("Praia!")\nprint("Partiu")',opts:['Praia!','Partiu','Praia! e Partiu','Nada'],ok:1,why:'not True é False, então pula a praia. "Partiu" está fora e roda sempre.'}
],{time:30});

const AP=['n1 = float(input("Nota 1: "))','n2 = float(input("Nota 2: "))','media = (n1 + n2) / 2','print(f"Média: {media:.1f}")','if media >= 6:','    print("Aprovado! Parabéns!")','print("Boletim encerrado")'];
tracer({id:'aprov',code:()=>AP,trace:()=>autoTrace(AP,['7','6.5'],[
 'Entrada: a primeira nota, 7.',
 'Segunda nota: 6.5.',
 'Processamento: a média, igual à semana 4.',
 'Saída bonitinha com uma casa decimal, igual à semana 5.',
 ['E agora a novidade: a pergunta do if. 6.75 >= 6? True!','think'],
 ['Então o Algo entra no bloco e comemora.','happy'],
 ['Fora do if, a última linha roda para qualquer média. Repara: a gente juntou tudo que aprendeu no bimestre!','happy']])});

const DE=['total = float(input("Valor da compra: "))','if total > 100:','    total = total * 0.9','    print("Ganhou 10% de desconto!")','print(f"Total: R$ {total:.2f}")'];
tracer({id:'desc',code:()=>DE,trace:()=>autoTrace(DE,['130'],[
 'A compra deu R$ 130.',
 ['130 > 100? True! O Algo entra no bloco.','think'],
 ['Multiplicar por 0.9 é tirar 10%. Olha a caixa total mudando de valor!','happy'],
 'E avisa o cliente.',
 ['Fora do if, mostra o total. Se a compra fosse de 80, o if era pulado e o total ficava 80.00. Testa isso no lab!','happy']])});
