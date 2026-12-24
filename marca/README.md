# Identidade visual: Presença

O que um vídeo, post ou página da marca precisa: logo, cores, letras, sons e o jeito de se mexer. Visão geral em [`guia.png`](guia.png).

| Pasta | O que tem |
|---|---|
| `logo/` | Logos oficiais, sem alteração |
| `video/` | Modelo de vídeo pronto (1080x1920, 6 s): `cena.js`, `marca.css`, letras, imagens e sons |
| `gerar/` | A página que vira o `guia.png` |

## Fazer um vídeo

1. Copie a pasta `video/` inteira para fora do repositório (vídeos não são versionados aqui).
2. Mude `cena.js` (frases, imagens e tempos), a duração em `index.html` e os sons em `som.json`.
3. Com as skills `reels-motion` e `som-de-cinema`, na pasta copiada:

```bash
python -I ~/.claude/skills/som-de-cinema/scripts/som.py mixar som.json som.wav
python -I ~/.claude/skills/reels-motion/motor/render.py . --servir --porta 8765     # prévia
python -I ~/.claude/skills/reels-motion/motor/render.py . --saida video.mp4 --audio som.wav --maximo   # só depois de aprovado
```

O modelo é ponto de partida, não limite: mantenha o movimento da marca e invente a cena. A música do modelo (marimba leve, 118 BPM) foi sintetizada para ele; vídeo mais longo pede música própria no mesmo estilo.

## O movimento da marca: o visto

Cada dia se marca com um visto que quica. A falta entra em laranja e a barra desce. No fim o visto cresce e vira o logo.

## Peças prontas (`pecas.js`)

Tudo depende só do tempo `t`, em segundos.

| Função | Para quê |
|---|---|
| `titulo(linhas, { x, y, tam, largura, alinha })` | Título que sobe palavra por palavra; `*palavra*` ganha a cor de destaque. Depois: `.anima(t, começa, termina)` |
| `el(html, pai, css)` e `poe(no, { x, y, s, r, o })` | Cria uma peça e a posiciona (escala `s`, giro `r`, opacidade `o`) |
| `ir(t, começa, duração, curva)` | Progresso de 0 a 1 |
| `quique(t, começa, duração)` | Igual, passando do ponto e voltando: dá peso |

## Cores

| Nome | Variável | Cor |
|---|---|---|
| Roxo | `--roxo` | `#6d5dfc` |
| Tinta | `--tinta` | `#25243a` |
| Lavanda | `--lavanda` | `#f1efff` |
| Tudo certo | `--bom` | `#36b789` |
| Atenção | `--atencao` | `#ed9e3b` |
| Limite | `--perigo` | `#eb5f63` |

## Letras

- **Plus Jakarta Sans 800** em títulos e no nome.
- **DM Sans 500 e 600** em textos e números.

## Regras

- Falar como estudante: "dá pra faltar na sexta?".
- Uma matéria e uma semana por cena.
- Fundo lavanda e cartão branco, sem contorno.
- Laranja para falta. Vermelho só perto do limite.
- Escrever o nome com p minúsculo, como no site.
- Ritmo: tempo para ler cada frase, sons com volume parecido e final curto, sem ficar parado.

Evite:

- Incentivar a faltar: o app mostra a margem, a escolha é do aluno.
- Dizer que o app é da faculdade ou substitui a chamada oficial.
- Nome de instituição, professor ou aluno de verdade.
- Visto roxo em falta.
- Sombra pesada e efeito de vidro.

O nome ao lado do símbolo é texto comum em Plus Jakarta Sans 700 ou 800, igual ao cabeçalho do site.

## Refazer o guia

Depois de mudar `gerar/guia.html` ou as cores, abra a página no Chrome com 1600 px de largura e salve a captura inteira em `guia.png`. As imagens de `gerar/quadros/` são quadros do modelo de vídeo.

As letras são livres (licenças em `video/fontes/LICENCAS.txt`).
