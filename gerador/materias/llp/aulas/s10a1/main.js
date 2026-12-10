/* ===== semana 10, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};
const LF={w:1060,h:610,algoGap:90,nodes:{
  ini:{t:'ini',x:110,y:4,w:180,h:48,txt:'Início',fs:22},
  ent:{t:'io',x:50,y:84,w:300,h:70,txt:'Ler nome, lanche,\nquantidade',fs:20},
  dec:{t:'dec',x:50,y:186,w:300,h:110,txt:'Lanche existe?\n(1, 2 ou 3)',fs:19},
  err:{t:'io',x:50,y:330,w:300,h:64,txt:'"Lanche inválido"',fs:20},
  pre:{t:'proc',x:460,y:200,w:280,h:80,txt:'preço pelo número\ntotal = preço × qtd',fs:19},
  est:{t:'dec',x:460,y:316,w:280,h:110,txt:'É estudante?',fs:20},
  des:{t:'proc',x:810,y:336,w:220,h:70,txt:'tira 10%',fs:20},
  rec:{t:'io',x:460,y:460,w:280,h:64,txt:'Mostrar recibo',fs:20},
  fim:{t:'ini',x:510,y:556,w:180,h:48,txt:'Fim',fs:22}},
 edges:[['ini','ent'],['ent','dec'],['dec','err','Não'],['dec','pre','Sim','M350 241 L456 241'],['pre','est'],['est','des','Sim','M740 371 L806 371'],['est','rec','Não'],['des','rec','','M920 406 L920 492 L744 492'],['rec','fim'],['err','fim','','M200 394 L200 580 L506 580']]};
const lf=flow($('#lan-flow'),LF);
const LT=[['ini','neutral','Todo projeto começa no <b>Início</b>.'],['ent','neutral','Entrada: o programa pergunta o nome, o número do lanche e a quantidade.'],['dec','think','Primeira decisão: o lanche existe? Se a pessoa digitar 7, não tem esse no cardápio!'],['err','confused','Caminho do Não: mostra uma mensagem de erro e termina.'],['pre','neutral','Caminho do Sim: descobre o preço pelo número do lanche, com elif, e calcula o total.'],['est','think','Segunda decisão: é estudante?'],['des','happy','Se for, ganha 10% de desconto.'],['rec','neutral','Os dois caminhos se encontram no recibo.'],['fim','happy','E pronto! Esse é o mapa. Agora cada um copia no caderno.']];
H.fluxo={steps:()=>LT.length-1,render(n){const t=LT[n];lf.walk(t[0],t[1]);nar($('#lan-narr'),t[2])}};
