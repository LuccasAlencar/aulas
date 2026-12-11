/* ===== semana 33, aula 2 ===== */
quiz('gincana',[
 {q:'O que tem em r?',code:'def dobro(x):\n    print(x * 2)\nr = dobro(5)',opts:['10','"10"','None','Erro'],ok:2,why:'A função só mostra. Sem return, devolve None.'},
 {q:'O que aparece?',code:'nome = "algo"\nnome.upper()\nprint(nome)',opts:['ALGO','algo','Algo','Erro'],ok:1,why:'upper cria um texto novo, mas ninguém guardou. nome continua "algo".'},
 {q:'Qual fatia dá "ping"?',code:'p = "pinguim"',opts:['p[0:3]','p[1:4]','p[:4]','p[4:]'],ok:2,why:'Posições 0, 1, 2 e 3. O 4 não entra.'},
 {q:'Para acrescentar um aluno no fim da planilha, qual modo?',opts:['"r"','"w"','"a"','Tanto faz'],ok:2,why:'"a" acrescenta. "w" apagaria a turma inteira!'},
 {q:'Qual o resultado?',code:'print("10" > "9")',opts:['True','False','Erro','10'],ok:1,why:'Texto compara letra por letra: "1" vem antes de "9". Converte antes!'},
 {q:'Como o arquivo fica?',code:'arq.write("Ana")\narq.write("Beto")',opts:['Ana\\nBeto','AnaBeto','Ana Beto','Beto'],ok:1,why:'write não pula linha sozinho. Faltou o \\n.'},
 {q:'O que acontece?',code:'n = input("Nota: ")\nprint(n + 1)',opts:['Soma 1','TypeError','Mostra n1','Nada'],ok:1,why:'input devolve texto. Texto + número dá TypeError. Usa float(input(...)).'},
 {q:'Qual assert passa?',opts:['assert "a" == "A"','assert len("oi") == 3','assert "Oi".lower() == "oi"','assert 7 / 2 == 3'],ok:2,why:'"Oi".lower() é "oi". Os outros são falsos.'}
],{time:20,teams:['Time A','Time B']});
