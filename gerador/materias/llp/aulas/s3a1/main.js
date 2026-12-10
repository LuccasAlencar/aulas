/* ===== semana 3, aula 1 ===== */
/* gavetinhas da RAM */
{const C=[['1000','01000001'],['1001','00001111'],['1002','01000010'],['1003','01101001'],['1004','00000000'],['1005','11111111'],['1006','01100001'],['1007','00101010']];
 $('#ram-cells').innerHTML=C.map(([ad,v],i)=>{const x=20+(i%4)*115,y=24+Math.floor(i/4)*105;
  return `<g class="cell" style="transition-delay:${i*80}ms"><rect x="${x}" y="${y}" width="100" height="84" rx="10" fill="#e6f3f8" stroke="#3c5a74" stroke-width="2"/><text x="${x+50}" y="${y+26}" font-size="17" fill="#3c5a74">nº ${ad}</text><text x="${x+50}" y="${y+62}" font-size="15" fill="#0d2a44">${v}</text></g>`}).join('');}
H.ram={render(n){$$('#ram-cells .cell').forEach(c=>c.style.opacity=n>=1?1:.15)}};

/* lâmpadas de bits */
{const row=$('#bitrow'),V=[128,64,32,16,8,4,2,1];let on=V.map(()=>0);
 row.innerHTML=V.map((v,i)=>`<button class="bit" data-i="${i}" aria-pressed="false" aria-label="Bit que vale ${v}"><svg viewBox="0 0 60 80"><path class="glass" d="M30 6 C14 6 6 18 6 30 C6 42 16 48 18 58 L42 58 C44 48 54 42 54 30 C54 18 46 6 30 6Z"/><rect x="19" y="60" width="22" height="12" rx="3" fill="#3c5a74"/></svg><span class="bv">${v}</span><span class="b01">0</span></button>`).join('');
 const upd=()=>{const d=on.reduce((s,b,i)=>s+b*V[i],0);$('#bit-dec').textContent=d;$('#bit-chr').textContent=d>=33&&d<=126?String.fromCharCode(d):'–';
  $$('.bit',row).forEach((b,i)=>{b.classList.toggle('on',!!on[i]);b.setAttribute('aria-pressed',!!on[i]);$('.b01',b).textContent=on[i]});
  if(d===65)setPose($('#bits-algo'),'happy')};
 row.addEventListener('click',e=>{const b=e.target.closest('.bit');if(!b)return;on[+b.dataset.i]^=1;upd()});
 (H.bits||(H.bits={})).enter=()=>{on=V.map(()=>0);upd()};upd();}

/* caixa: o valor muda */
H.caixa={render(n){const g=$('#caixa-val text'),c=$('#caixa-code');const v=n>=2?'16':'15';if(g.textContent!==v){g.textContent=v;g.classList.remove('pop');void g.getBBox();g.classList.add('pop')}c.textContent=n>=2?'idade = 16':'idade = 15'}};

/* tracer: variáveis */
const V1=['nome = "Bia"','idade = 15','print(nome, "tem", idade, "anos")','idade = 16','print(nome, "agora tem", idade)'];
tracer({id:'var1',code:()=>V1,trace:()=>autoTrace(V1,[],[
 'Linha 1: o Python separa uma caixa, cola a etiqueta <b>nome</b> e guarda o texto "Bia" dentro. Olha ela aparecendo na memória!',
 'Linha 2: outra caixa, agora com a etiqueta <b>idade</b>, guardando o número 15. Repara que número não leva aspas.',
 ['Linha 3: o print não mostra a palavra "nome", ele abre a caixa e mostra o que tem <b>dentro</b> dela. Por isso aparece Bia, e não nome.','think'],
 ['Linha 4: fez aniversário! A caixa idade recebe 16, e o 15 vai embora para sempre. Uma caixa só guarda um valor de cada vez.','happy'],
 ['Linha 5: o mesmo print de antes, mas agora a caixa tem 16. É por isso que se chama <b>variável</b>: o valor varia!','happy']])});

/* tracer: type() */
const T1=['x = 15','print(type(x))','x = "15"','print(type(x))','x = 15.0','print(type(x))'];
tracer({id:'tipo',code:()=>T1,trace:()=>autoTrace(T1,[],[
 'A caixa x recebe o número 15, sem aspas.',
 ['O type() olha dentro da caixa e responde: <b>int</b>, número inteiro. Ignora esse "class", é o jeito do Python falar "tipo".','think'],
 ['Agora a mesma caixa x recebe "15", com aspas. Parece igual, mas não é!','confused'],
 ['Viu? Agora é <b>str</b>. Com aspas, virou texto, e texto não entra em conta.','think'],
 'E se for 15.0, com ponto?',
 ['Aí é <b>float</b>, número com casa decimal, mesmo que a casa seja zero. Três caixas, três tipos!','happy']])});
