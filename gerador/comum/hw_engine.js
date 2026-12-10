H.hw={render(n){const st=$('#hw-stage');st.dataset.s=n;const h=HW[n],nr=$('#hw-narr');nr.innerHTML=h[0];nr.classList.remove('flip');void nr.offsetWidth;nr.classList.add('flip');
  const a=$('#hw-algo');a.style.left=h[1]+'px';clearTimeout(a._t);setPose(a,h[2]);if(h[2]==='walk'){a._t=setTimeout(()=>setPose(a,'neutral'),950)}
  const b=$('#chip-b');b.style.left=(n>=1&&n<3)?'585px':'30px';b.style.opacity=(n>=1&&n<3)?1:0;
  $('#b-sto').classList.toggle('lit',n===0||n===3);$('#b-ram').classList.toggle('lit',n===1);$('#b-cpu').classList.toggle('lit',n===2)},steps:()=>4};

