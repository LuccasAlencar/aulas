/* ===== semana 26, aula 4 ===== */
const DS=['def eh_positivo(n):','    """Devolve True se n for maior que zero."""','    return n >= 0','assert eh_positivo(5) == True','assert eh_positivo(0) == False','print("fim")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 ['Uma função com docstring: ela promete devolver True só se n for MAIOR que zero.','think'],
 ['Primeiro teste: 5 é positivo?','think'],
 ['A docstring é só um texto, o Python passa por ela.','think'],
 ['5 >= 0 é True. O teste passou.','happy'],
 ['Segundo teste, um caso de limite: o zero. Zero não é positivo!','think'],
 ['Passa pela docstring de novo.','think'],
 ['0 >= 0 dá True, mas o teste esperava False: AssertionError! O código não cumpre a docstring. O conserto: n > 0.','oops']])});
