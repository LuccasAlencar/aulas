/* ===== semana 28, aula 4 ===== */
const DS=['linha = "2027-08-30 14:05 COMPRA ana 12.50"','partes = linha.split()','hora = partes[1]','valor = float(partes[-1])','print(f"Compra às {hora}: R$ {valor:>8.2f}")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 'Uma linha de log de compra.',
 ['O split quebra nos espaços: data, hora, evento, quem e valor.','think'],
 ['A hora é o pedaço da posição 1.','think'],
 ['O valor é o último pedaço. Vem como texto, então o float transforma em número.','think'],
 ['Mostra com duas casas e alinhado à direita em 8 espaços. Pronto para virar relatório!','happy']])});
