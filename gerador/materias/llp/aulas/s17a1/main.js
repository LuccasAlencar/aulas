/* ===== semana 17, aula 1 ===== */
/* brinquedo da lista */
const PX=['"atum"','"sardinha"','"salmão"','"bacalhau"','"lula"','"camarão"','"tilápia"'];let lsV=['"atum"','"sardinha"','"salmão"'],lsHi=-1;
function lsDraw(){$('#ls-code').innerHTML=hl('peixes = ['+lsV.join(', ')+']')+'<span style="color:#5a6f80">   # len(peixes) = '+lsV.length+'</span>';
 const n=lsV.length;$('#ls-row').innerHTML=lsV.map((v,i)=>'<div class="var'+(i===lsHi?' chg':'')+'" style="min-width:170px;'+(i===lsHi?'box-shadow:0 0 0 5px #ff8a2a;transform:translateY(-10px)':'')+';transition:transform .3s"><div class="vn">['+i+']  ['+(i-n)+']</div><div class="vv" style="font-size:28px;line-height:70px">'+v.replace(/"/g,'')+'</div></div>').join('')||'<div class="small" style="color:var(--ink2)">lista vazia: peixes = []</div>'}
const lsSay=(t,p)=>{$('#ls-msg').innerHTML=t;setPose($('#ls-algo'),p)};
$('#ls-add').onclick=()=>{if(lsV.length>=7){lsSay('Chega de peixe por hoje! Mas uma lista pode ter milhões de itens.','think');return}const p=PX[(lsV.length+3)%PX.length];lsV.push(p);lsHi=lsV.length-1;lsDraw();lsSay('O append colocou '+p+' no <b>fim</b> da lista. Agora ela tem '+lsV.length+' itens, e o último índice é '+(lsV.length-1)+'.','happy')};
$('#ls-pop').onclick=()=>{if(!lsV.length){lsSay('<b>IndexError: pop from empty list</b>. Não dá para tirar de uma lista vazia!','confused');return}const p=lsV.pop();lsHi=-1;lsDraw();lsSay('O pop() tirou o último item: '+p+'.','neutral')};
$('#ls-get').onclick=()=>{const t=$('#ls-i').value.trim();if(!/^-?\d+$/.test(t)){lsSay('<b>TypeError</b>: o índice tem que ser um número inteiro.','confused');return}
 let i=+t,n=lsV.length,k=i<0?i+n:i;if(k<0||k>=n){lsHi=-1;lsDraw();lsSay('<b>IndexError: list index out of range</b>. Com '+n+' itens, os índices vão de 0 até '+(n-1)+' (ou de -'+n+' até -1).','confused');return}
 lsHi=k;lsDraw();lsSay('peixes['+i+'] é '+lsV[k]+(i<0?'. Índice negativo conta de trás para a frente!':'. Está a '+k+' passo'+(k===1?'':'s')+' do começo.'),'happy')};
$('#ls-i').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')$('#ls-get').click()});
lsDraw();lsSay('Aperta os botões ou escolhe um índice para acessar.','neutral');

const CP=['compras = []','for i in range(3):','    item = input("Item: ")','    compras.append(item)','print(compras)','print(len(compras), "itens")'];
tracer({id:'compras',code:()=>CP,trace:()=>autoTrace(CP,['pão','leite','peixe'],[
 'Uma lista vazia: só os colchetes. Ela vai crescer!',
 ['Volta 1.','think'],'O primeiro item: pão.','O append coloca o "pão" no fim da lista.',
 ['Volta 2.','think'],'Leite.','Entra no fim: depois do pão.',
 ['Volta 3.','think'],'Peixe.','A lista tem 3 itens.',
 ['Acabou o laço.','think'],
 'Mostra a lista inteira, com colchetes e aspas.',
 ['E o len() conta quantos itens tem: 3.','happy']])});

const MD=['notas = [7, 5, 9, 8]','soma = 0','for n in notas:','    soma = soma + n','media = soma / len(notas)','print("Média:", media)'];
tracer({id:'media',code:()=>MD,trace:()=>autoTrace(MD,[],[
 'As quatro notas de um aluno, numa lista só.',
 'O pote da soma.',
 ['O for visita a lista: n vale 7.','think'],'Soma: 7.',
 ['n vale 5.','think'],'Soma: 12.',
 ['n vale 9.','think'],'Soma: 21.',
 ['n vale 8.','think'],'Soma: 29.',
 ['Fim da lista.','think'],
 'A média: a soma dividida por len(notas), que é 4.',
 ['Média 7.25. Se a lista tivesse 40 notas, o código seria exatamente o mesmo!','happy']])});
