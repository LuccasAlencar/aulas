/* ===== semana 15, aula 1 ===== */
const nar=(el,t)=>{el.innerHTML=t;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')};

/* o for passeando pelas letras */
const ltWord=()=>[...($('#lt-in').value||'ALGO').slice(0,10)];
function ltDraw(){const w=ltWord();$('#lt-row').innerHTML=w.map((c,i)=>'<div class="var" data-i="'+i+'" style="min-width:96px;transition:transform .3s,box-shadow .3s"><div class="vn">'+i+'</div><div class="vv" style="font-size:56px">'+(c===' '?'␣':esc(c))+'</div></div>').join('')}
H.letras={steps:()=>ltWord().length+1,render(n){const w=ltWord();ltDraw();
 $$('#lt-row .var').forEach((d,i)=>{const on=i===n-1;d.style.transform=on?'translateY(-18px) scale(1.08)':'';d.style.boxShadow=on?'0 0 0 5px #ff8a2a':'';d.style.opacity=n>0&&i>=n?'.45':'1'});
 const al=$('#lt-algo');
 if(n===0){nar($('#lt-narr'),'A palavra <b>'+esc(w.join(''))+'</b> tem '+w.length+' caracteres, em gavetas numeradas a partir do 0. Aperta <b>Próximo</b> para começar o for.');setPose(al,'neutral')}
 else if(n<=w.length){const c=w[n-1];nar($('#lt-narr'),'Volta '+n+': a variável <b>letra</b> recebe <b>"'+esc(c)+'"</b>'+('AEIOUaeiouÁÉÍÓÚáéíóúÃÕãõÂÊÔâêô'.includes(c)?', que é uma vogal!':'.'));setPose(al,'think')}
 else{nar($('#lt-narr'),'Acabaram as letras: '+w.length+' voltas, uma para cada caractere. Troca a palavra e testa de novo!');setPose(al,'happy')}}};
$('#lt-in').addEventListener('keydown',e=>e.stopPropagation());
$('#lt-in').oninput=()=>{if(slides[cur].id==='letras')setStep(0)};

const VO=['palavra = "peixe"','vogais = 0','for letra in palavra:','    if letra in "aeiou":','        vogais = vogais + 1','print("Vogais:", vogais)'];
tracer({id:'vogais',code:()=>VO,trace:()=>autoTrace(VO,[],[
 'A palavra que vamos examinar.',
 'Um contador de vogais, zerado.',
 ['Primeira volta: letra vale "p".','think'],['"p" está dentro de "aeiou"? False.','think'],
 ['Letra "e".','think'],['"e" está em "aeiou"? True!','think'],['Uma vogal.','happy'],
 ['Letra "i".','think'],['É vogal? True!','think'],['Duas.','happy'],
 ['Letra "x".','think'],['Não é vogal.','think'],
 ['Letra "e".','think'],['Vogal de novo!','think'],['Três.','happy'],
 ['Acabaram as letras.','think'],
 ['3 vogais. O <b>in</b> pergunta "está dentro?": ele procura a letra dentro do texto "aeiou".','happy']])});

const IV=['palavra = "Algo"','invertida = ""','for letra in palavra:','    invertida = letra + invertida','print(invertida)'];
tracer({id:'inverte',code:()=>IV,trace:()=>autoTrace(IV,[],[
 'A palavra original.',
 'Um texto vazio, as aspas sem nada dentro. Vai ser o nosso acumulador de letras!',
 ['Volta 1: "A".','think'],'Cola o "A" na <b>frente</b> do que já tinha: "A".',
 ['Volta 2: "l".','think'],'"l" na frente: "lA".',
 ['Volta 3: "g".','think'],'"g" na frente: "glA".',
 ['Volta 4: "o".','think'],'"o" na frente: "oglA".',
 ['Acabou a palavra.','think'],
 ['oglA! O segredo é a ordem da soma: letra + invertida coloca cada letra nova no começo.','happy']])});

const LI=['turma = ["Ana", "Bia", "Caio"]','for nome in turma:','    print(f"Bom dia, {nome}!")','print("Chamada feita!")'];
tracer({id:'lista',code:()=>LI,trace:()=>autoTrace(LI,[],[
 'Isto é uma <b>lista</b>: vários valores guardados numa variável só, entre colchetes. Daqui a duas semanas a gente estuda ela a fundo!',
 ['Volta 1: nome vale "Ana".','think'],'Bom dia, Ana!',
 ['Volta 2: "Bia".','think'],'Bom dia, Bia!',
 ['Volta 3: "Caio".','think'],'Bom dia, Caio!',
 ['A lista acabou.','think'],
 ['Se a turma tivesse 40 nomes, o mesmo código daria bom dia para todos.','happy']])});
