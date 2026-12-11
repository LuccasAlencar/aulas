/* ===== semana 31, aulas 2 e 3 ===== */
quiz('quiz31',[
 {q:'[Funções] Qual o resultado?',code:'def dobro(x):\n    return x * 2\nprint(dobro(dobro(3)))',opts:['6','9','12','Erro'],ok:2,why:'dobro(3) dá 6, e dobro(6) dá 12.'},
 {q:'[Funções] O que aparece?',code:'def oi():\n    print("oi")\nx = oi()\nprint(x)',opts:['oi e depois oi','oi e depois None','Só None','Erro'],ok:1,why:'A função mostra "oi", mas não tem return: devolve None.'},
 {q:'[Nomes] Qual nome é mais claro para a média de um aluno?',opts:['m','x2','media_aluno','MEDIA_ALUNO_DA_TURMA_DO_ALGO'],ok:2,why:'Curto e conta o que guarda. Nem letra solta, nem frase inteira.'},
 {q:'[Testes] O que acontece se o assert for falso?',code:'assert 2 + 2 == 5',opts:['Nada','Mostra False','AssertionError','Corrige sozinho'],ok:2,why:'assert falso para o programa com AssertionError. Verdadeiro, passa calado.'},
 {q:'[Strings] Qual o resultado?',code:'print("  Algo  ".strip().upper())',opts:['"  ALGO  "','"ALGO"','"algo"','"Algo"'],ok:1,why:'strip tira os espaços e upper deixa maiúsculo.'},
 {q:'[Strings] Qual o resultado?',code:'print("a-b-c".split("-"))',opts:['["a-b-c"]','["a", "b", "c"]','"abc"','["a", "-", "b"]'],ok:1,why:'split corta em cada traço e devolve uma lista.'},
 {q:'[Fatias] Qual o resultado?',code:'print("pinguim"[1:4])',opts:['pin','ing','ingu','ngu'],ok:1,why:'Posições 1, 2 e 3: i, n, g.'},
 {q:'[f-strings] Qual o resultado?',code:'m = 6.666\nprint(f"{m:.1f}")',opts:['6.6','6.7','6.666','7'],ok:1,why:':.1f arredonda para uma casa: 6.7.'},
 {q:'[Arquivos] O arquivo tinha 3 linhas. Quantas tem depois?',code:'with open("x.txt", "a") as arq:\n    arq.write("nova\\n")',opts:['1','3','4','0'],ok:2,why:'"a" acrescenta: 3 + 1 = 4.'},
 {q:'[Arquivos] Qual o tipo de nota?',code:'nome, nota = "Ana,8".split(",")',opts:['int','float','str (texto)','list'],ok:2,why:'Tudo que vem de split é texto. Precisa de float(nota) para fazer conta.'}
],{time:25});

const TM=['def media(n1, n2):','    return (n1 + n2) / 2','assert media(8, 7) == 7.5','assert media(10, 0) == 5','print("Testes ok!")'];
tracer({id:'tmedia',code:()=>TM,trace:()=>autoTrace(TM,[],[
 ['A peça fica guardada. Ainda não rodou.','think'],
 ['O primeiro teste chama media(8, 7).','think'],
 ['(8 + 7) / 2 = 7.5. Bate com o esperado? Bate! O assert passa calado.','happy'],
 ['Segundo teste, com um caso diferente: media(10, 0).','think'],
 ['(10 + 0) / 2 = 5. Passou também.','happy'],
 ['Nenhum assert reclamou: dá para confiar nessa peça!','happy']],{})});

const TL=['def linha_relatorio(nome, m):','    if m >= 6:','        return f"{nome}: {m:.1f} aprovado\\n"','    return f"{nome}: {m:.1f} recuperação\\n"','with open("relatorio.txt", "w") as saida:','    saida.write(linha_relatorio("Ana", 7.5))','    saida.write(linha_relatorio("Beto", 5))'];
tracer({id:'tlinha',code:()=>TL,trace:()=>autoTrace(TL,[],[
 ['Uma peça que monta UMA linha do relatório.','think'],
 ['Abre o relatório com "w". Nasce vazio.','think'],
 ['Chama a peça com Ana e 7.5.','think'],
 ['7.5 é maior ou igual a 6? É.','think'],
 ['Devolve a linha pronta e o write grava no arquivo.','happy'],
 ['Agora o Beto, com 5.','think'],
 ['5 não passa.','think'],
 ['Devolve a linha de recuperação. Repara: o with não sabe COMO montar a linha. Isso é trabalho da peça!','happy']],{})});
