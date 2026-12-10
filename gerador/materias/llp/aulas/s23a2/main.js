/* ===== semana 23, aulas 2 e 3 ===== */
quiz('quiz23',[
 {q:'O que aparece?',code:'t = 31\nif t > 30:\n    print("Calor")\nelif t > 20:\n    print("Agradável")\nelse:\n    print("Frio")',opts:['Calor','Agradável','Calor e Agradável','Frio'],ok:0,why:'31 > 30 já é True. O elif nem é testado.'},
 {q:'Quantas vezes aparece "Algo"?',code:'for i in range(2, 8, 2):\n    print("Algo")',opts:['3','4','6','8'],ok:0,why:'i vale 2, 4 e 6. O 8 não entra.'},
 {q:'O que aparece?',code:'v = [5, 3, 9]\nv.append(1)\nprint(len(v), v[-1])',opts:['3 9','4 1','4 9','3 1'],ok:1,why:'O append põe o 1 no fim: 4 itens, e o último é 1.'},
 {q:'Qual é a soma?',code:'s = 0\ni = 1\nwhile i <= 4:\n    s = s + i\n    i = i + 1\nprint(s)',opts:['4','6','10','15'],ok:2,why:'1 + 2 + 3 + 4 = 10.'},
 {q:'O que esta função retorna?',code:'def f(x):\n    return x * x - 1\n\nprint(f(3))',opts:['8','9','5','2'],ok:0,why:'3 × 3 = 9, menos 1 dá 8.'},
 {q:'O que aparece?',code:'def ola(nome):\n    return "Olá, " + nome\n\nmsg = ola("Algo")\nprint(len(msg))',opts:['4','9','10','Erro'],ok:1,why:'"Olá, Algo" tem 9 caracteres, contando a vírgula e o espaço.'},
 {q:'Quanto vale m[1][0]?',code:'m = [[1, 2], [3, 4]]',opts:['1','2','3','4'],ok:2,why:'Linha 1 é [3, 4]. Coluna 0: 3.'},
 {q:'Qual é o problema deste código?',code:'def dobro(x):\n    print(x * 2)\n\nr = dobro(4) + 1',opts:['Falta o def','O print devia ser return','O x não existe','Nenhum'],ok:1,why:'Sem return, dobro devolve None. E None + 1 dá erro.'}
],{time:30});

const TS=['def tem_tamanho(senha):','    return len(senha) >= 8','def tem_numero(senha):','    for c in senha:','        if c.isdigit():','            return True','    return False','s = "7pinguim"','print(tem_tamanho(s) and tem_numero(s))'];
tracer({id:'tsenha',code:()=>TS,trace:()=>autoTrace(TS,[],[
 ['Uma função para cada regra. Primeira: o tamanho.','think'],
 ['Segunda: tem número?','think'],
 'A senha que vamos testar.',
 ['Chama tem_tamanho: 8 letras, 8 >= 8 é True. Como deu True, o and chama a segunda.','think'],
 ['tem_numero anda pela senha. Primeira letra: "7".','think'],
 ['"7".isdigit()? É um dígito, sim!','happy'],
 ['Achou um número: devolve True na hora, nem olha o resto.','happy'],
 ['True and True dá True: senha forte! Se amanhã a regra mudar, é só mexer numa função.','happy']])});

const TC=['def somar(a, b):','    return a + b','def calcular(a, op, b):','    if op == "+":','        return somar(a, b)','    return "operação inválida"','print(calcular(5, "+", 3))','print(calcular(5, "x", 3))'];
tracer({id:'tcalc',code:()=>TC,trace:()=>autoTrace(TC,[],[
 ['A função que faz a conta.','think'],
 ['A função que escolhe qual conta fazer.','think'],
 ['Chama calcular com 5, "+" e 3.','think'],
 ['A operação é "+"? É!','think'],
 ['Então chama somar(5, 3).','think'],
 ['A soma devolve 8, o calcular repassa o 8 e o print mostra.','happy'],
 ['Agora com "x", que a gente não programou.','think'],
 ['"x" == "+"? Não.','oops'],
 ['Cai no último return e avisa: operação inválida. Melhor que quebrar o programa!','happy']])});
