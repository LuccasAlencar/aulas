/* ===== semana 16, aula 1 ===== */
/* grade de pixels do desenho da tela */
(()=>{const g=$('#px-grid');let h='';const cs=['#17a398','#ff8a2a','#9fd3e6','#ffd166'];
 for(let r=0;r<7;r++)for(let c=0;c<10;c++)h+='<rect x="'+(84+c*40)+'" y="'+(74+r*40)+'" width="34" height="34" rx="4" fill="'+cs[(r*3+c*7+r*c)%4]+'" opacity="'+(r<2||r===2&&c<5?1:.35)+'"/>';
 g.innerHTML=h})();

/* o pintor de pixels */
const PR=5,PC=8;let pMode='q',pTimer=null;
const pCode={q:['for i in range(5):','    for j in range(8):','        pinta(i, j)'],t:['for i in range(5):','    for j in range(i + 1):','        pinta(i, j)'],x:['for i in range(5):','    for j in range(8):','        if (i + j) % 2 == 0:','            pinta(i, j)']};
const pOn=(i,j)=>pMode==='q'?true:pMode==='t'?j<=i:(i+j)%2===0;
function pReset(){clearInterval(pTimer);pTimer=null;$('#pt-grid').innerHTML=Array.from({length:PR*PC},(_,k)=>'<div data-k="'+k+'" style="width:64px;height:64px;border-radius:8px;background:#e6f3f8;transition:background .15s,transform .15s"></div>').join('');
 $('#pt-code').innerHTML=pCode[pMode].map(l=>'<div>'+hl(l)+'</div>').join('');$('#pt-ij').textContent='';setPose($('#pt-algo'),'neutral');$('#pt-go').textContent='Pintar'}
$('#pt-go').onclick=()=>{if(pTimer){pReset();return}pReset();$('#pt-go').textContent='Parar';let k=0,count=0;
 pTimer=setInterval(()=>{if(k>=PR*PC){clearInterval(pTimer);pTimer=null;$('#pt-go').textContent='Pintar de novo';$('#pt-ij').textContent='Pronto! '+count+' pixels pintados';setPose($('#pt-algo'),'happy');return}
  const i=Math.floor(k/PC),j=k%PC,cell=$('#pt-grid [data-k="'+k+'"]');
  if(pMode==='t'&&j>i){k=(i+1)*PC;return}
  $$('#pt-grid div').forEach(d=>d.style.transform='');
  cell.style.transform='scale(1.12)';if(pOn(i,j)){cell.style.background=i%2?'#17a398':'#ff8a2a';count++}else cell.style.background='#cfe8f1';
  $('#pt-ij').textContent='i = '+i+'   j = '+j;setPose($('#pt-algo'),'think');k++},140)};
$$('#pt-tg .btn').forEach(b=>b.onclick=()=>{pMode=b.dataset.v;$$('#pt-tg .btn').forEach(x=>x.classList.toggle('sel',x===b));pReset()});
pReset();
H.pintor={leave(){if(pTimer)pReset()}};

const PA=['for i in range(1, 3):','    for j in range(1, 4):','        print(i, j)','print("Fim")'];
tracer({id:'pares',code:()=>PA,trace:()=>autoTrace(PA,[],[
 ['Laço de fora: i vale 1.','think'],
 ['Laço de dentro começa: j vale 1.','think'],'Mostra 1 1.',
 ['j vale 2. O i continua 1!','think'],'1 2.',
 ['j vale 3.','think'],'1 3.',
 ['O laço de dentro acabou. Volta para o de fora.','think'],
 ['i vale 2. E o laço de dentro começa <b>tudo de novo</b>.','think'],
 ['j volta a valer 1!','think'],'2 1.',
 ['j vale 2.','think'],'2 2.',
 ['j vale 3.','think'],'2 3.',
 ['Acabou o de dentro.','think'],
 ['E acabou o de fora.','think'],
 ['2 voltas de fora × 3 de dentro = 6 linhas na tela.','happy']])});

const TR=['for i in range(1, 4):','    for j in range(i):','        print("*", end="")','    print()'];
tracer({id:'triangulo',code:()=>TR,trace:()=>autoTrace(TR,[],[
 ['Linha 1: i vale 1.','think'],
 ['O laço de dentro vai até i: range(1) dá uma volta só.','think'],'Uma estrela.',
 ['Acabou a linha.','think'],'O print() vazio pula para a linha de baixo.',
 ['Linha 2: i vale 2.','think'],
 ['Agora range(2): duas voltas.','think'],'Estrela.',
 ['Mais uma volta.','think'],'Estrela.',
 ['Fim da linha 2.','think'],'Pula a linha.',
 ['Linha 3: i vale 3.','think'],
 ['range(3): três voltas.','think'],'Estrela.',
 ['Volta 2.','think'],'Estrela.',
 ['Volta 3.','think'],'Estrela.',
 ['Fim da linha 3.','think'],'Pula a linha.',
 ['Acabaram as linhas. Uma escadinha! Quando o range de dentro usa o i, cada linha fica de um tamanho.','happy']])});
