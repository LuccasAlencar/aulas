/* ===== semana 25, aula 1 ===== */
const RV=[
 {l:'def m(v):',ok:false,h:'Nome misterioso',p:'Pergunta: o que é m? E v? Sugestão: calcular_media(notas). O nome já explicaria tudo.'},
 {l:'    s = 0',ok:true,h:'Tudo certo aqui',p:'Acumulador começando em 0, fora do laço. Exatamente como tem que ser!'},
 {l:'    for x in v:',ok:true,h:'Laço bem feito',p:'Anda pela lista inteira. Só o nome v que podia ser melhor, mas isso já foi comentado.'},
 {l:'        s = s + x',ok:true,h:'Soma certinha',p:'Elogio específico: o acumulador está dentro do laço, somando cada nota. Perfeito.'},
 {l:'    return s / len(v)',ok:false,h:'Caso estranho!',p:'E se a lista vier vazia? len(v) vale 0 e dá ZeroDivisionError. Sugestão: um if len(v) == 0 antes, devolvendo 0.'},
 {l:'print(m([7, 8, 6]))',ok:true,h:'Teste rápido',p:'Bom ter um exemplo de uso. Dá 7.0, certinho. Que tal testar também com uma lista vazia?'},
 {l:'print(m([5, 9]))',ok:false,h:'Repetição pequena',p:'Tudo bem chamar duas vezes. Mas se fossem 30 alunos, valia guardar as listas numa lista e usar um for.'}];
let rvSel=-1;
function rvDraw(){$('#rv-code').innerHTML=RV.map((r,i)=>'<div data-i="'+i+'" style="cursor:pointer;white-space:pre;border-radius:8px;padding:0 8px;'+(i===rvSel?'background:'+(r.ok?'#cdeee6':'#ffe3cc')+';outline:3px solid '+(r.ok?'#17a398':'#ff8a2a'):'')+'">'+hl(r.l)+'</div>').join('');
 $$('#rv-code [data-i]').forEach(d=>d.onclick=()=>{rvSel=+d.dataset.i;const r=RV[rvSel];$('#rv-h').textContent=(r.ok?'✅ ':'💬 ')+r.h;$('#rv-p').textContent=r.p;setPose($('#rv-algo'),r.ok?'happy':'think');rvDraw()})}
rvDraw();

const TU=['def formatar_moeda(valor):','    return f"R$ {valor:.2f}".replace(".", ",")','def media(lista):','    if len(lista) == 0:','        return 0','    return sum(lista) / len(lista)','gastos = [12.5, 8, 20]','print(formatar_moeda(media(gastos)))','print(formatar_moeda(media([])))'];
tracer({id:'tutil',code:()=>TU,trace:()=>autoTrace(TU,[],[
 ['Ferramenta 1: deixa um número com cara de dinheiro brasileiro.','think'],
 ['Ferramenta 2: a média, já protegida contra lista vazia (graças à revisão!).','think'],
 'Os gastos da semana na cantina.',
 ['Primeiro a de dentro: media(gastos).','think'],
 ['A lista está vazia? Não, tem 3 itens.','think'],
 ['40.5 / 3 = 13.5. Esse valor vai direto para o formatar_moeda.','think'],
 ['Vira "R$ 13.50" e o replace troca o ponto por vírgula: R$ 13,50.','happy'],
 ['Agora o caso estranho: uma lista vazia.','think'],
 ['Está vazia? Sim!','oops'],
 ['Devolve 0 em vez de quebrar.','happy'],
 ['R$ 0,00. Uma caixa de ferramentas pronta para usar em qualquer programa.','happy']])});
