/* ===== semana 27, aulas 2 e 3 ===== */
quiz('quiz27',[
 {q:'Qual o resultado?',code:'print("pinguim".upper())',opts:['pinguim','PINGUIM','Pinguim','Erro'],ok:1,why:'upper() deixa tudo maiúsculo.'},
 {q:'Qual o resultado?',code:'print("  oi  ".strip() + "!")',opts:['  oi  !','oi!','oi  !','  oi!'],ok:1,why:'strip() tira os espaços das duas pontas.'},
 {q:'Qual o resultado?',code:'print("banana".count("a"))',opts:['1','2','3','6'],ok:2,why:'b-A-n-A-n-A: três letras a.'},
 {q:'Qual o resultado?',code:'print("gelo".find("l"), "gelo".find("x"))',opts:['2 -1','3 0','2 0','1 -1'],ok:0,why:'g=0, e=1, l=2. E quando não acha, o find devolve -1.'},
 {q:'Qual o resultado?',code:'print("o algo ama".split())',opts:["['o algo ama']","['o', 'algo', 'ama']","['o','a','l','g','o']",'3'],ok:1,why:'split() quebra nos espaços e devolve uma lista de palavras.'},
 {q:'O que aparece?',code:'nome = "ana"\nnome.title()\nprint(nome)',opts:['Ana','ana','ANA','Erro'],ok:1,why:'Ninguém guardou o resultado! A string é imutável: nome continua "ana".'},
 {q:'Qual o resultado?',code:'print("ana souza".title())',opts:['Ana souza','ANA SOUZA','Ana Souza','ana Souza'],ok:2,why:'title() põe maiúscula no começo de cada palavra.'},
 {q:'Qual o resultado?',code:'print("jogo chato".replace("chato", "legal"))',opts:['jogo chato','jogo legal','legal chato','chato legal'],ok:1,why:'replace troca um pedaço por outro e devolve um texto novo.'}
],{time:30});

const TV=['def contar_vogais(texto):','    c = 0','    for letra in texto.lower():','        if letra in "aeiou":','            c = c + 1','    return c','print(contar_vogais("Oi"))'];
tracer({id:'tvogais',code:()=>TV,trace:()=>autoTrace(TV,[],[
 ['Uma função que conta vogais.','think'],
 ['Chama com "Oi", que começa com maiúscula.','think'],
 'O contador começa em 0.',
 ['O lower() transforma "Oi" em "oi" antes do for. Primeira letra: "o".','think'],
 ['"o" está em "aeiou"? Sim!','happy'],
 'Conta 1.',
 ['Letra "i".','think'],
 ['Vogal também!','happy'],
 'Conta 2.',
 ['Fim do texto.','think'],
 ['Devolve 2. Sem o lower(), o "O" maiúsculo ficaria de fora!','happy']])});

const TF=['mensagem = "que jogo chato, muito chato"','limpa = mensagem.replace("chato", "***")','print(limpa)','print("Trocas:", mensagem.count("chato"))'];
tracer({id:'tfiltro',code:()=>TF,trace:()=>autoTrace(TF,[],[
 'Uma mensagem no chat do jogo.',
 ['O replace troca todas as vezes que "chato" aparece. E cria um texto novo, o limpa.','think'],
 'Mostra a mensagem filtrada.',
 ['A mensagem original não mudou, então o count ainda acha 2 palavras trocadas. É assim que os jogos online filtram o chat!','happy']])});
