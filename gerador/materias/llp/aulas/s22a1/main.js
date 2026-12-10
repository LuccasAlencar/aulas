/* ===== semana 22, aula 1 ===== */
const TB=['notas = [7, 5, 9]','for n in notas:','    soma = 0','    soma = soma + n','print("Soma:", soma)'];
tracer({id:'tbug',code:()=>TB,trace:()=>autoTrace(TB,[],[
 'Três notas. A soma certa seria 21.',
 ['n vale 7.','think'],
 ['O pote começa em 0...','think'],
 'Soma 7. Até aqui tudo bem.',
 ['n vale 5.','think'],
 ['Opa! O soma = 0 está DENTRO do laço. O pote foi esvaziado!','oops'],
 ['Soma 5, e o 7 sumiu.','oops'],
 ['n vale 9.','think'],
 ['Esvaziou de novo!','oops'],
 'Soma 9.',
 ['Acabaram as notas.','think'],
 ['Mostra 9 em vez de 21. O conserto: o soma = 0 vai ANTES do for, fora do laço. O pote começa vazio uma vez só.','happy']])});
