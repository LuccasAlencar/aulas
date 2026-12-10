const track=$('#track');TL.forEach((t,i)=>{const d=document.createElement('div');d.className='stop';d.style.left=(i/(TL.length-1)*100)+'%';d.innerHTML='<span></span>';d.firstChild.textContent=t[0].replace('há 4 mil anos','Antiguidade');track.appendChild(d)});
let tlLast=-1;
H.tl={steps:()=>TL.length-1,render(n){
  const t=TL[n],c=$('#tl-card');
  if(n!==tlLast){c.innerHTML='<div class="tl-art">'+ART[t[4]]+'</div><div class="tl-txt"><div class="yr"></div><h3></h3><p></p><p class="why"></p></div>';const q=$$('.tl-txt>*',c);q[0].textContent=t[0];q[1].textContent=t[1];q[2].textContent=t[2];q[3].textContent=t[3];c.classList.remove('flip');void c.offsetWidth;c.classList.add('flip')}
  $$('.stop',track).forEach((s,i)=>{s.classList.toggle('done',i<n);s.classList.toggle('cur',i===n)});
  const a=$('#tl-algo'),x=120+(1360*n/(TL.length-1))-48;
  if(n!==tlLast){setPose(a,'walk');clearTimeout(a._t);a._t=setTimeout(()=>setPose(a,n===4||n===9?'happy':'neutral'),900)}
  a.style.transform='translateX('+x+'px)';tlLast=n}};

