/* ===== semana 2, aulas 2 e 3 ===== */
const SV={
 dec:'<svg viewBox="0 0 200 110" width="260" height="140"><path d="M100 5 L190 55 L100 105 L10 55Z" fill="#ffb26b" stroke="#0d2a44" stroke-width="3"/></svg>',
 io:'<svg viewBox="0 0 200 110" width="260" height="140"><path d="M35 25 L190 25 L165 85 L10 85Z" fill="#bdf0e0" stroke="#0d2a44" stroke-width="3"/></svg>',
 ini:'<svg viewBox="0 0 200 110" width="260" height="140"><rect x="10" y="25" width="180" height="60" rx="30" fill="#0d2a44"/></svg>'};
const SHP=['Início ou fim','Processo','Decisão','Entrada ou saída'];
quiz('disputa',[
 {q:'Uma receita de bolo é um algoritmo?',opts:['Sim','Não'],ok:0,why:'É sim: tem passos claros, em ordem, com começo e fim, e resolve um problema (fazer o bolo).'},
 {q:'"Faça um trabalho bonito" é um bom passo de algoritmo?',opts:['Sim','Não'],ok:1,why:'Não é! "Bonito" depende de quem lê. Um passo de algoritmo precisa ser claro para qualquer um.'},
 {q:'Que símbolo de fluxograma é este?',svg:SV.dec,opts:SHP,ok:2,why:'O losango é a decisão: uma pergunta de sim ou não.'},
 {q:'Para calçar o tênis, qual passo vem primeiro?',code:'Calçar o tênis\nColocar a meia\nAmarrar o cadarço',opts:['Calçar o tênis','Colocar a meia','Amarrar o cadarço'],ok:1,why:'Meia primeiro, senão não tem como! A ordem dos passos muda tudo.'},
 {q:'E este símbolo, qual é?',svg:SV.io,opts:SHP,ok:3,why:'O paralelogramo é entrada ou saída: quando o programa recebe ou mostra uma informação.'},
 {q:'Quantos caminhos saem de um losango "Está chovendo?"',opts:['1','2','3','4'],ok:1,why:'Dois: um para o sim e outro para o não.'},
 {q:'Para sacar dinheiro no caixa eletrônico, o que vem primeiro?',opts:['Digitar a senha','Inserir o cartão','Escolher o valor','Pegar o dinheiro'],ok:1,why:'Sem o cartão, o caixa nem sabe de quem é a conta.'},
 {q:'Um algoritmo pode ficar rodando para sempre, sem terminar?',opts:['Pode, tranquilo','Não, ele precisa terminar'],ok:1,why:'Um algoritmo tem que ter fim. Mais para frente, a gente vai ver como evitar programas que travam em loop infinito.'},
 {q:'E este aqui?',svg:SV.ini,opts:SHP,ok:0,why:'O formato arredondado marca o início e o fim do fluxograma.'},
 {q:'De onde veio a palavra "algoritmo"?',opts:['Do grego "algo + ritmo"','Do nome do matemático al-Khwarizmi','De uma marca de computador','Do inglês "algorithm"'],ok:1,why:'Veio do nome de al-Khwarizmi, o matemático de Bagdá, escrito em latim.'}
],{time:30,teams:['Time A','Time B']});
H.pratica={render(n){setPose($('#pratica-algo'),n>=1?'happy':'think')}};
H.lanche={render(n){setPose($('#lanche-algo'),n>=2?'happy':'think')}};

/* exercício 1: rua */
const RUA={w:1000,h:600,algoGap:92,nodes:{
  ini:{t:'ini',x:230,y:6,w:200,h:52,txt:'Início'},
  che:{t:'proc',x:180,y:96,w:300,h:60,txt:'Chegar na faixa'},
  dec:{t:'dec',x:180,y:194,w:300,h:116,txt:'O boneco\nestá verde?'},
  esp:{t:'proc',x:590,y:212,w:260,h:80,txt:'Esperar\num pouco'},
  olh:{t:'proc',x:180,y:350,w:300,h:60,txt:'Olhar para os lados'},
  atr:{t:'proc',x:180,y:446,w:300,h:60,txt:'Atravessar'},
  fim:{t:'ini',x:230,y:542,w:200,h:52,txt:'Fim'}},
 edges:[['ini','che'],['che','dec'],['dec','olh','Sim'],['dec','esp','Não','M480 252 L586 252'],['esp','dec','','M720 212 L720 170 L330 170 L330 190'],['olh','atr'],['atr','fim']]};
