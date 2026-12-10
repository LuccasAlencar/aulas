/* ===== semana 23, aula 1 ===== */
const TL=['def meu_len(texto):','    c = 0','    for letra in texto:','        c = c + 1','    return c','print(meu_len("Algo"))'];
tracer({id:'tlen',code:()=>TL,trace:()=>autoTrace(TL,[],[
 ['Guardamos a receita do meu_len.','think'],
 ['O print chama meu_len("Algo"). O texto recebe "Algo".','think'],
 'Um contador começando em 0.',
 ['Primeira letra: "A".','think'],'Conta 1.',
 ['"l".','think'],'Conta 2.',
 ['"g".','think'],'Conta 3.',
 ['"o".','think'],'Conta 4.',
 ['Acabaram as letras.','think'],
 ['Devolve 4 e o print mostra. O len de verdade faz basicamente isso, só que muito mais rápido!','happy']])});

const PL=['def soma(a, b):','    return a + b','','def media(a, b):','    return soma(a, b) / 2','','def boletim(n1, n2):','    m = media(n1, n2)','    if m >= 6:','        print(f"Média {m}: Aprovado")','','boletim(7, 9)'];
const PS=[
 {s:[],l:11,t:'O programa principal chega na última linha: boletim(7, 9).'},
 {s:['boletim(7, 9)'],l:7,t:'Entra no boletim. Um prato na pilha! Ele precisa da média...'},
 {s:['boletim(7, 9)','media(7, 9)'],l:4,t:'...então chama media. Mais um prato em cima. E a média precisa da soma...'},
 {s:['boletim(7, 9)','media(7, 9)','soma(7, 9)'],l:1,t:'...então chama soma. Três pratos! Quem está em cima é quem trabalha agora.'},
 {s:['boletim(7, 9)','media(7, 9)'],l:4,t:'soma devolve 16 e sai da pilha. O 16 volta para a media, que divide por 2.'},
 {s:['boletim(7, 9)'],l:7,t:'media devolve 8.0 e sai. O boletim guarda no m.'},
 {s:[],l:9,t:'O boletim mostra "Média 8.0: Aprovado" e sai. Pilha vazia: o programa acabou. Último a entrar, primeiro a sair!'}];
const PC=['#17a398','#ff8a2a','#0d2a44'];
H.pilha={steps:()=>PS.length-1,render(n){const st=PS[n];
 $('#pl-code').innerHTML=PL.map((l,i)=>'<div style="border-radius:8px;padding:0 6px;'+(i===st.l?'background:#ffe3cc':'')+'">'+(hl(l)||'&nbsp;')+'</div>').join('');
 $('#pl-stack').innerHTML=st.s.map((x,i)=>'<div style="width:'+(380-i*30)+'px;padding:16px 0;border-radius:40px;background:'+PC[i]+';color:#fff;text-align:center;font:700 26px JetBrains Mono;box-shadow:0 6px 0 rgba(13,42,68,.2)">'+x+'</div>').join('');
 $('#pl-txt').textContent=st.t}};

const TB=['def soma(a, b):','    return a + b','def media(a, b):','    return soma(a, b) / 2','def boletim(n1, n2):','    m = media(n1, n2)','    if m >= 6:','        print(f"Média {m}: Aprovado")','boletim(7, 9)'];
tracer({id:'tbol',code:()=>TB,trace:()=>autoTrace(TB,[],[
 ['Guarda a receita da soma.','think'],
 ['Guarda a da media.','think'],
 ['Guarda a do boletim. Até aqui, nada rodou!','think'],
 ['Chama boletim(7, 9). O quarto do boletim tem n1 e n2.','think'],
 ['O boletim chama media. Repara: a memória agora mostra o quarto da media, com a e b.','think'],
 ['A media chama soma. Outro quarto, também com a e b, mas são outras caixinhas!','think'],
 ['A soma devolve 16, a media divide e devolve 8.0, e o m do boletim recebe 8.0.','happy'],
 ['8.0 >= 6? Sim!','think'],
 ['Mostra a mensagem. Três funções trabalhando em equipe, cada uma com um trabalho só.','happy']])});
