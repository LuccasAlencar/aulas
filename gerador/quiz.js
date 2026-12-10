/* ===== quiz: cada pergunta tem 2 passos (pergunta, resposta) ===== */
function quiz(id,Q,o={}){
  const root=$('#'+id);const time=o.time||45;let tmr=null,last=-1,pick=null;
  root.classList.add('qz');
  root.insertAdjacentHTML('beforeend','<div class="qz-top"><span class="qz-n"></span><span class="qz-timer" aria-live="off"></span></div><div class="qz-q"></div><div class="qz-code" hidden></div><div class="qz-opts"></div><div class="qz-why"></div><div class="algo" data-pose="think"></div>'+(o.teams?'<div class="score">'+o.teams.map((t,i)=>'<div class="team"><span></span><button data-t="'+i+'" data-d="-1" aria-label="Tirar ponto">−</button><b>0</b><button data-t="'+i+'" data-d="1" aria-label="Dar ponto">+</button></div>').join('')+'</div>':''));
  mount(root);
  if(o.teams){const pts=o.teams.map(()=>0);$$('.team',root).forEach((t,i)=>t.firstChild.textContent=o.teams[i]);
    root.addEventListener('click',e=>{const b=e.target.closest('.team button');if(!b)return;const i=+b.dataset.t;pts[i]=Math.max(0,pts[i]+ +b.dataset.d);$$('.team b',root)[i].textContent=pts[i]})}
  const T=$('.qz-timer',root),stop=()=>{clearInterval(tmr);tmr=null};
  const start=()=>{stop();let s=time;const f=()=>{T.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');T.classList.toggle('low',s<=10);if(s--<=0){stop();setPose($('.algo',root),'confused')}};f();tmr=setInterval(f,1000)};
  const draw=qi=>{const q=Q[qi];$('.qz-n',root).textContent='Pergunta '+(qi+1)+' de '+Q.length;$('.qz-q',root).textContent=q.q;
    const c=$('.qz-code',root);c.hidden=!(q.code||q.svg);if(q.svg)c.innerHTML=q.svg;else c.textContent=q.code||'';
    $('.qz-opts',root).innerHTML='';q.opts.forEach((t,i)=>{const b=document.createElement('button');b.className='qz-opt';b.innerHTML='<span class="l">'+'ABCD'[i]+'</span><span></span>';b.lastChild.textContent=t;
      b.onclick=()=>{pick=i;const n=qi*2+1;setStep(n)};$('.qz-opts',root).appendChild(b)});
    $('.qz-why',root).textContent=q.why||'';pick=null};
  H[id]={steps:()=>Q.length*2-1,leave:stop,render(n){const qi=n>>1,rev=n%2;if(qi!==last||!rev&&pick!==null){draw(qi);last=qi}
    const bs=$$('.qz-opt',root),q=Q[qi];
    bs.forEach((b,i)=>{b.classList.toggle('ok',!!rev&&i===q.ok);b.classList.toggle('no',!!rev&&i===pick&&i!==q.ok);b.classList.toggle('fade',!!rev&&i!==q.ok&&i!==pick)});
    $('.qz-why',root).classList.toggle('on',!!rev);
    if(rev){stop();T.textContent='✓';setPose($('.algo',root),pick===null||pick===q.ok?'happy':'confused')}else{pick=null;start();setPose($('.algo',root),'think')}}};
}
