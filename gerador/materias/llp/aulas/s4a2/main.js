/* ===== semana 4, aulas 2 e 3 ===== */
const EPS=['Entrada','Processamento','Saída'];
quiz('quiz4',[
 {q:'Na catraca do ônibus, você encosta o cartão. Isso é...',opts:EPS,ok:0,why:'O sistema está recebendo uma informação: é entrada.'},
 {q:'O sistema confere se tem saldo e desconta a passagem. Isso é...',opts:EPS,ok:1,why:'Conferir e descontar é cálculo, então é processamento.'},
 {q:'A luz verde acende e a catraca libera. Isso é...',opts:EPS,ok:2,why:'O sistema está mostrando o resultado para você: é saída.'},
 {q:'Qual é o tipo do valor que o input() devolve?',opts:['int','float','str','depende do que a pessoa digitar'],ok:2,why:'Sempre str, sempre texto. Mesmo que a pessoa digite um número.'},
 {q:'O que este programa mostra, se a pessoa digitar 4?',code:'n = input("Número: ")\nprint(n + n)',opts:['8','44','n + n','Dá erro'],ok:1,why:'n é o texto "4". Texto mais texto gruda: "44".'},
 {q:'E se a pessoa digitar 4 aqui?',code:'n = int(input("Número: "))\nprint(n + n)',opts:['8','44','n + n','Dá erro'],ok:0,why:'Agora o int() converteu para número, então o + soma: 8.'},
 {q:'Qual função usar para guardar uma altura como 1.68?',opts:['int()','float()','str()','print()'],ok:1,why:'Número com casa decimal é float.'},
 {q:'O que acontece aqui, se a pessoa digitar 15?',code:'idade = input("Idade: ")\nprint(idade + 1)',opts:['Mostra 16','Mostra 151','Dá erro','Mostra idade + 1'],ok:2,why:'Não dá para somar texto com número, então o Python dá TypeError. Faltou o int().'},
 {q:'Quem teve a ideia de guardar o programa na memória junto com os dados?',opts:['Ada Lovelace','John von Neumann','al-Khwarizmi','Charles Babbage'],ok:1,why:'Foi John von Neumann, em 1945. Todo computador moderno segue esse desenho.'},
 {q:'Qual linha está certinha?',opts:['n = input(int("Número: "))','n = int(input("Número: "))','n = int input("Número: ")','n = input("Número: ", int)'],ok:1,why:'Primeiro o input pergunta, depois o int converte. Um parêntese dentro do outro.'}
],{time:30});

const ME=['n1 = float(input("Nota 1: "))','n2 = float(input("Nota 2: "))','n3 = float(input("Nota 3: "))','media = (n1 + n2 + n3) / 3','print("Sua média é", media)'];
tracer({id:'media',code:()=>ME,trace:()=>autoTrace(ME,['7','8.5','6'],[
 'Entrada: a primeira nota. Repara que a pessoa digitou 7, mas o float() guardou 7.0, número com casa decimal.',
 'Segunda nota: 8.5, com ponto.',
 'Terceira nota: 6.',
 ['Processamento: soma tudo e divide por 3. Olha os <b>parênteses</b>! Sem eles, o Python ia dividir só o n3 por 3, porque divisão vem antes da soma.','think'],
 ['Saída: a média aparece. 7.166666... é muita casa decimal, né? Semana que vem a gente aprende a arredondar.','happy']])});

const TE=['c = float(input("Temperatura em °C: "))','f = c * 9 / 5 + 32','print(c, "°C é igual a", f, "°F")'];
tracer({id:'temp',code:()=>TE,trace:()=>autoTrace(TE,['30'],[
 'Nos Estados Unidos, a temperatura é medida em Fahrenheit. A pessoa digita 30 graus Celsius, um dia quente aqui.',
 ['A fórmula da física: multiplica por 9, divide por 5 e soma 32. O Python faz na ordem certinha: primeiro vezes e dividido, depois o mais.','think'],
 ['30 °C são 86 °F. Agora, quando você vir "86 graus" num filme americano, já sabe que não é para se assustar!','happy']])});
