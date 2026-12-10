/* ===== laboratório 2: Python com input(), if e f-string =====
   Marcação: <section ... > com .nb[data-lab] contendo .run, textarea.lab-area, .outp;
   opcional na mesma seção: .chal [data-code], .bubble.lab-bub, .algo.lab-algo */
const HINT2={
 NameError:'Eita, o Python não conhece esse nome. Confere se a variável foi criada antes, se faltaram as aspas ou se tem letra maiúscula trocada.',
 SyntaxError:'Opa, tem alguma coisa escrita fora da regra. Olha as aspas, os parênteses e os dois-pontos.',
 IndentationError:'É o recuo! Depois dos dois-pontos, as linhas de dentro vão com 4 espaços. E fora do bloco, nada de espaço sobrando.',
 TypeError:'Aí você misturou tipos: texto com número não combina. Talvez falte um int(), um float() ou um str().',
 ValueError:'O Python não conseguiu transformar esse texto em número. Se tiver vírgula, troca por ponto: 1.75 em vez de 1,75.',
 ZeroDivisionError:'Dividir por zero? Nem o Python consegue essa!',
 TimeoutError:'O programa não parava mais! É um laço infinito: confere se a variável da condição muda dentro do laço.',
 IndexError:'Essa posição não existe na lista! Lembra: o índice começa em 0 e o último é len(lista) - 1.',
 AttributeError:'Esse tipo não tem esse método. Confere o nome depois do ponto.',
 RecursionError:'A função chamou ela mesma sem parar!',
 FileNotFoundError:'Esse arquivo não existe! Confere o nome (com .txt) ou cria ele antes com o modo "w".',
 AssertionError:'O teste falhou! A função não devolveu o que o assert esperava. Bora caçar o bug.',
 UnsupportedOperation:'O modo do arquivo não deixa fazer isso: "r" só lê, "w" e "a" só escrevem.'};
function setupLabs(){$$('[data-lab]').forEach(nb=>{
 const sec=nb.closest('.slide'),ta=$('.lab-area',nb),out=$('.outp',nb),bub=$('.lab-bub',sec),al=$('.lab-algo',sec);let ins=[];
 if(nb.dataset.files){const F=JSON.parse(nb.dataset.files);for(const k in F)if(!(k in PYFS))PYFS[k]=F[k]}
 const say=(t,p)=>{if(bub){bub.textContent=t;bub.style.opacity=t?1:0}if(al)setPose(al,p)};
 function show(r){out.innerHTML='';const lines=r.out.slice();if(!r.need&&lines.length>1&&lines[lines.length-1]==='')lines.pop();if(lines.length>300){const n=lines.length-60;lines.splice(30,n,'... ('+n+' linhas escondidas) ...')}
  lines.forEach((x,i)=>{const d=document.createElement('div');d.textContent=x;
   if(i===lines.length-1&&r.need){const f=document.createElement('input');f.className='lab-in';f.setAttribute('aria-label','Digite a resposta e aperte Enter');f.spellcheck=false;
    f.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();ins.push(f.value);go(false)}};d.appendChild(f);setTimeout(()=>f.focus({preventScroll:true}),30)}
   if(x!==''||lines.length>1||r.need)out.appendChild(d)});
  if(r.err){const d=document.createElement('div');d.className='err';d.textContent=(r.errLine?'Linha '+r.errLine+' → ':'')+r.err;out.appendChild(d)}
  if(nb.dataset.files!==undefined&&Object.keys(PYFS).length){const d=document.createElement('div');d.className='lab-files';
   d.innerHTML=Object.keys(PYFS).map(k=>'<div class="lf"><b>📄 '+esc(k)+'</b><pre>'+esc(PYFS[k]||'(vazio)')+'</pre></div>').join('');out.appendChild(d)}}
 function go(fresh){if(fresh)ins=[];const r=pyRun(ta.value,{inputs:ins});show(r);
  if(r.need)say('O programa está esperando você digitar. Escreve na caixinha e aperta Enter.','think');
  else if(r.err)say(HINT2[r.etype]||'Hmm... deu erro. Lê a mensagem vermelha com calma.','confused');
  else say(r.out.join('').trim()?'Mandou bem! Olha a saída embaixo da célula.':'Rodou, mas sem print o Python não mostra nada na tela.','happy')}
 $('.run',nb).onclick=()=>go(true);
 ta.addEventListener('keydown',e=>{e.stopPropagation();
  if(e.key==='Enter'&&(e.shiftKey||e.ctrlKey)){e.preventDefault();go(true);return}
  if(e.key==='Tab'){e.preventDefault();ta.setRangeText('    ',ta.selectionStart,ta.selectionEnd,'end');return}
  if(e.key==='Enter'){const v=ta.value,a=ta.selectionStart,ls=v.lastIndexOf('\n',a-1)+1,line=v.slice(ls,a),ind=line.match(/^ */)[0]+(/:\s*$/.test(line)?'    ':'');e.preventDefault();ta.setRangeText('\n'+ind,a,ta.selectionEnd,'end')}});
 $$('.chal [data-code]',sec).forEach(c=>c.onclick=()=>{ta.value=c.dataset.code;c.classList.add('ok');out.innerHTML='';say('','think');ta.focus()});
 const id=sec.id,h=H[id]||(H[id]={});const oe=h.enter;h.enter=()=>{say('','neutral');oe&&oe()};
})}
setupLabs();
