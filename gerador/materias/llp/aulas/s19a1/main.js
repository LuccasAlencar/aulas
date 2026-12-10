/* ===== semana 19, aula 1 ===== */
/* a foto do Algo como matriz */
const FC=['#ffffff','#0d2a44','#ff8a2a','#17a398'];
const FT=[[0,0,1,1,1,1,0,0],[0,1,1,1,1,1,1,0],[0,1,0,1,1,0,1,0],[0,1,1,2,2,1,1,0],[0,1,0,0,0,0,1,0],[0,3,3,3,3,3,3,0],[0,1,0,3,0,0,1,0],[0,2,2,0,0,2,2,0]];
function ftDraw(){$('#ft-grid').innerHTML=FT.map((r,i)=>r.map((v,j)=>'<button data-i="'+i+'" data-j="'+j+'" aria-label="pixel '+i+' '+j+'" style="width:62px;height:62px;border:2px solid #cfe8f1;border-radius:6px;background:'+FC[v]+';cursor:pointer;font:700 18px JetBrains Mono;color:'+(v===1?'#fff':'#0d2a44')+'">'+v+'</button>').join('')).join('');
 $('#ft-code').innerHTML='foto = ['+FT.map((r,i)=>(i?'        ':'')+'['+r.join(', ')+']').join(',\n')+']';
 $$('#ft-grid button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=+b.dataset.j;FT[i][j]=(FT[i][j]+1)%4;ftDraw()})}
ftDraw();

/* destaque na tabela da anatomia */
H.anatomia={steps:()=>4,render(n){$$('#anatomia .ans').forEach(a=>{const r=+a.dataset.q;a.classList.toggle('on',n>=r);a.textContent=n>=r?a.dataset.t:'?'});
 $$('#anatomia td').forEach(td=>{td.style.background='';td.style.color=''});
 const hl1=$('#anatomia td[data-hl="'+n+'"]');if(hl1){hl1.style.background='#ff8a2a';hl1.style.color='#fff'}
 if(n===3)$$('#anatomia tr[data-row="3"] td').forEach(td=>{td.style.background='#17a398';td.style.color='#fff'})}};
$$('#anatomia .ans').forEach(a=>a.dataset.t=a.textContent);

const TT=['m = [[1, 2, 3], [4, 5, 6]]','total = 0','for linha in m:','    for x in linha:','        total = total + x','print("Total:", total)'];
tracer({id:'total',code:()=>TT,trace:()=>autoTrace(TT,[],[
 'Uma matriz de 2 linhas e 3 colunas.',
 'O pote do total.',
 ['O for de fora pega a linha inteira: [1, 2, 3].','think'],
 ['O de dentro anda por essa linha: x vale 1.','think'],'Total 1.',
 ['x vale 2.','think'],'Total 3.',
 ['x vale 3.','think'],'Total 6.',
 ['Acabou a linha 0.','think'],
 ['Linha 1: [4, 5, 6].','think'],
 ['x vale 4.','think'],'Total 10.',
 ['x vale 5.','think'],'Total 15.',
 ['x vale 6.','think'],'Total 21.',
 ['Acabou a linha 1.','think'],
 ['Acabaram as linhas.','think'],
 ['Total 21. É o mesmo laço aninhado do desenho de estrelas, agora passeando por dados!','happy']])});

const LN=['notas = [[7, 8, 6], [5, 9, 10]]','for i in range(len(notas)):','    soma = sum(notas[i])','    print(f"Aluno {i}: média {soma / 3:.1f}")'];
tracer({id:'linhas',code:()=>LN,trace:()=>autoTrace(LN,[],[
 'Cada linha é um aluno, cada coluna um trimestre.',
 ['i vale 0: o primeiro aluno.','think'],
 ['notas[0] é a linha inteira, [7, 8, 6]. O sum soma ela toda: 21.','think'],
 'Média 7.0.',
 ['i vale 1.','think'],
 ['notas[1] é [5, 9, 10]. Soma 24.','think'],
 'Média 8.0.',
 ['Fim. Para somar uma linha, basta um for: a linha já é uma lista!','happy']])});

const CL=['vendas = [[10, 20], [30, 40], [50, 60]]','for j in range(2):','    total = 0','    for i in range(3):','        total = total + vendas[i][j]','    print(f"Loja {j}: {total}")'];
tracer({id:'colunas',code:()=>CL,trace:()=>autoTrace(CL,[],[
 'Vendas de 3 dias (linhas) em 2 lojas (colunas).',
 ['Coluna j = 0: a loja 0. Agora o laço de fora é a coluna!','think'],
 'Zera o total dessa loja.',
 ['Linha 0.','think'],'vendas[0][0] é 10.',
 ['Linha 1.','think'],'vendas[1][0] é 30. Total 40.',
 ['Linha 2.','think'],'vendas[2][0] é 50. Total 90.',
 ['Acabaram os dias.','think'],
 'Loja 0 vendeu 90.',
 ['Coluna j = 1.','think'],
 'Zera de novo.',
 ['Linha 0.','think'],'20.',
 ['Linha 1.','think'],'40. Total 60.',
 ['Linha 2.','think'],'60. Total 120.',
 ['Fim dos dias.','think'],
 'Loja 1 vendeu 120.',
 ['Para somar coluna, o j fica parado e o i desce. É assim que a planilha faz o total de cada coluna!','happy']])});
