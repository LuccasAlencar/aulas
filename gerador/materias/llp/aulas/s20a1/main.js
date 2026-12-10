/* ===== semana 20, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};

/* bubble sort passo a passo */
const BB=(()=>{const v=[5,2,8,1,4],S=[{v:v.slice(),a:-1,n:'Cinco números fora de ordem. O Algo vai comparar <b>vizinhos</b>, da esquerda para a direita.',p:'neutral',done:0}];let done=0,cmp=0;
 for(let i=0;i<v.length-1;i++){let tr=false;
  for(let j=0;j<v.length-1-i;j++){const x=v[j],y=v[j+1];cmp++;
   if(x>y){S.push({v:v.slice(),a:j,n:'Passada '+(i+1)+': '+x+' é maior que '+y+'? <b>Sim</b>, estão fora de ordem...',p:'think',done});v[j]=y;v[j+1]=x;tr=true;S.push({v:v.slice(),a:j,sw:true,n:'...então <b>troca</b>!',p:'happy',done})}
   else S.push({v:v.slice(),a:j,n:'Passada '+(i+1)+': '+x+' é maior que '+y+'? Não. Deixa como está.',p:'think',done})}
  done++;S.push({v:v.slice(),a:-1,n:'Fim da passada '+(i+1)+'. O '+v[v.length-done]+' "borbulhou" até o lugar certo e fica travado.',p:'happy',done});if(!tr)break}
 S.push({v:v.slice(),a:-1,n:'Lista ordenada! Com 5 números foram '+cmp+' comparações. Com 1 milhão de números, seriam centenas de bilhões: por isso existem jeitos mais rápidos.',p:'happy',done:v.length});return S})();
H.bolha={steps:()=>BB.length-1,render(n){const s=BB[n],L=s.v.length;
 $('#bb-row').innerHTML=s.v.map((x,k)=>{const act=k===s.a||k===s.a+1,fix=k>=L-s.done;
  return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:100%;height:'+(x*32+30)+'px;border-radius:14px 14px 6px 6px;background:'+(fix?'#17a398':act?(s.sw?'#ff8a2a':'#ffd166'):'#9fd3e6')+';transition:height .4s,background .3s;display:flex;align-items:flex-start;justify-content:center;padding-top:8px;font:700 34px JetBrains Mono;color:#0d2a44">'+x+'</div><div class="mono" style="font-size:20px;color:#5a6f80">['+k+']</div></div>'}).join('');
 nar($('#bb-narr'),s.n);setPose($('#bb-algo'),s.p)}};

const BS=['v = [3, 1, 2]','for i in range(2):','    for j in range(2 - i):','        if v[j] > v[j + 1]:','            aux = v[j]','            v[j] = v[j + 1]','            v[j + 1] = aux','print(v)'];
tracer({id:'bubble',code:()=>BS,trace:()=>autoTrace(BS,[],[
 'Três números fora de ordem.',
 ['Passada i = 0.','think'],
 ['j = 0: vamos comparar v[0] e v[1].','think'],
 ['3 > 1? Sim, fora de ordem!','think'],
 'Guarda o 3 no copo vazio.',
 'v[0] recebe o 1.',
 ['v[1] recebe o 3 guardado. Trocados: [1, 3, 2].','happy'],
 ['j = 1: compara v[1] e v[2].','think'],
 ['3 > 2? Sim!','think'],
 'Guarda o 3.',
 'v[1] recebe o 2.',
 ['v[2] recebe o 3. O 3, que era o maior, borbulhou até o fim: [1, 2, 3].','happy'],
 ['Fim da passada 0.','think'],
 ['Passada i = 1. O range(2 - i) agora é menor: o fim já está certo.','think'],
 ['j = 0: compara v[0] e v[1].','think'],
 ['1 > 2? Não. Nada a fazer.','think'],
 ['Fim da passada 1.','think'],
 ['Fim das passadas.','think'],
 ['[1, 2, 3]! Dois laços aninhados, um if e a troca com aux: esse é o Bubble Sort inteiro.','happy']])});
