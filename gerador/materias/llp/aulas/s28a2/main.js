/* ===== semana 28, aulas 2 e 3 ===== */
quiz('disputa28',[
 {q:'Qual o resultado?',code:'print("programar"[2:6])',opts:['ogra','rogr','ogram','gram'],ok:0,why:'Posições 2, 3, 4 e 5: o, g, r, a. A 6 não entra.'},
 {q:'Qual o resultado?',code:'print("pinguim"[:3])',opts:['pin','ping','gui','uim'],ok:0,why:'Sem início, começa do 0: posições 0, 1 e 2.'},
 {q:'Qual o resultado?',code:'print("pinguim"[-3:])',opts:['pin','uim','im','guim'],ok:1,why:'-3 é a terceira de trás para frente. Vai até o final.'},
 {q:'Qual o resultado?',code:'print("gelo"[::-1])',opts:['gelo','oleg','olge','g'],ok:1,why:'Passo -1 anda de trás para frente.'},
 {q:'Qual o resultado?',code:'print("abcdef"[::2])',opts:['ace','bdf','abc','af'],ok:0,why:'Passo 2: pega uma, pula uma. a, c, e.'},
 {q:'Como pegar o ano de "30/08/2027"?',opts:['data[:4]','data[6:]','data[2:6]','data[-2:]'],ok:1,why:'O ano começa na posição 6 e vai até o fim.'},
 {q:'Qual o resultado?',code:'nota = 7.456\nprint(f"{nota:.1f}")',opts:['7.4','7.5','7.456','7'],ok:1,why:':.1f arredonda para uma casa: 7.5.'},
 {q:'Qual o resultado?',code:'print(f"[{"oi":>5}]")',opts:['[oi   ]','[   oi]','[ oi  ]','[oi]'],ok:1,why:':>5 ocupa 5 espaços, encostado à direita.'},
 {q:'Qual o resultado?',code:'email = "bia@mail.com"\nprint(email[:email.find("@")])',opts:['bia','bia@','mail.com','@'],ok:0,why:'find("@") dá 3. Do começo até antes do 3: "bia".'},
 {q:'Qual o resultado?',code:'print(len("programar"[1:-1]))',opts:['9','8','7','6'],ok:2,why:'Tira a primeira e a última letra: sobram 7.'}
],{time:25,teams:['Time A','Time B']});

const TP=['def eh_palindromo(p):','    p = p.lower()','    return p == p[::-1]','print(eh_palindromo("Arara"))','print(eh_palindromo("Algo"))'];
tracer({id:'tpali',code:()=>TP,trace:()=>autoTrace(TP,[],[
 ['Palíndromo: lê igual de trás para frente.','think'],
 ['Chama com "Arara".','think'],
 ['Deixa minúsculo, senão "A" e "a" seriam diferentes.','think'],
 ['"arara" == "arara"? True! Mostra True.','happy'],
 ['Agora "Algo".','think'],
 'Vira "algo".',
 ['"algo" == "ogla"? False. O Python conferiu tudo com uma fatia só!','happy']])});

const TL=['log = ["9:02 LOGIN ana", "9:05 ERRO", "9:07 LOGIN bia"]','logins = 0','for linha in log:','    evento = linha[5:].split()[0]','    if evento == "LOGIN":','        logins = logins + 1','print("Logins:", logins)'];
tracer({id:'tlogins',code:()=>TL,trace:()=>autoTrace(TL,[],[
 'Um pedacinho de log com três linhas.',
 'Contador de logins.',
 ['Primeira linha.','think'],
 ['Do 5 em diante: "LOGIN ana". O split separa e o [0] pega a primeira palavra: o evento.','think'],
 ['É LOGIN? Sim!','happy'],
 'Conta 1.',
 ['Segunda linha.','think'],
 'O evento é "ERRO".',
 ['Não é LOGIN.','oops'],
 ['Terceira linha.','think'],
 'O evento é "LOGIN".',
 ['É!','happy'],
 'Conta 2.',
 ['Acabou o log.','think'],
 ['Logins: 2. Com um log de um milhão de linhas, o código seria exatamente o mesmo.','happy']])});
