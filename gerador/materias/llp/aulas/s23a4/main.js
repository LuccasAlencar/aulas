/* ===== semana 23, aula 4 ===== */
const DS=['def c_para_f(c):','    return c * 9 / 5 + 32','def mostrar(c):','    f = c_para_f(c)','    print(f"{c} °C = {f} °F")','mostrar(25)','mostrar(0)'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 ['A função que faz a conta.','think'],
 ['A função que mostra bonitinho.','think'],
 ['Chama mostrar(25). O c recebe 25.','think'],
 ['O mostrar chama c_para_f(25).','think'],
 ['25 × 9 / 5 + 32 = 77.0. Volta para o f do mostrar.','happy'],
 '25 °C = 77.0 °F.',
 ['De novo, com 0.','think'],
 ['Chama c_para_f(0).','think'],
 ['0 × 9 / 5 + 32 = 32.0.','think'],
 ['0 °C = 32.0 °F: a água congelando! Duas funções, cada uma com um trabalho.','happy']])});
