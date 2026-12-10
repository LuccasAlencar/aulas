/* ===== semana 14, aula 4 ===== */
const DS=['guardado = 0','for s in range(1, 5):','    guardado = guardado + 5 * s','    print(f"Semana {s}: R$ {guardado}")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'O cofrinho do Algo começa vazio.',
 ['Semana 1.','think'],'Na semana 1 ele guarda 5 vezes 1: 5 reais.','Mostra o total.',
 ['Semana 2.','think'],'Guarda 5 vezes 2: mais 10. Total 15.','Mostra.',
 ['Semana 3.','think'],'Mais 15. Total 30.','Mostra.',
 ['Semana 4.','think'],'Mais 20. Total 50.','Mostra.',
 ['O range(1, 5) acabou no 4: 50 reais em 4 semanas. Com range(1, 53), seriam as 52 semanas do ano!','happy']])});
