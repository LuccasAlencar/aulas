/* ===== semana 6, aulas 2 e 3 ===== */
const VF=['Verdadeiro (True)','Falso (False)'];
const vf=(code,ok,why)=>({q:'Verdadeiro ou falso?',code,opts:VF,ok,why});
quiz('disputa',[
 vf('10 > 3',0,'10 é maior que 3. True!'),
 vf('5 == 5.0',0,'Para o Python, 5 e 5.0 valem a mesma coisa. True.'),
 vf('7 != 7',1,'7 é igual a 7, então "diferente" dá False.'),
 vf('18 >= 18',0,'Maior OU igual: como é igual, dá True.'),
 vf('"Algo" == "algo"',1,'Maiúscula e minúscula fazem diferença. False.'),
 vf('3 > 2 and 2 > 5',1,'A primeira é True, mas a segunda é False. Com and, basta uma falsa: False.'),
 vf('3 > 2 or 2 > 5',0,'Com or, basta uma verdadeira: True.'),
 vf('not 4 < 2',0,'4 < 2 é False. O not inverte: True.'),
 vf('idade = 15\nidade >= 12 and idade <= 17',0,'15 está entre 12 e 17. As duas partes são True, então True.'),
 vf('nota = 4.5\nnota >= 5 or nota == 4.5',0,'A primeira parte é False, mas a segunda é True. Com or: True.'),
 vf('x = 9\nx % 2 == 0',1,'9 dividido por 2 sobra 1, não zero. Então não é par: False.'),
 vf('chuva = False\nsol = True\nnot chuva and sol',0,'not False é True. True and True: True. Dia de praia!')
],{time:20,teams:['Time A','Time B']});

const FX=['nota = float(input("Nota: "))','valida = nota >= 0 and nota <= 10','print("Nota válida?", valida)'];
tracer({id:'faixa',code:()=>FX,trace:()=>autoTrace(FX,['11.5'],[
 'Alguém digitou 11.5. Ops, será que pode?',
 ['O Python resolve as duas partes: 11.5 >= 0 dá True. 11.5 <= 10 dá False. True <b>and</b> False...','think'],
 ['...dá False! Nota maior que 10 não existe. O and serve para conferir se o valor está <b>entre</b> dois limites.','happy']])});

const LG=['usuario = input("Usuário: ")','senha = input("Senha: ")','ok = usuario == "algo" and senha == "peixe123"','print("Acesso liberado?", ok)'];
tracer({id:'login',code:()=>LG,trace:()=>autoTrace(LG,['algo','peixe321'],[
 'A pessoa digita o usuário: algo. Certinho.',
 ['E a senha... peixe321. Hmm, repara bem.','think'],
 ['O usuário bate: True. A senha não bate, os números estão trocados: False. True and False...','confused'],
 ['...acesso negado! É assim, com and, que todo login do mundo funciona por dentro.','happy']])});
