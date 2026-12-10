# Aulas com o Algo

Site com as aulas interativas do professor, guiadas pelo mascote **Algo**, um pinguim. Cada matéria tem a sua página, com o ano organizado por bimestre e semana.

- `index.html`: a página inicial, com a lista de matérias.
- `<materia>/index.html`: as semanas e aulas de uma matéria (ex.: `llp/` é Lógica e Linguagem de Programação).
- `<materia>/aulas/`: uma apresentação por aula (`s1a1.html` é a semana 1, aula 1). Use as setas do teclado ou um passador de slides. O botão **☰ Aulas** volta para a página da matéria.

## Como atualizar

As páginas são geradas a partir da pasta `gerador/`:

```bash
python3 gerador/scripts/build.py todas        # todas as aulas de todas as matérias
python3 gerador/scripts/build.py llp s2a1     # só uma aula de uma matéria
python3 gerador/scripts/hub.py                # refaz a página inicial e as páginas das matérias
```

- `gerador/base_head.html` e `gerador/base_tail.html`: o visual, o Algo e os componentes (código linha a linha, quiz com placar, fluxograma, laboratório de Python).
- `gerador/comum/`: peças reaproveitadas entre aulas (laboratório, mascote, prévias de for e if/else).
- `gerador/materias/<materia>/materia.json`: nome da matéria, textos da página, resumo dos bimestres e a lista de aulas prontas.
- `gerador/materias/<materia>/planejamento.csv`: o planejamento semanal (opcional).
- `gerador/materias/<materia>/aulas/<aula>/`: o conteúdo de cada aula (`slides.html`, `meta.txt` e o JavaScript).

### Nova matéria

Crie `gerador/materias/<slug>/materia.json` (copie o de `llp` como modelo), coloque as aulas em `aulas/` e rode os dois comandos acima. Ela aparece sozinha na página inicial.