const rua=flow($('#rua-flow'),RUA);
const RT=[[null,'think','Tenta desenhar no caderno primeiro. Quando a turma terminar, o Algo mostra uma resposta possível.'],['ini','neutral','Uma resposta possível começa assim: <b>Início</b>.'],['che','neutral','O pedestre <b>chega na faixa</b>.'],['dec','think','Agora a decisão: <b>o boneco está verde?</b>'],['esp','confused','Se não está, ele <b>espera</b>... e a seta volta para a pergunta, até ficar verde.'],['dec','think','Ficou verde? Agora sim, o caminho é o do <b>sim</b>.'],['olh','neutral','Mesmo no verde, <b>olhar para os lados</b> nunca é demais.'],['atr','neutral','E <b>atravessa</b>.'],['fim','happy','Chegou do outro lado! Compara com o seu: o que ficou igual e o que ficou diferente?']];
H.rua={steps:()=>RT.length-1,render(n){const t=RT[n];if(t[0])rua.walk(t[0],t[1]);const nr=$('#rua-narr');nr.innerHTML=t[2];nr.classList.remove('flip');void nr.offsetWidth;nr.classList.add('flip')}};

/* do fluxograma ao código */
const F2={w:560,h:600,algoGap:90,nodes:{
  ini:{t:'ini',x:190,y:6,w:200,h:52,txt:'Início'},
  a:{t:'io',x:90,y:110,w:400,h:64,fs:22,txt:'Mostrar "Bom dia!"'},
  b:{t:'io',x:90,y:226,w:400,h:64,fs:22,txt:'Mostrar "Hoje tem LLP"'},
  c:{t:'io',x:90,y:342,w:400,h:64,fs:22,txt:'Mostrar "Bora programar!"'},
  fim:{t:'ini',x:190,y:458,w:200,h:52,txt:'Fim'}},
 edges:[['ini','a'],['a','b'],['b','c'],['c','fim']]};
const f2=flow($('#f2c-flow'),F2);
const F2C=['print("Bom dia!")','print("Hoje tem LLP")','print("Bora programar!")'];
$('#f2c [data-code]').innerHTML=F2C.map((l,i)=>'<div class="ln"><span class="no">'+(i+1)+'</span>'+hl(l)+'</div>').join('');
const F2T=[['ini',-1,0,'O Algo começa no <b>Início</b>. No código, o início é simplesmente a primeira linha.'],['a',0,1,'O primeiro bloco de <b>saída</b> mostra "Bom dia!". No Python, isso é um <b>print</b>.'],['b',1,2,'Próximo bloco, próxima linha. A ordem do fluxograma é a ordem do código.'],['c',2,3,'Mais uma saída, mais um print.'],['fim',-1,3,'E o <b>Fim</b> é quando acabam as linhas. Viu? Esse fluxograma virou três linhas de código.']];
const F2O=['Bom dia!','Hoje tem LLP','Bora programar!'];
H.f2c={steps:()=>F2T.length-1,render(n){const t=F2T[n];f2.walk(t[0],n===F2T.length-1?'happy':'neutral');$$('#f2c .ln').forEach((l,i)=>l.classList.toggle('cur',i===t[1]));
  $('#f2c-term').innerHTML=F2O.slice(0,t[2]).map(x=>'<div><span class="pr">&gt; </span>'+x+'</div>').join('');const nr=$('#f2c-narr');nr.innerHTML=t[3];nr.classList.remove('flip');void nr.offsetWidth;nr.classList.add('flip')}};
