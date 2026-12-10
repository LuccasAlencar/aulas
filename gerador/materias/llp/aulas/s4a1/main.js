/* ===== semana 4, aula 1 ===== */
/* caminho da informação: a bolinha viaja pelos componentes */
const CM=[
 [155,220,'B',0,'Tudo começa no teclado: você digita a letra <b>B</b>, de Bia. Isso é a <b>entrada</b>.'],
 [535,110,'B',0,'A letra vira bits e vai direto para uma gavetinha da <b>memória RAM</b>.'],
 [535,355,'B',0,'A <b>CPU</b> busca a informação na memória para trabalhar com ela. Esse é o <b>processamento</b>: juntar com "Oi," e montar a frase.'],
 [535,110,'Oi',0,'O resultado volta para a memória, prontinho para ser mostrado.'],
 [1150,225,'Oi',1,'E finalmente aparece na <b>tela</b>: a <b>saída</b>. Tudo isso acontece em menos de um piscar de olhos!']];
H.caminho={steps:()=>CM.length-1,render(n){const c=CM[n],p=$('#pkt');p.style.transform=`translate(${c[0]}px,${c[1]}px)`;$('#pkt-t').textContent=c[2];
 $('#tela-txt').style.opacity=c[3];p.style.opacity=c[3]?0:1;const nr=$('#caminho-narr');nr.innerHTML=c[4];nr.classList.remove('flip');void nr.offsetWidth;nr.classList.add('flip')}};

const I1=['nome = input("Qual é o seu nome? ")','print("Oi,", nome)','print("Que bom ter você aqui!")'];
tracer({id:'input1',code:()=>I1,trace:()=>autoTrace(I1,['Bia'],[
 ['O input faz três coisas: mostra a pergunta na tela, <b>espera</b> a pessoa digitar e apertar Enter, e entrega o que ela digitou. Aqui a Bia digitou o nome dela, e ele foi parar na caixa <b>nome</b>.','think'],
 ['Agora o print usa o que está na caixa. Se outra pessoa rodar, a resposta muda!','happy'],
 ['E a conversa continua. O programa ficou vivo: cada pessoa que usa vê uma resposta diferente.','happy']])});

const PG=['idade = input("Sua idade: ")','print(idade + 1)'];
tracer({id:'pegadinha',code:()=>PG,trace:()=>autoTrace(PG,['15'],[
 ['A pessoa digitou 15. Mas olha a caixa: <b>"15"</b>, com aspas. O input entrega texto, mesmo que você digite um número.','think'],
 ['E aí o Python trava: ele não sabe somar texto com número. É como tentar somar a palavra "quinze" com 1. Precisamos converter!','confused']])});

const SO=['a = input("Primeiro número: ")','b = input("Segundo número: ")','print(a + b)','x = int(a)','y = int(b)','print(x + y)'];
tracer({id:'soma',code:()=>SO,trace:()=>autoTrace(SO,['2','3'],[
 'A pessoa digita 2. Vai para a caixa a, como texto.',
 'Depois digita 3. Caixa b, também texto.',
 ['O + com dois textos não soma, ele <b>gruda</b> um no outro. Por isso aparece 23!','confused'],
 ['Agora sim: int(a) transforma o texto "2" no número 2, e guarda numa caixa nova, x.','think'],
 'Mesma coisa com o b, que vira o número 3 na caixa y.',
 ['E agora o + soma de verdade: 5. Moral da história: <b>input + número = converte antes!</b>','happy']])});
