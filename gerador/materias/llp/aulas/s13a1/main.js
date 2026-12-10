/* ===== semana 13, aula 1 ===== */
/* laço infinito: passos feitos à mão (rodar de verdade nunca terminaria) */
const IN=['i = 1','while i <= 3:','    print(i)','print("Fim")'];
const inT=()=>{const T=[{l:0,v:{i:'1'},o:[],p:'neutral',n:'O contador começa em 1.'}];const o=[];
 const ns=['1 &lt;= 3? True: entra.','Volta... 1 &lt;= 3? True de novo.','E de novo. O i continua valendo 1!','E de novo...'];
 for(let k=0;k<3;k++){T.push({l:1,v:{i:'1'},o:o.slice(),p:k<2?'think':'confused',n:ns[k]});o.push('1');T.push({l:2,v:{i:'1'},o:o.slice(),p:k<2?'neutral':'confused',n:k===2?'Mais um 1 na tela. E vai ser assim para sempre: a linha 4 <b>nunca</b> vai rodar.':'Mostra 1.'})}
 T.push({l:1,v:{i:'1'},o:o.concat(['... (para sempre)']),p:'confused',n:'Nada dentro do laço muda o i, então a pergunta sempre dá True. Esse é o <b>laço infinito</b>. A solução? Colocar <b>i = i + 1</b> dentro do laço.'});
 return T};
tracer({id:'infinito',code:()=>IN,trace:inT});

const MA=['maior = 0','n = int(input("Pontos (0 para parar): "))','while n != 0:','    if n > maior:','        maior = n','    n = int(input("Pontos (0 para parar): "))','print("Recorde:", maior)'];
tracer({id:'maior',code:()=>MA,trace:()=>autoTrace(MA,['70','120','40','0'],[
 'O recorde começa em 0. Qualquer pontuação vai bater ele.',
 'Primeira partida: 70 pontos.',
 ['70 é diferente de 0? True: entra.','think'],
 ['70 é maior que o recorde, 0? True!','think'],
 ['Novo recorde: 70.','happy'],
 'Segunda partida: 120.',
 ['120 é diferente de 0? True.','think'],
 ['120 é maior que 70? True!','think'],
 ['Novo recorde: 120!','happy'],
 'Terceira partida: só 40.',
 ['40 é diferente de 0? True.','think'],
 ['40 é maior que 120? False. O recorde continua.','think'],
 'Agora a pessoa digita 0 para encerrar.',
 ['0 é diferente de 0? False: sai do laço.','think'],
 ['O recorde é 120. A variável <b>maior</b> lembrou do melhor valor, mesmo depois de chegar um pior.','happy']])});
