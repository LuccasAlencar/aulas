# Gera as páginas do site:
#   index.html             -> página inicial com todas as matérias
#   <materia>/index.html   -> semanas e aulas de cada matéria
# Cada matéria fica em gerador/materias/<slug>/ com materia.json (nome, textos, bimestres e aulas prontas)
# e, se tiver, planejamento.csv (semana, bimestre, datas, ..., tipo, ..., tema).
# Uso: python3 gerador/scripts/hub.py
import csv,json,re,os,html as H
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT=os.path.dirname(G)
head=open(G+'/base_head.html').read()
algo_css=head[head.index('/* ---------- Algo ---------- */'):head.index('/* ---------- capa ---------- */')]
ALGO=re.search(r'const ALGO=`(.*?)`;',open(G+'/base_tail.html').read(),re.S).group(1)
e=lambda s:H.escape(str(s))
mats=[]
for slug in sorted(os.listdir(G+'/materias')):
    d=os.path.join(G,'materias',slug)
    if not os.path.exists(d+'/materia.json'): continue
    M=json.load(open(d+'/materia.json',encoding='utf-8'))
    P={int(k):[{'f':f,'l':l,'t':t,'s':s} for f,l,t,s in v] for k,v in M.get('prontas',{}).items()}
    rows=list(csv.reader(open(d+'/planejamento.csv',encoding='utf-8-sig')))[1:] if os.path.exists(d+'/planejamento.csv') else []
    weeks=[{'n':int(r[0]),'b':int(r[1]),'d':r[2],'k':r[4],'t':r[6],'a':P.get(int(r[0]),[])} for r in rows]
    if not rows: weeks=[{'n':n,'b':1,'d':'','k':'','t':'Semana '+str(n),'a':a} for n,a in sorted(P.items())]
    ready=sum(len(v) for v in P.values())
    bims={k:v for k,v in M.get('bimestres',{}).items()}
    t=open(G+'/scripts/hub_template.html').read()
    for k,v in {'{{NOME}}':e(M['nome']),'{{ANO}}':e(M.get('ano','')),'{{TITULO}}':e(M.get('titulo',M['nome'])),
                '{{INTRO}}':e(M.get('intro','')),'{{SLUG}}':slug,'{{READY}}':str(ready),'{{SEMANAS}}':str(len(weeks))}.items(): t=t.replace(k,v)
    t=t.replace('/*ALGOCSS*/',algo_css).replace('<!--ALGO-->',ALGO).replace('/*DATA*/',json.dumps(weeks,ensure_ascii=False)).replace('/*BIMS*/',json.dumps(bims,ensure_ascii=False))
    os.makedirs(os.path.join(ROOT,slug),exist_ok=True)
    open(os.path.join(ROOT,slug,'index.html'),'w').write(t)
    mats.append({'slug':slug,'nome':M['nome'],'resumo':M.get('resumo',''),'ano':M.get('ano',''),'prontas':ready,'semanas':len(weeks)})
    print('matéria ok:',slug,ready,'aulas')
cards=''.join('<a class="mat" href="%s/index.html"><span class="tag">%s</span><h2>%s</h2><p>%s</p><span class="go">%d aulas prontas · abrir →</span></a>'%(m['slug'],e(m['ano']),e(m['nome']),e(m['resumo']),m['prontas']) for m in mats)
t=open(G+'/scripts/inicio_template.html').read()
t=t.replace('/*ALGOCSS*/',algo_css).replace('<!--ALGO-->',ALGO).replace('<!--MATERIAS-->',cards).replace('{{N}}',str(len(mats))+(' matéria' if len(mats)==1 else ' matérias')).replace('{{AULAS}}',str(sum(m['prontas'] for m in mats)))
open(ROOT+'/index.html','w').write(t)
print('início ok:',len(mats),'matérias')
