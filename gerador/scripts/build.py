# Gera uma aula: python3 gerador/scripts/build.py s2a1   (ou "todas")
# Cada pasta em gerador/lessons/<aula>/ tem slides.html, meta.txt (1ª linha = título, resto = descrição)
# e o JavaScript em lesson.js ou numa lista parts.txt (caminhos relativos à pasta da aula ou a gerador/).
# Opcional: extra.css. A saída vai para aulas/<aula>.html.
import sys,os
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT=os.path.dirname(G)
def build(les):
    d=os.path.join(G,'lessons',les)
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
    os.makedirs(ROOT+'/aulas',exist_ok=True)
    open(ROOT+'/aulas/'+les+'.html','w').write(out)
    print('aula gerada:',les)
alvo=sys.argv[1] if len(sys.argv)>1 else 'todas'
for les in (sorted(os.listdir(G+'/lessons')) if alvo=='todas' else [alvo]): build(les)
