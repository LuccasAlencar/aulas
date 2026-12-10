/* ===== semana 11, aula 1 ===== */
const TD=['nome = input("Nome: ")','n1 = float(input("Nota 1: "))','n2 = float(input("Nota 2: "))','media = (n1 + n2) / 2','if media >= 6:','    print(f"{nome}: aprovado, média {media:.1f}")','else:','    print(f"{nome}: recuperação")'];
tracer({id:'tudo',code:()=>TD,trace:()=>autoTrace(TD,['Rafa','5.5','8'],[
 'Entrada de texto: o input guarda o nome numa variável do tipo str.',
 'Entrada de número: o float() converte o texto para número com vírgula, que em Python é ponto.',
 'A segunda nota, também convertida.',
 ['Processamento com operadores: os parênteses fazem a soma vir antes da divisão.','think'],
 ['Decisão: um operador relacional pergunta se a média é pelo menos 6. True!','think'],
 ['Saída com f-string, uma casa depois do ponto. Entrada, processamento, saída e decisão: o bimestre inteiro num programa só!','happy']])});
