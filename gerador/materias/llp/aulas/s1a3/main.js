/* ===== aula 3 ===== */
H.oque={render(n){setPose($('#oque-algo'),n>=3?'happy':'neutral')}};
H.entrar={render(n){const a=$('#entrar-algo'),rows=$$('#entrar .stp');a.style.top=(rows[n].offsetTop-10)+'px';setPose(a,n>=3?'happy':'neutral')}};
$$('#erros .bug').forEach(b=>{const f=()=>{b.classList.toggle('fixed');setPose($('#erros-algo'),$$('#erros .bug.fixed').length===3?'happy':'confused')};b.onclick=f;b.onkeydown=e=>{if(e.key==='Enter'){e.stopPropagation();f()}}});
H.erros={enter(){$$('#erros .bug').forEach(b=>b.classList.remove('fixed'));setPose($('#erros-algo'),'confused')}};

/* print, linha a linha */
const PR=['print("Olá, mundo!")','print("Meu nome é Algo")','print(2 + 3)','print("2 + 3")'];
const prTrace=[
 {l:0,v:{},o:['Olá, mundo!'],p:'happy',n:'O Python começa pela linha 1 e mostra na tela o texto que está entre aspas. É tradição: quase todo programador do mundo começou com um "Olá, mundo!".'},
 {l:1,v:{},o:['Olá, mundo!','Meu nome é Algo'],p:'happy',n:'Depois ele desce para a linha 2 e faz a mesma coisa. Repara que o Python sempre lê de cima para baixo, uma linha de cada vez.'},
 {l:2,v:{},o:['Olá, mundo!','Meu nome é Algo','5'],p:'think',n:'Agora vem a linha 3, e aqui <b>não tem aspas</b>. Então o Python entende que é uma conta, calcula 2 + 3 e mostra o 5.'},
 {l:3,v:{},o:['Olá, mundo!','Meu nome é Algo','5','2 + 3'],p:'confused',n:'E na linha 4 vem a pegadinha: como está <b>entre aspas</b>, virou texto, então aparece "2 + 3" do jeitinho que foi escrito. Nada de 5!'}
];
tracer({id:'print',code:()=>PR,trace:()=>prTrace});

