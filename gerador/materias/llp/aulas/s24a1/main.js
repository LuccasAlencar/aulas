/* ===== semana 24, aula 1 ===== */
const RN0='def f(a, b):\n    return a - a * b / 100\n\nx = 80\ny = 15\nz = f(x, y)\nprint(z)';
const RNS=[
 {de:null,t:'Esse é o código misterioso. Clica (ou aperta a seta) para trocar um nome de cada vez.'},
 {de:'x',para:'preco',t:'x vira preco. Agora dá para saber que 80 é um preço.'},
 {de:'y',para:'desconto',t:'y vira desconto: 15 é a porcentagem de desconto.'},
 {de:'z',para:'preco_final',t:'z vira preco_final. É o que a gente quer descobrir!'},
 {de:'a',para:'valor',t:'Dentro da função, a vira valor...'},
 {de:'b',para:'porcentagem',t:'...e b vira porcentagem. Agora o 100 faz sentido: é por cento!'},
 {de:'f',para:'aplicar_desconto',t:'Por último, f vira aplicar_desconto. Repara: é o mesmo programa, o computador nem liga. Quem ganhou foi quem lê.'}];
H.renome={steps:()=>RNS.length-1,render(n){let c=RN0;const novos=[];
 for(let i=1;i<=n;i++){const r=RNS[i];c=c.replace(new RegExp('\\b'+r.de+'\\b','g'),r.para);novos.push(r.para)}
 let h=hl(c);const last=n?RNS[n].para:null;
 novos.forEach(nm=>{h=h.replace(new RegExp('\\b'+nm+'\\b','g'),'<span style="background:'+(nm===last?'#ff8a2a':'#cdeee6')+';color:'+(nm===last?'#fff':'#0d2a44')+';border-radius:6px;padding:0 4px">'+nm+'</span>')});
 $('#rn-code').innerHTML=h;$('#rn-txt').textContent=RNS[n].t}};

const TD=['def aplicar_desconto(preco, porcentagem):','    return preco - preco * porcentagem / 100','precos = [50, 80, 120]','for preco in precos:','    final = aplicar_desconto(preco, 10)','    print(f"De R$ {preco} por R$ {final:.2f}")'];
tracer({id:'tdesc',code:()=>TD,trace:()=>autoTrace(TD,[],[
 ['A regra do desconto mora num lugar só.','think'],
 ['Os preços da loja numa lista. O for já pega o primeiro: 50.','think'],
 ['Chama aplicar_desconto(50, 10).','think'],
 ['A função recebe preco = 50 e porcentagem = 10.','think'],
 ['50 menos 10% dá 45.0, que volta para o final.','happy'],
 ['Mostra. Próximo preço: 80.','think'],
 ['Chama de novo, agora com 80.','think'],
 'Recebe 80 e 10.',
 ['Devolve 72.0.','happy'],
 ['Mostra. Próximo: 120.','think'],
 'Chama com 120.',
 'Recebe 120 e 10.',
 ['Devolve 108.0.','happy'],
 'Mostra.',
 ['Acabou a lista. Com 3 ou com 300 produtos, o código é o mesmo. Isso é DRY!','happy']])});
