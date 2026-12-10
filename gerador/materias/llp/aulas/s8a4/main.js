/* ===== semana 8, aula 4 ===== */
const DS=['idade = int(input("Idade: "))','estudante = input("É estudante? (s/n) ")','preco = 40','if idade < 18 or estudante == "s":','    preco = preco / 2','else:','    print("Inteira")','print(f"Valor: R$ {preco:.2f}")'];
tracer({id:'desafio',code:()=>DS,trace:()=>autoTrace(DS,['19','s'],[
 'A pessoa tem 19 anos.',
 'E responde que é estudante: s.',
 'O ingresso custa R$ 40.',
 ['A condição: 19 < 18 é False... mas estudante == "s" é True. False or True: True!','think'],
 ['Então o preço cai pela metade: meia-entrada!','happy'],
 ['Fora do if/else, mostra o valor final com duas casas. Juntou tudo: input, or, if/else e f-string!','happy']])});
