/* ===== mascote ===== */
const replayTrio=c=>$$('.trio .algo',c).forEach(a=>{a.classList.remove('pop');void a.offsetWidth;a.classList.add('pop')});
const replayDuo=c=>{const d=$('.duo',c),as=$$('.algo',d);d.classList.remove('split');as.forEach(a=>a.classList.remove('on2'));setTimeout(()=>{as.forEach(a=>a.classList.add('on2'));d.classList.add('split')},350)};
$$('#mascote .card').forEach(c=>{const f=()=>{const r=c.dataset.replay;if(r==='trio')replayTrio(c);else if(r==='duo')replayDuo(c);else setPose($('.algo',c),r)};c.onclick=f;c.onkeydown=e=>{if(e.key==='Enter'){e.stopPropagation();f()}}});
H.mascote={enter(){$$('#mascote .card').forEach(c=>{const r=c.dataset.replay;if(r==='trio')replayTrio(c);else if(r==='duo')replayDuo(c);else setPose($('.algo',c),r)})}};

