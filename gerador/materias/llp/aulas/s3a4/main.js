/* ===== semana 3, aula 4 ===== */
const DS=['x = 5','x = x + 2','x = x * 3','y = x - 1','print(x, y)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'A caixa x começa com 5. Fácil até aqui.',
 ['Agora a linha estranha: x = x + 2. Lê assim: "x <b>recebe</b> o que tem em x, mais 2". O Python faz a conta primeiro, 5 + 2, e depois guarda o 7 na caixa.','think'],
 ['Mesma lógica: x recebe 7 vezes 3. Quanto fica? Responde antes de clicar!','think'],
 'Uma caixa nova, y, recebe x menos 1. Repara que o x não muda com isso.',
 ['E aí, acertou? O x termina valendo 21 e o y, 20.','happy']])});
