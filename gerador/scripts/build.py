# Gera as aulas de uma matéria.
# Uso: python3 gerador/scripts/build.py llp s2a1    (ou: build.py llp todas  |  build.py todas)
# Cada pasta gerador/materias/<materia>/aulas/<aula>/ tem slides.html, meta.txt (1ª linha = título, resto = descrição)
# e o JavaScript em lesson.js ou numa lista parts.txt (caminhos relativos à pasta da aula ou a gerador/, ex.: comum/lab.js).
# Opcional: extra.css. A saída vai para <materia>/aulas/<aula>.html.
import sys,os
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT=os.path.dirname(G)
def build(mat,les):
    d=os.path.join(G,'materias',mat,'aulas',les)
    head=open(G+'/base_head.html').read();tail=open(G+'/base_tail.html').read()
    title,meta=open(d+'/meta.txt').read().strip().split('\n',1)
    esc=lambda s:s.replace('&','&amp;').replace('"','&quot;').replace('<','&lt;')
    def rd(p):
        for q in (os.path.join(d,p),os.path.join(G,p)):
            if os.path.exists(q): return open(q).read()
        raise SystemExit('faltando '+p)
    if os.path.exists(d+'/parts.txt'):
        js='\n'.join(rd(p.strip()) for p in open(d+'/parts.txt') if p.strip())
    else: js=open(d+'/lesson.js').read()
    if os.path.exists(d+'/extra.css'): head=head.replace('</style>',open(d+'/extra.css').read()+'</style>',1)
    out=head.replace('{{TITLE}}',esc(title)).replace('{{META}}',esc(meta.strip()))+'\n'+open(d+'/slides.html').read()+'\n'+tail.replace('/*{{JS}}*/',js)
    os.makedirs(os.path.join(ROOT,mat,'aulas'),exist_ok=True)
    open(os.path.join(ROOT,mat,'aulas',les+'.html'),'w').write(out)
    print('aula gerada:',mat,les)
a=sys.argv[1:] or ['todas']
mats=sorted(os.listdir(G+'/materias')) if a[0]=='todas' else [a[0]]
alvo=a[1] if len(a)>1 else 'todas'
for m in mats:
    base=os.path.join(G,'materias',m,'aulas')
    if not os.path.isdir(base): continue
    for les in (sorted(os.listdir(base)) if alvo=='todas' else [alvo]): build(m,les)
