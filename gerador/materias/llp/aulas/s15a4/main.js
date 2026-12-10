/* ===== semana 15, aula 4 ===== */
const DS=['senha = "gelo42"','digitos = 0','for c in senha:','    if c in "0123456789":','        digitos = digitos + 1','if digitos >= 2:','    print("Senha aceita!")','else:','    print("Coloca pelo menos 2 números")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'O site exige pelo menos 2 números na senha. A senha do Algo é "gelo42".',
 'Contador de dígitos, zerado.',
 ['"g".','think'],['É um dígito? Não.','think'],
 ['"e".','think'],['Não.','think'],
 ['"l".','think'],['Não.','think'],
 ['"o".','think'],['Não.','think'],
 ['"4".','think'],['Está em "0123456789"? Sim!','think'],['Um dígito.','happy'],
 ['"2".','think'],['Sim!','think'],['Dois dígitos.','happy'],
 ['Acabou a senha.','think'],
 ['2 >= 2? True.','think'],
 ['Senha aceita! É assim que os sites verificam se sua senha é forte.','happy']])});
