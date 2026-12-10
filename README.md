# Aulas de LLP com o Algo

Site com as aulas interativas de **Lógica e Linguagem de Programação** (2027), guiadas pelo mascote **Algo**, um pinguim.

- `index.html`: a página inicial, com as semanas e as aulas de cada bimestre.
- `aulas/`: uma apresentação por aula (`s1a1.html` é a semana 1, aula 1). Use as setas do teclado ou um passador de slides. O botão **☰ Aulas** volta para a página inicial.

## Como atualizar

As páginas são geradas a partir da pasta `gerador/`:

```bash
python3 gerador/scripts/build.py todas   # ou só uma aula: build.py s2a1
python3 gerador/scripts/hub.py           # refaz a página inicial
```

- `gerador/base_head.html` e `gerador/base_tail.html`: o visual, o Algo e os componentes (código linha a linha, quiz com placar, fluxograma, laboratório de Python).
- `gerador/lessons/<aula>/`: o conteúdo de cada aula (`slides.html`, `meta.txt` e o JavaScript).
- `gerador/planejamento.csv`: o planejamento semanal usado na página inicial.
