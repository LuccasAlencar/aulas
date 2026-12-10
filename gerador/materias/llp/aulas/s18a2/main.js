/* ===== semana 18, aulas 2 e 3 ===== */
quiz('quiz18',[
 {q:'O que aparece?',code:'achou = False\nfor x in [3, 8, 2]:\n    if x == 5:\n        achou = True\nprint(achou)',opts:['True','False','5','Dá erro'],ok:1,why:'O 5 não está na lista: a bandeirinha nunca levanta e continua False.'},
 {q:'O que aparece?',code:'pos = -1\nlista = [3, 8, 2]\nfor i in range(len(lista)):\n    if lista[i] == 8:\n        pos = i\nprint(pos)',opts:['8','1','2','-1'],ok:1,why:'O 8 está na posição 1.'},
 {q:'E se procurar o 7 na mesma lista?',code:'pos = -1\nlista = [3, 8, 2]\nfor i in range(len(lista)):\n    if lista[i] == 7:\n        pos = i\nprint(pos)',opts:['0','-1','7','Dá erro'],ok:1,why:'Não achou: sobra o valor inicial, -1, que quer dizer "não está".'},
 {q:'O que acontece aqui?',code:'x = [3, 8, 2]\nprint(x.index(7))',opts:['Mostra -1','Mostra 0','Dá erro (ValueError)','Mostra False'],ok:2,why:'O index() dá erro se o item não existe. Por isso a gente confere antes com in.'},
 {q:'O que aparece?',code:'print(4 in [1, 2, 3, 4])',opts:['True','False','4','3'],ok:0,why:'O in pergunta "está dentro?". Está!'},
 {q:'Quanto vale c no fim?',code:'c = 0\nfor n in [10, 3, 7, 5]:\n    if n > 4:\n        c = c + 1',opts:['2','3','4','25'],ok:1,why:'10, 7 e 5 são maiores que 4. Três.'},
 {q:'O que aparece?',code:'x = [4, 9, 1]\nprint(max(x), min(x))',opts:['9 1','4 1','1 9','9 4'],ok:0,why:'max dá o maior, min dá o menor.'},
 {q:'Para que serve o break na busca?',opts:['Para dar erro','Para parar o for assim que achar','Para pular um item','Para recomeçar a lista'],ok:1,why:'Achou? Não precisa olhar o resto. O break sai do laço na hora.'},
 {q:'Numa lista com 1000 nomes, o item não existe. Quantos a busca linear olha?',opts:['1','500','1000','Nenhum'],ok:2,why:'Para ter certeza de que não está, ela olha todos.'},
 {q:'Qual busca precisa da lista em ordem?',opts:['A linear','A binária, a do dicionário','Nenhuma','As duas'],ok:1,why:'A binária abre no meio e decide o lado. Só funciona se a lista estiver ordenada.'}
],{time:30});

const P1=['notas = [7.5, 5, 9, 6, 4]','media = sum(notas) / len(notas)','aprovados = 0','for n in notas:','    if n >= 6:','        aprovados = aprovados + 1','print(f"Média: {media:.1f}")','print(aprovados, "aprovados")'];
tracer({id:'parte1',code:()=>P1,trace:()=>autoTrace(P1,[],[
 'As notas da turma.',
 ['A média com os atalhos: soma tudo e divide pela quantidade. 31.5 / 5.','think'],
 'O contador de aprovados.',
 ['7.5.','think'],['Passou!','think'],['1.','happy'],
 ['5.','think'],['Não.','think'],
 ['9.','think'],['Passou!','think'],['2.','happy'],
 ['6.','think'],['Passou, raspando.','think'],['3.','happy'],
 ['4.','think'],['Não.','think'],
 ['Fim da lista.','think'],
 'Média 6.3.',
 ['3 aprovados. Partes 1 e 2 prontas!','happy']])});

const P4=['nomes = ["Ana", "Bia", "Caio"]','notas = [7.5, 5, 9]','alvo = input("Aluno: ")','if alvo in nomes:','    i = nomes.index(alvo)','    print(f"{alvo} tirou {notas[i]}")','else:','    print("Aluno não encontrado")'];
tracer({id:'parte4',code:()=>P4,trace:()=>autoTrace(P4,['Caio'],[
 'Os nomes...',
 '...e as notas, na mesma ordem.',
 'Quem a pessoa quer ver? Caio.',
 ['Primeiro confere: "Caio" está na lista? Sim! Assim o index nunca dá erro.','think'],
 ['O index acha a posição: 2.','think'],
 ['E a nota na posição 2 da outra lista: 9. Parte 4 pronta!','happy']])});
