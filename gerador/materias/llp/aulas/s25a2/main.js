/* ===== semana 25, aulas 2 e 3 ===== */
quiz('quiz25',[
 {q:'Este código segue as boas práticas?',code:'def calcular_area(largura, altura):\n    return largura * altura',opts:['Sim: nome com verbo e parâmetros claros','Não: devia chamar f','Não: faltou print','Não: tem repetição'],ok:0,why:'Lendo só o nome você sabe o que entra e o que sai. Ótimo!'},
 {q:'O que você mudaria aqui?',code:'def x(a):\n    return a * 1.1',opts:['Nada','Os nomes: x e a não dizem nada','Tirar o return','Trocar * por +'],ok:1,why:'Algo como aumentar_10_porcento(preco) conta a história.'},
 {q:'Qual caso estranho pode quebrar esta função?',code:'def media(lista):\n    return sum(lista) / len(lista)',opts:['Lista com números grandes','Lista vazia','Lista com 2 itens','Lista com decimais'],ok:1,why:'Lista vazia: len é 0, e dividir por zero dá erro.'},
 {q:'Qual destes é um bom comentário de revisão?',opts:['"Tá horrível."','"Refaz tudo."','"O que acontece se o texto vier vazio? Que tal um if?"','"Não entendi nada."'],ok:2,why:'Faz uma pergunta e sugere um caminho, sem atacar ninguém.'},
 {q:'O que aparece?',code:'def formatar_moeda(v):\n    return f"R$ {v:.2f}".replace(".", ",")\n\nprint(formatar_moeda(3.5))',opts:['R$ 3.5','R$ 3,50','R$ 3.50','R$ 3,5'],ok:1,why:':.2f deixa duas casas (3.50) e o replace troca o ponto pela vírgula.'},
 {q:'O que aparece?',code:'print("12".isdigit(), "1,5".isdigit())',opts:['True True','True False','False False','False True'],ok:1,why:'"12" só tem dígitos. "1,5" tem uma vírgula, então não é só dígito.'},
 {q:'Onde a repetição pode virar função?',code:'print("Ana:", 7 + 8 + 6)\nprint("Beto:", 5 + 9 + 4)',opts:['No print','Na soma das três notas','No nome','Não tem repetição'],ok:1,why:'A soma das notas se repete. Uma função somar_notas(a, b, c) resolve.'},
 {q:'Quem recebe a revisão deve...',opts:['Ficar bravo','Apagar o código','Agradecer, pensar e responder','Ignorar'],ok:2,why:'A crítica é sobre o código. Pensar nela deixa o programa e você melhores.'}
],{time:30});

const TE=['def eh_numero(texto):','    return texto.isdigit()','for resposta in ["15", "quinze"]:','    if eh_numero(resposta):','        print(resposta, "vale", int(resposta) + 1)','    else:','        print(resposta, "não é número")'];
tracer({id:'teh',code:()=>TE,trace:()=>autoTrace(TE,[],[
 ['A ferramenta que confere se um texto é número.','think'],
 ['Duas respostas que alguém digitou. A primeira: "15".','think'],
 ['Chama eh_numero("15").','think'],
 ['"15" só tem dígitos: True. Pode converter sem medo!','happy'],
 'int("15") + 1 = 16.',
 ['Próxima resposta: "quinze".','think'],
 ['Chama eh_numero("quinze").','think'],
 ['Tem letras: False.','oops'],
 ['Vai para o else.','think'],
 'Mostra o aviso.',
 ['Sem a ferramenta, o int("quinze") quebraria o programa com ValueError. Com ela, só aparece um aviso.','happy']])});

const TM=['def formatar_moeda(valor):','    return f"R$ {valor:.2f}".replace(".", ",")','carrinho = [4.5, 12, 3.25]','total = sum(carrinho)','print("Total:", formatar_moeda(total))'];
tracer({id:'tmoeda',code:()=>TM,trace:()=>autoTrace(TM,[],[
 ['A ferramenta do dinheiro.','think'],
 'O carrinho da cantina.',
 'O total: 19.75.',
 ['Chama formatar_moeda(19.75).','think'],
 ['Vira "R$ 19,75", do jeitinho que a gente escreve no Brasil.','happy']])});
