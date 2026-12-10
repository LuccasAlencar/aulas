/* ===== semana 26, aula 1 ===== */
const TSV={bug:'def media(a, b):\n    return a + b / 2',ok:'def media(a, b):\n    return (a + b) / 2'};
const TST=['assert media(4, 6) == 5','assert media(0, 0) == 0','assert media(7, 8) == 7.5','assert media(10, 0) == 5'];
let tsV='bug';
function tsDraw(){$('#ts-code').innerHTML=hl(TSV[tsV])+'\n\n'+TST.map(hl).join('\n');
 $('#ts-list').innerHTML=TST.map(t=>'<div class="kcard" style="padding:12px 18px;flex-direction:row;align-items:center;gap:14px"><span class="mono" style="flex:1;font-size:22px">'+esc(t)+'</span><span style="font:700 22px Nunito;color:#5a7a90">?</span></div>').join('');
 $('#ts-bug').classList.toggle('main',tsV==='bug');$('#ts-ok').classList.toggle('main',tsV==='ok')}
$('#ts-bug').onclick=()=>{tsV='bug';tsDraw()};$('#ts-ok').onclick=()=>{tsV='ok';tsDraw()};
$('#ts-run').onclick=()=>{let pass=0;const items=$$('#ts-list .kcard');
 TST.forEach((t,i)=>{const r=pyRun(TSV[tsV]+'\n'+t,{});const ok=!r.err;if(ok)pass++;const it=items[i];
  setTimeout(()=>{it.style.background=ok?'#cdeee6':'#ffe3cc';it.lastChild.textContent=ok?'✅ passou':'❌ falhou';it.lastChild.style.color=ok?'#17a398':'#d9620c'},250*i)});
 setTimeout(()=>{$('#ts-txt').textContent=pass===TST.length?'Todos os testes passaram! Agora dá para confiar na função.':'Passaram '+pass+' de '+TST.length+'. Olha o código: a divisão acontece antes da soma! Faltaram os parênteses.';setPose($('#ts-algo'),pass===TST.length?'happy':'oops')},250*TST.length)};
tsDraw();

const TB=['def contar_vogais(texto):','    c = 0','    for letra in texto:','        print("olhando:", letra)','        if letra in "aeiou":','            c = c + 1','    return c','print("Vogais:", contar_vogais("Ana"))'];
tracer({id:'tdebug',code:()=>TB,trace:()=>autoTrace(TB,[],[
 ['Uma função que deveria contar vogais. Mas está dando o número errado...','think'],
 ['Chama com "Ana". Repara na linha 4: um print só para espiar o que acontece.','think'],
 ['O contador começa em 0. Primeira letra: "A".','think'],
 ['O print de depuração mostra: olhando A.','think'],
 ['"A" está em "aeiou"? NÃO! O "A" maiúsculo é diferente do "a" minúsculo.','oops'],
 ['Achamos o bug! Próxima letra: "n".','think'],
 'olhando: n.',
 ['"n" não é vogal, ok.','think'],
 ['Letra "a".','think'],
 'olhando: a.',
 ['"a" minúsculo é vogal.','think'],
 'Conta 1.',
 ['Fim do texto.','think'],
 ['Devolve 1, mas devia ser 2.','oops'],
 ['O conserto: for letra in texto.lower(). Aí apaga o print de depuração e pronto!','happy']])});
