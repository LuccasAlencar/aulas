/* ===== semana 25, aula 4 ===== */
const DS=['def porcentagem(parte, total):','    if total == 0:','        return 0','    return parte / total * 100','notas = [8, 4, 6, 9]','aprovados = 0','for n in notas:','    if n >= 6:','        aprovados = aprovados + 1','print(f"{porcentagem(aprovados, len(notas)):.0f}% aprovados")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 ['Uma ferramenta de porcentagem, já protegida contra divisão por zero.','think'],
 'As notas da turma.',
 'O contador de aprovados.',
 ['Nota 8.','think'],['8 >= 6? Sim.','think'],'1 aprovado.',
 ['Nota 4.','think'],['4 >= 6? Não.','oops'],
 ['Nota 6.','think'],['6 >= 6? Sim, igual também vale.','think'],'2 aprovados.',
 ['Nota 9.','think'],['Sim!','think'],'3 aprovados.',
 ['Acabaram as notas.','think'],
 ['Chama porcentagem(3, 4).','think'],
 ['O total é zero? Não, é 4.','think'],
 ['3 / 4 × 100 = 75. Mostra 75% aprovados!','happy']])});
