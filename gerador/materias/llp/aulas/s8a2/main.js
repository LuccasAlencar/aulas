/* ===== semana 8, aulas 2 e 3 ===== */
quiz('quiz8',[
 {q:'Qual mensagem aparece?',code:'x = 7\nif x % 2 == 0:\n    print("Par")\nelse:\n    print("Ímpar")',opts:['Par','Ímpar','Par e Ímpar','Nada'],ok:1,why:'7 dividido por 2 sobra 1, então a condição é False e vai para o else.'},
 {q:'E aqui?',code:'idade = 18\nif idade >= 18:\n    print("Maior")\nelse:\n    print("Menor")',opts:['Maior','Menor','Maior e Menor','Nada'],ok:0,why:'18 >= 18 é True. Entra no if e pula o else.'},
 {q:'O que aparece na tela?',code:'nota = 5\nif nota >= 6:\n    print("Aprovado")\nelse:\n    print("Recuperação")\nprint("Fim")',opts:['Aprovado e Fim','Recuperação e Fim','Só Recuperação','Só Fim'],ok:1,why:'Vai pelo else, e o "Fim" está fora, então aparece também.'},
 {q:'Quantas mensagens um if/else mostra, no máximo, dentro dos blocos?',code:'if condição:\n    print("A")\nelse:\n    print("B")',opts:['Nenhuma','Exatamente uma','Duas','Depende'],ok:1,why:'Sempre um dos dois caminhos, nunca os dois e nunca nenhum.'},
 {q:'Qual mensagem aparece?',code:'a = 3\nb = 9\nif a > b:\n    print(a)\nelse:\n    print(b)',opts:['3','9','3 e 9','a'],ok:1,why:'3 > 9 é False. Vai para o else e mostra o b: 9.'},
 {q:'Se a pessoa digitar Peixe123, o que aparece?',code:'s = input()\nif s == "peixe123":\n    print("Aberto")\nelse:\n    print("Errada")',opts:['Aberto','Errada','Nada','Dá erro'],ok:1,why:'P maiúsculo é diferente de p minúsculo. Senha errada!'},
 {q:'Onde está o erro?',code:'if n > 0:\n    print("Positivo")\nelse n <= 0:\n    print("Não")',opts:['Falta recuo','O else não leva condição','Falta o if','Não tem erro'],ok:1,why:'O else é sozinho: só "else:". Ele já significa "em todos os outros casos".'},
 {q:'E neste, o que está errado?',code:'if n > 0:\n    print("Positivo")\n    else:\n    print("Não")',opts:['O else está recuado','Faltou condição no else','O print está errado','Não tem erro'],ok:0,why:'O else precisa ficar alinhado com o if, na mesma coluna.'},
 {q:'O que aparece?',code:'chuva = False\nif chuva:\n    print("Guarda-chuva")\nelse:\n    print("Óculos de sol")',opts:['Guarda-chuva','Óculos de sol','Os dois','Nada'],ok:1,why:'chuva é False, então vai pelo else. Dia de sol!'},
 {q:'Quem desenhou os primeiros diagramas de fluxo de programas, em 1947?',opts:['Ada Lovelace e Babbage','Goldstine e von Neumann','Boole e Shannon','al-Khwarizmi'],ok:1,why:'Herman Goldstine e John von Neumann, num guia para planejar programas.'}
],{time:30});

const MA=['a = int(input("Primeiro: "))','b = int(input("Segundo: "))','if a > b:','    print(f"O maior é {a}")','else:','    print(f"O maior é {b}")'];
tracer({id:'maior',code:()=>MA,trace:()=>autoTrace(MA,['12','27'],[
 'A pessoa digita 12.',
 'Depois digita 27.',
 ['A pergunta: 12 > 27? False!','think'],
 ['Então o Algo pula o bloco do if inteiro e cai no else.','think'],
 ['O bloco do else mostra o b: 27 venceu! E se os dois forem iguais? Testa no lab!','happy']])});

const SE=['senha = input("Senha: ")','if senha == "peixe123":','    print("Cofre aberto! Pega um peixe.")','else:','    print("Senha errada. Alarme ligado!")','print("Obrigado por usar o cofre")'];
tracer({id:'senha',code:()=>SE,trace:()=>autoTrace(SE,['peixe123'],[
 'A pessoa digita a senha: peixe123.',
 ['É igual a "peixe123"? Letra por letra... True!','think'],
 ['Cofre aberto! O bloco do else é pulado inteirinho.','happy'],
 ['E a linha de fora roda de qualquer jeito.','happy']])});
