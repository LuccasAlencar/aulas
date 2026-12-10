/* ===== semana 14, aula 1 ===== */
/* brinquedo do range */
function rangeShow(){const a=+$('#r-a').value,b=+$('#r-b').value,s=+$('#r-s').value;
 $('#r-ao').textContent=a;$('#r-bo').textContent=b;$('#r-so').textContent=s;
 $('#r-code').innerHTML=hl('for i in range('+a+', '+b+', '+s+'):');
 const ch=$('#r-chips'),msg=$('#r-msg'),al=$('#r-algo');ch.innerHTML='';
 if(s===0){msg.innerHTML='Passo 0? O range não deixa: seria um laço que nunca sai do lugar. <b>ValueError!</b>';setPose(al,'confused');return}
 const xs=[];for(let i=a;s>0?i<b:i>b;i+=s){xs.push(i);if(xs.length>30)break}
 xs.forEach((x,k)=>{const d=document.createElement('div');d.className='var';d.style.cssText='min-width:70px;animation:pop .3s both;animation-delay:'+(k*0.05)+'s';d.innerHTML='<div class="vn">volta '+(k+1)+'</div><div class="vv">'+x+'</div>';ch.appendChild(d)});
 if(!xs.length){msg.innerHTML='Nenhum número! Com passo '+(s>0?'positivo, o início precisa ser <b>menor</b>':'negativo, o início precisa ser <b>maior</b>')+' que o fim. O laço roda <b>zero</b> vezes.';setPose(al,'confused')}
 else{msg.innerHTML='<b>'+xs.length+' voltas.</b> Começa no '+a+', anda de '+s+' em '+s+' e para <b>antes</b> de chegar no '+b+'.';setPose(al,'happy')}}
['#r-a','#r-b','#r-s'].forEach(id=>$(id).oninput=rangeShow);rangeShow();

const TB=['n = 3','for i in range(1, 5):','    print(f"{n} x {i} = {n * i}")','print("Fim da tabuada")'];
tracer({id:'tab',code:()=>TB,trace:()=>autoTrace(TB,[],[
 'Vamos fazer a tabuada do 3.',
 ['O for pega o primeiro número do range: i vale 1. Ninguém precisou escrever i = 1!','think'],
 '3 x 1 = 3.',
 ['Próxima volta: o for coloca o 2 no i sozinho.','think'],'3 x 2 = 6.',
 ['i vale 3.','think'],'3 x 3 = 9.',
 ['i vale 4.','think'],'3 x 4 = 12.',
 ['Acabaram os números do range (o 5 não entra!), então o laço termina.','think'],
 ['Quatro voltas, sem nenhum i = i + 1. Esse é o charme do for.','happy']])});

const RG=['for i in range(3, 0, -1):','    print(i)','print("Decolar! 🚀")'];
tracer({id:'regr',code:()=>RG,trace:()=>autoTrace(RG,[],[
 ['Passo -1: começa no 3 e desce de 1 em 1.','think'],'3...',
 ['i vale 2.','think'],'2...',
 ['i vale 1.','think'],'1...',
 ['O próximo seria 0, mas o fim não entra! Acabou o laço.','think'],
 ['Decolar! Para contar para trás: início maior, fim menor e passo negativo.','happy']])});
