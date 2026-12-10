/* ===== semana 21, aulas 2 e 3 ===== */
quiz('quiz21',[
 {q:'O que esta função retorna?',code:'def triplo(x):\n    return x * 3\n\nprint(triplo(4))',opts:['4','7','12','x * 3'],ok:2,why:'x recebe 4. O return devolve 4 × 3 = 12.'},
 {q:'O que aparece?',code:'def soma(a, b):\n    return a + b\n\nprint(soma(2, 3) * 10)',opts:['23','50','5','230'],ok:1,why:'soma(2, 3) devolve 5. Depois 5 × 10 = 50.'},
 {q:'O que aparece?',code:'def oi():\n    print("Oi!")',opts:['Oi!','Nada','Erro','oi'],ok:1,why:'Só definiu a receita. Ninguém chamou oi(), então nada aparece.'},
 {q:'Essa variável existe lá fora?',code:'def calc(x):\n    resultado = x + 1\n    return resultado\n\ncalc(5)\nprint(resultado)',opts:['Sim, mostra 6','Não, dá NameError','Mostra 5','Mostra None'],ok:1,why:'resultado nasceu dentro da função e sumiu quando ela acabou.'},
 {q:'O que o r guarda?',code:'def mostra(x):\n    print(x * 2)\n\nr = mostra(5)',opts:['10','5','None','Erro'],ok:2,why:'A função mostra 10 na tela, mas não tem return. Quem não devolve nada devolve None.'},
 {q:'O que aparece?',code:'def teste(n):\n    if n > 0:\n        return "positivo"\n    return "não positivo"\n\nprint(teste(-2))',opts:['positivo','não positivo','positivo e não positivo','Nada'],ok:1,why:'-2 > 0 é falso, então pula o primeiro return e chega no segundo.'},
 {q:'O que aparece?',code:'def f(x):\n    return x + 1\n    print("fim")\n\nprint(f(1))',opts:['2','fim','2 e fim','1'],ok:0,why:'O return encerra a função na hora. O print("fim") nunca roda.'},
 {q:'O que aparece?',code:'def dobro(x):\n    return x * 2\n\nprint(dobro(dobro(3)))',opts:['6','9','12','3'],ok:2,why:'Primeiro dobro(3) = 6. Depois dobro(6) = 12. Igual a f(f(x)) da matemática!'}
],{time:30});

const TM=['def media(a, b, c):','    return (a + b + c) / 3','m1 = media(7, 8, 6)','m2 = media(5, 9, 10)','print(f"Turma A: {m1:.1f}")','print(f"Turma B: {m2:.1f}")'];
tracer({id:'tmedia',code:()=>TM,trace:()=>autoTrace(TM,[],[
 ['A conta da média fica escrita num lugar só. Se a regra mudar, a gente muda aqui e pronto.','think'],
 ['Chamada com 7, 8 e 6: a recebe 7, b recebe 8, c recebe 6. Na ordem!','think'],
 'Soma 21, divide por 3 e devolve 7.0 para o m1.',
 ['Mesma receita, outros valores: 5, 9 e 10.','think'],
 'Devolve 8.0 para o m2.',
 'Turma A: 7.0.',
 ['Turma B: 8.0. Duas turmas, zero chance de copiar a conta errado.','happy']])});

const TC=['def classificar(nota):','    if nota >= 9:','        return "Ótimo"','    elif nota >= 6:','        return "Bom"','    else:','        return "Estudar mais"','print(classificar(9.5))','print(classificar(4))'];
tracer({id:'tclass',code:()=>TC,trace:()=>autoTrace(TC,[],[
 ['Guarda a receita do classificar.','think'],
 ['Chama com 9.5.','think'],
 ['9.5 >= 9? Sim!','think'],
 ['Devolve "Ótimo" e a função acaba ali mesmo. O print mostra.','happy'],
 ['Agora com 4.','think'],
 ['4 >= 9? Não.','oops'],
 ['4 >= 6? Também não.','oops'],
 ['Sobrou o else.','think'],
 ['Devolve "Estudar mais". Cada caminho do if tem o seu return.','happy']])});
