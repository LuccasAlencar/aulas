/* ===== semana 32, aulas 2 e 3 ===== */
quiz('gincana',[
 {q:'O que aparece?',code:'def soma(a, b):\n    return a + b\nprint(soma(2, soma(3, 4)))',opts:['5','7','9','Erro'],ok:2,why:'Primeiro soma(3, 4) = 7. Depois soma(2, 7) = 9.'},
 {q:'O que aparece?',code:'def f(x):\n    x = x + 1\nx = 5\nf(x)\nprint(x)',opts:['5','6','None','Erro'],ok:0,why:'O x de dentro da função é outra caixa. O x de fora continua 5.'},
 {q:'O que é DRY?',opts:['Um tipo de dado','Não repita código: crie uma função','Um erro de arquivo','Um método de texto'],ok:1,why:'Don\'t Repeat Yourself: código repetido vira função.'},
 {q:'Qual assert FALHA?',opts:['assert len("algo") == 4','assert "a" in "gelo"','assert 10 // 3 == 3','assert "oi".upper() == "OI"'],ok:1,why:'Não tem "a" em "gelo": esse assert dá AssertionError.'},
 {q:'Qual o resultado?',code:'print("peixe frito".title())',opts:['PEIXE FRITO','Peixe frito','Peixe Frito','peixe frito'],ok:2,why:'title deixa a primeira letra de cada palavra maiúscula.'},
 {q:'Qual o resultado?',code:'print("gelo".replace("g", "b"))',opts:['belo','gelo','bgelo','Erro'],ok:0,why:'replace troca o g por b: belo.'},
 {q:'Qual o resultado?',code:'print("algoritmo"[-4:])',opts:['algo','itmo','tmo','ritmo'],ok:1,why:'As últimas 4 letras: i, t, m, o.'},
 {q:'Qual o resultado?',code:'print(f"[{7:>3}]")',opts:['[7  ]','[  7]','[ 7 ]','[7]'],ok:1,why:':>3 ocupa 3 espaços, encostado à direita.'},
 {q:'Qual modo cria o arquivo do zero, apagando o antigo?',opts:['"r"','"w"','"a"','"x"'],ok:1,why:'"w" de write: começa do zero.'},
 {q:'O que readlines() devolve?',opts:['Um texto','Uma linha','Uma lista de linhas','Um número'],ok:2,why:'Com s no final: lista com todas as linhas, cada uma com seu \\n.'},
 {q:'Como fica o arquivo?',code:'with open("x.txt", "w") as arq:\n    arq.write("a")\n    arq.write("b\\n")\n    arq.write("c")',opts:['a\\nb\\nc','ab\\nc','abc','a b c'],ok:1,why:'Só o "b\\n" pula linha. Fica "ab" numa linha e "c" na outra.'},
 {q:'Quantos pedaços?',code:'print(len("Ana,8,2A,manhã".split(",")))',opts:['1','3','4','14'],ok:2,why:'Três vírgulas cortam o texto em quatro pedaços.'}
],{time:20,teams:['Time A','Time B']});
