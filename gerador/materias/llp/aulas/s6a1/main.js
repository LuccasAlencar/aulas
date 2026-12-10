/* ===== semana 6, aula 1 ===== */
/* portas lógicas com interruptores */
{let A=0,B=0;
 const sw=(x,y,on)=>on?`<path d="M${x} ${y} L${x+60} ${y}" stroke="#0d2a44" stroke-width="6" stroke-linecap="round"/>`:`<path d="M${x} ${y} L${x+54} ${y-30}" stroke="#0d2a44" stroke-width="6" stroke-linecap="round"/>`;
 const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#0d2a44"/>`;
 const lamp=(x,y,on)=>`<g transform="translate(${x} ${y})"><path d="M0 -40 C-22 -40 -32 -24 -32 -8 C-32 8 -20 14 -18 26 L18 26 C20 14 32 8 32 -8 C32 -24 22 -40 0 -40Z" fill="${on?'#ffd56b':'#d5dde2'}" stroke="#3c5a74" stroke-width="4" ${on?'style="filter:drop-shadow(0 0 14px #ffb000)"':''}/><rect x="-14" y="28" width="28" height="12" rx="3" fill="#3c5a74"/></g>`;
 const wire=d=>`<path d="${d}" fill="none" stroke="#3c5a74" stroke-width="5"/>`;
 const lbl=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Fredoka" font-weight="600" font-size="26" fill="#17a398" text-anchor="middle">${t}</text>`;
 function draw(){
  const andOn=A&&B,orOn=A||B,notOn=!A;
  const andS=`<svg viewBox="0 0 400 220">${wire('M20 120 L60 120')}${dot(60,120)}${sw(60,120,A)}${dot(120,120)}${wire('M120 120 L170 120')}${dot(170,120)}${sw(170,120,B)}${dot(230,120)}${wire('M230 120 L310 120 L310 170')}${lamp(310,140+44,andOn)}${lbl(90,80,'A')}${lbl(200,80,'B')}</svg>`;
  const orS=`<svg viewBox="0 0 400 220">${wire('M20 120 L60 120 L60 70 L90 70 M60 120 L60 170 L90 170')}${dot(90,70)}${sw(90,70,A)}${dot(150,70)}${dot(90,170)}${sw(90,170,B)}${dot(150,170)}${wire('M150 70 L200 70 L200 170 L150 170 M200 120 L310 120 L310 150')}${lamp(310,170,orOn)}${lbl(120,40,'A')}${lbl(120,212,'B')}</svg>`;
  const notS=`<svg viewBox="0 0 400 220"><rect x="90" y="80" width="120" height="80" rx="14" fill="#0d2a44"/><text x="150" y="132" font-family="Fredoka" font-weight="600" font-size="30" fill="#ffd56b" text-anchor="middle">NÃO</text>${wire('M20 120 L90 120 M210 120 L310 120 L310 150')}${lbl(50,100,'A')}${lamp(310,170,notOn)}</svg>`;
  $('#gate-cards').innerHTML=[['A and B','Os interruptores estão em fila: a luz só passa se os dois estiverem ligados.',andS,andOn],['A or B','Os interruptores estão lado a lado: basta um ligado para a luz chegar.',orS,orOn],['not A','A lâmpada faz o contrário do interruptor A.',notS,notOn]]
   .map(([t,p,s,on])=>`<div class="kcard gate"><h3 class="mono">${t}</h3><div class="gart">${s}</div><div class="gres ${on?'on':''}">${on?'True':'False'}</div><p>${p}</p></div>`).join('');
  $('#sw-a').textContent='A: '+(A?'ligado':'desligado');$('#sw-a').classList.toggle('main',!!A);
  $('#sw-b').textContent='B: '+(B?'ligado':'desligado');$('#sw-b').classList.toggle('main',!!B)}
 $('#sw-a').onclick=()=>{A^=1;draw()};$('#sw-b').onclick=()=>{B^=1;draw()};
 (H.portas||(H.portas={})).enter=()=>{A=0;B=0;draw()};draw();}

const CP=['idade = 16','print(idade >= 18)','print(idade == 16)','print(idade != 16)','print("algo" == "Algo")','maior = idade >= 18','print(maior)'];
tracer({id:'comp',code:()=>CP,trace:()=>autoTrace(CP,[],[
 'A caixa idade guarda 16.',
 ['16 é maior ou igual a 18? Não! O Python responde <b>False</b>.','think'],
 ['16 é igual a 16? Sim: <b>True</b>. Repara nos <b>dois</b> iguais.','happy'],
 'E diferente de 16? Não é, então False.',
 ['Pegadinha: para o Python, letra maiúscula e minúscula são diferentes. "algo" não é igual a "Algo"!','confused'],
 ['E dá para guardar o resultado numa caixa. Olha a caixa maior, do tipo bool!','think'],
 ['Mostrando a caixa: False. Toda comparação vira um bool.','happy']])});

const CB=['idade = 15','com_adulto = True','pode = idade >= 18 or com_adulto','print("Pode ir?", pode)','tem_ingresso = False','print("Entra?", pode and tem_ingresso)','print("Fica em casa?", not tem_ingresso)'];
tracer({id:'comb',code:()=>CB,trace:()=>autoTrace(CB,[],[
 'Uma pessoa de 15 anos quer ir ao show.',
 'Mas ela vai acompanhada de um adulto.',
 ['O Python resolve as partes: idade >= 18 dá False. com_adulto é True. False <b>or</b> True... basta um True: dá True!','think'],
 ['Pode ir!','happy'],
 ['Só que ela esqueceu de comprar o ingresso.','confused'],
 ['True <b>and</b> False: precisa dos dois, então dá False. Não entra.','confused'],
 ['E o not inverte: not False é True. Fica em casa, dessa vez!','think']])});
