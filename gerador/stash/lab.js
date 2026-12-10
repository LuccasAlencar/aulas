const HINT={NameError:'Eita, o Python não conhece esse nome. Será que faltaram as aspas ou tem alguma letra maiúscula?',SyntaxError:'Opa, tem alguma coisa escrita fora da regra. Dá uma olhada nas aspas e nos parênteses!',TypeError:'Hmm, aí você tentou fazer conta com texto, e isso o Python não deixa.',ZeroDivisionError:'Dividir por zero? Nem o Python consegue essa!'};
function runLab(){const r=runPy($('#lab-code').value),o=$('#lab-out'),b=$('#lab-bub');
  o.innerHTML='';r.out.forEach(x=>{const d=document.createElement('div');if(x.e){d.className='err';d.textContent=x.e}else d.textContent=x.t;o.appendChild(d)});
  setPose($('#lab-algo'),r.error?'confused':'happy');
  b.textContent=r.error?(HINT[r.error]||'Hmm... deu erro.'):(r.out.length?'Mandou bem! Olha a saída aparecendo embaixo da célula.':'Rodou, mas sem print o Python não mostra nada na tela.');b.style.opacity=1}
$('#lab-run').onclick=runLab;
$('#lab-code').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'&&(e.shiftKey||e.ctrlKey)){e.preventDefault();runLab()}});
$$('#chal [data-code]').forEach(c=>c.onclick=()=>{$('#lab-code').value=c.dataset.code;c.classList.add('ok');$('#lab-out').innerHTML='';$('#lab-bub').style.opacity=0;setPose($('#lab-algo'),'think');$('#lab-code').focus()});
H.lab={enter(){$('#lab-bub').style.opacity=0;setPose($('#lab-algo'),'neutral')}};

