/* ===== semana 31, aula 4 ===== */
const DS=['def situacao(m):','    if m >= 6:','        return "aprovado"','    return "recuperação"','nome, nota = "Ana,8".split(",")','print(nome, situacao(nota))'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,[],[
 ['A peça situacao, que já foi testada.','think'],
 ['Desmonta a linha da planilha: nome e nota.','think'],
 ['Chama a peça com a nota... mas olha a Memória: m é "8", com aspas!','oops'],
 ['TypeError: não dá para comparar texto com número. O conserto é situacao(float(nota)). A peça estava certa: o bug estava em quem chamou!','confused']])});
