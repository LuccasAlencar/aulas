# Gera index.html (página inicial) a partir de gerador/planejamento.csv e da lista READY de aulas prontas.
# Uso: python3 gerador/scripts/hub.py
import csv,json,re,os
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B=G
ROOT=os.path.dirname(G)
rows=list(csv.reader(open(G+'/planejamento.csv',encoding='utf-8-sig')))[1:]
READY={
 1:[('s1a1','Aula 1','Bem-vindos à programação','Conheça o Algo, o mapa do ano e os combinados'),
    ('s1a2','Aula 2','Do ábaco ao celular','História do computador e como ele funciona por dentro'),
    ('s1a3','Aula 3','Primeiro código no Colab','O Colab, o print() e o laboratório de código'),
    ('s1a4','Aula 4','Quiz diagnóstico','12 perguntas para conhecer a turma')],
 2:[('s2a1','Aula 1','O que é um algoritmo','al-Khwarizmi, o miojo e o fluxograma do café'),
    ('s2a2','Aulas 2 e 3','Disputa e prática','Times, fluxogramas com decisão e print()'),
    ('s2a4','Aula 4','Revisão e Tarefa','Revisão da semana e Tarefa na Sala do Futuro')]}
weeks=[{'n':int(r[0]),'b':int(r[1]),'d':r[2],'k':r[4],'t':r[6],'a':[{'f':f,'l':l,'t':t,'s':s} for f,l,t,s in READY.get(int(r[0]),[])]} for r in rows]
head=open(B+'/base_head.html').read()
algo_css=head[head.index('/* ---------- Algo ---------- */'):head.index('/* ---------- capa ---------- */')]
tail=open(B+'/base_tail.html').read()
ALGO=re.search(r'const ALGO=`(.*?)`;',tail,re.S).group(1)
ready=sum(len(v) for v in READY.values())
html=open(G+'/scripts/hub_template.html').read()
html=html.replace('/*ALGOCSS*/',algo_css).replace('<!--ALGO-->',ALGO).replace('/*DATA*/',json.dumps(weeks,ensure_ascii=False)).replace('{{READY}}',str(ready))
open(ROOT+'/index.html','w').write(html)
print('hub ok',ready)
