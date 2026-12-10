/* ===== semana 28, aula 1 ===== */
const FW='programar';
let ftA='2',ftB='6',ftC='1';
function ftDraw(){const n=FW.length;
 $('#ft-a-v').textContent=ftA===''?'(vazio)':ftA;$('#ft-b-v').textContent=ftB===''?'(vazio)':ftB;$('#ft-c-v').textContent=ftC===''?'(vazio)':ftC;
 const st=ftC===''?1:+ftC||1;
 const r=pyRun('t = "'+FW+'"\nr = t['+ftA+':'+ftB+':'+(ftC===''?'':st)+']',{});const res=r.err?'':r.vars.r.v;
 /* quais índices entram */
 const idx=[];let i=ftA===''?(st>0?0:n-1):(+ftA<0?+ftA+n:+ftA),j=ftB===''?(st>0?n:-1):(+ftB<0?+ftB+n:+ftB);
 if(st>0){for(let k=Math.max(0,i);k<Math.min(j,n);k+=st)idx.push(k)}else{for(let k=Math.min(i,n-1);k>Math.max(j,-1);k+=st)idx.push(k)}
 $('#ft-letras').innerHTML=[...FW].map((c,k)=>{const on=idx.includes(k);return '<div style="width:110px;text-align:center"><div style="font:700 20px JetBrains Mono;color:#17a398">'+k+'</div><div style="font:700 60px JetBrains Mono;background:'+(on?'#ff8a2a':'#fff')+';color:'+(on?'#fff':'#0d2a44')+';border-radius:14px;padding:6px 0;box-shadow:0 5px 0 rgba(13,42,68,.12);transition:.2s">'+c+'</div><div style="font:700 20px JetBrains Mono;color:#8aa">'+(k-n)+'</div></div>'}).join('');
 $('#ft-code').innerHTML=hl('"'+FW+'"['+ftA+':'+ftB+(ftC===''||ftC==='1'?'':':'+ftC)+']')+'  <b style="color:#ff8a2a">→ "'+esc(res)+'"</b>'}
['a','b','c'].forEach(k=>{const el=$('#ft-'+k);el.addEventListener('keydown',e=>e.stopPropagation());el.oninput=()=>{const v=el.value;if(k==='a')ftA=v;if(k==='b')ftB=v;if(k==='c'){ftC=v==='0'?'1':v;if(v==='0')el.value=1}ftDraw()}});
$$('[data-ft]').forEach(b=>b.onclick=()=>{[ftA,ftB,ftC]=b.dataset.ft.split(',');if(ftC==='')ftC='1';
 $('#ft-a').value=ftA===''?-9:ftA;$('#ft-b').value=ftB===''?9:ftB;$('#ft-c').value=ftC;ftDraw()});
ftDraw();

const TL=['linha = "2027-08-30 14:02 LOGIN ana"','data = linha[:10]','hora = linha[11:16]','evento, usuario = linha[17:].split()','dia = data[8:]','print(f"Dia {dia}, {hora}: {usuario} fez {evento.lower()}")'];
tracer({id:'tlog',code:()=>TL,trace:()=>autoTrace(TL,[],[
 ['Uma linha de log. Todas as linhas desse arquivo seguem o mesmo formato, e é isso que torna o fatiamento possível.','think'],
 ['Os 10 primeiros caracteres são sempre a data.','think'],
 ['Pula o espaço da posição 10: da 11 até antes da 16 está a hora.','think'],
 ['Do 17 em diante sobra "LOGIN ana". O split separa e cada pedaço cai numa variável. Dá para guardar dois de uma vez!','happy'],
 ['Fatia da fatia: os dois últimos caracteres da data são o dia.','think'],
 ['Monta tudo de volta numa frase que gente consegue ler.','happy']])});

const TE=['email = "ana.souza@escola.com"','arroba = email.find("@")','usuario = email[:arroba]','dominio = email[arroba + 1:]','print(f"Usuário: {usuario:<12}|")','print(f"Domínio: {dominio:>12}|")'];
tracer({id:'temail',code:()=>TE,trace:()=>autoTrace(TE,[],[
 'Um e-mail.',
 ['Onde está o @? O find responde: posição 9.','think'],
 ['Do começo até antes do 9: o usuário.','think'],
 ['Do 10 em diante: o domínio. O + 1 pula o próprio @.','think'],
 [':<12 encosta o texto à esquerda num espaço de 12. A barra mostra onde termina.','think'],
 [':>12 encosta à direita. É assim que se monta tabela alinhada na tela!','happy']])});
