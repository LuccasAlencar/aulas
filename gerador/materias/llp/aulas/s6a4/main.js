/* ===== semana 6, aula 4 ===== */
const DS=['a = 8','b = 3','print(a > b and b > 0)','print(a < b or a == 8)','print(not (a % 2 == 0))','print(a > 5 and b > 5 or a == 8)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'a vale 8.',
 'b vale 3.',
 ['8 > 3 é True e 3 > 0 é True. True and True: True!','happy'],
 ['8 < 3 é False, mas 8 == 8 é True. Com or, basta um: True.','think'],
 ['8 é par, então a parte de dentro dá True. O not inverte: False.','think'],
 ['Essa é difícil! O and vem antes do or: a > 5 and b > 5 dá True and False, que é False. Depois, False or True... dá True!','happy']])});
