# Guia de edição da apresentação

A apresentação é montada pelo `build.py` a partir de três fontes:

| Onde | O quê |
|---|---|
| `conteudo/NN-nome.md` | o texto de cada seção, em Markdown; `NN` dá a ordem |
| `referencias.bib` (raiz do repositório) | as obras citadas |
| `modelo/` | o design: página, estilo e comportamento |

Depois de editar, rode na raiz do repositório:

```powershell
python docs/apresentacao/build.py
```

O build gera `docs/index.html` e para com uma mensagem `arquivo:linha` se algo estiver errado (citação sem obra, contêiner desconhecido, bloco repetido).

Todo o texto da apresentação está nos arquivos de `conteudo/`: a capa, as 12 seções e os textos dos componentes interativos. O HTML direto que sobrou nas seções desenha ilustrações matemáticas (curva de calibração, erro de Monte Carlo, carteira fictícia da ECL, laboratório de Monte Carlo e grafo); os rótulos dos controles dessas ilustrações ficam ali mesmo, e o cálculo fica em `modelo/app.js`.

## Seção e bloco

```markdown
---
titulo: Contexto e problema
descricao: Da PD à perda esperada, o dilema entre dados locais e informação emprestada
icone: compass
---

## PD não é ECL
### A PD é um componente da perda esperada, não a perda esperada

Texto do bloco.
```

- `##` abre um bloco (slide). É o nome curto que aparece no sumário.
- `###` logo abaixo é o título grande do bloco. Se faltar, vale o `##`.
- `## Nome {largo}` deixa o bloco mais largo que os outros (usado no grafo).
- Ícones disponíveis: `compass`, `target`, `book`, `flask`, `database`, `sliders`, `play`, `bars`, `bulb`, `coins`, `shield`, `network`.

## Texto

| Escrevo | Sai |
|---|---|
| `**negrito**`, `*itálico*` | negrito, itálico |
| `[@ifrs9]`, `[@kiefer2009; @blumke2020]` | botões de citação |
| `[§1.1]`, `[§1.4, §3.1, §7.2]` | marca da proposta, com a dica "Proposta v5, seção…" |
| `[§4](Proposta v5, seção 4, matriz de amarração)` | marca com dica escrita à mão |
| `[selo a: Literatura contábil]` | selo colorido (`a` vermelho, `b` azul, `g` verde, `y` âmbar) |
| `==texto==`, `==texto=={.o}` | destaque, destaque alternativo |
| `Parágrafo… {.lead2}` | parágrafo com a classe `lead2` (texto de abertura maior) |
| `> Pergunta… {+}` | citação em bloco, que entra com um clique |
| `#### Título` | título de quadro |
| listas com `-` ou `1.` | listas |

## Quadros e grades

```markdown
::: colunas 2
::: caixa +
#### O que a norma contábil pede da mensuração
A perda esperada deve refletir… [@ifrs9]
:::
::: caixa + {style="margin-top:10px"}
[selo a: Aproveitar outra população]
A transferência de aprendizado… [@suryanto2022]
:::
:::

::: porque +
**Por que estimar só a PD por ML?**
Para isolar um único componente… [§1.4, §3.1, §7.2]
:::
```

| Contêiner | Aparência |
|---|---|
| `caixa` | quadro com título e texto |
| `porque` | quadro "Por que"; a primeira linha em `**negrito**` vira o título |
| `limite` | quadro de limite ou ressalva |
| `colunas 2`, `colunas 3`, `colunas 4` | grade |
| `grupo` | agrupa itens dentro de uma coluna, sem moldura |
| `nota` | texto menor e mais claro |
| `tabela` | tabela (também sai sem o contêiner); `::: tabela {#choices}` dá um identificador à tabela |
| `conferir` | lista com caixas de marcar (`::: conferir` com uma lista de `-` dentro) |

- O `+` depois do nome faz o item entrar com um clique no modo apresentação.
- `{style="…"}`, `{.classe}` e `{#id}` no fim da linha de abertura acrescentam atributos.
- Cada `:::` de abertura precisa do seu `:::` de fechamento.

## Tabelas

```markdown
| Objetivo | Hipótese ou análise | Desfechos |
|---|---|---|
| 2 e 3 | **H1** | Diferença de log-loss [@riley2021] |
| 4 e 6 | **H2** | Transferência negativa | {+}
```

- `{+}` depois da última barra faz a linha entrar com um clique.
- Em listas, `- item {+}` faz o mesmo com o item.

## HTML direto

Um parágrafo que começa com uma marca HTML (`<div`, `<svg`, `<table`…) passa intacto até a próxima linha em branco. Serve para peças visuais únicas, como a cadeia PD × LGD × EAD e os diagramas em SVG, enquanto não viram componentes.

## Componentes interativos

Abas, painéis, grades desenhadas e cronograma são blocos `componente`. O bloco traz os textos e os dados em YAML; a marcação está em `modelo/componentes/NOME.html` e o desenho em `modelo/app.js`.

````markdown
```componente hipoteses
marca: "[§4]"
itens:
- rotulo: H1 Disponibilidade
  titulo: H1 — Disponibilidade local
  texto: |
    Onde há compartilhamento informacional útil, a vantagem média…

    Segundo parágrafo, se houver. {.small .muted}
- rotulo: H2 Heterogeneidade
  titulo: H2 — Heterogeneidade e transferência negativa
  texto: |
    Com o aumento da diferença condicional…
```
````

Os textos aceitam a mesma marcação do resto: `**negrito**`, `[@chave]`, `[§n]`. Em `texto: |`, cada linha começa com dois espaços a mais que o campo, e uma linha em branco separa parágrafos.

| Componente | Onde está | Campos de cada item | Outros campos |
|---|---|---|---|
| `objetivos` | 2 · Objetivos | `rotulo`, `texto` | `marca` (marca da proposta ao fim do painel) |
| `heterogeneidades` | 3 · Três heterogeneidades | `titulo`, `termo`, `texto` | — (são 3; a curva de cada um está no código, na ordem) |
| `ademp` | 4 · ADEMP | `letra`, `nome`, `titulo`, `texto` | `fonte` |
| `entidades` | 5 · Base sintética | `nome`, `grao`, `descricao`, `trancada: sim` (opcional) | — |
| `dgp` | 5 · Famílias de DGP | `rotulo`, `papel`, `titulo`, `texto` | — (são 5; o gráfico de cada um está no código, na ordem) |
| `regimes` | 6 · Regimes R0–R4 | `codigo` (R0 a R4), `nome`, `descricao`, `zero_evento`, `por_que` | `marca` |
| `hipoteses` | 9 · H1–H4 e C1 | `rotulo`, `titulo`, `texto` | `marca` |
| `cronograma` | 11 · Cronograma | `de`, `ate` (meses de 1 a 12), `tarefa` | — |

- Dá para acrescentar ou tirar itens de objetivos, ADEMP, entidades, hipóteses e cronograma. Em heterogeneidades e DGP, o número de itens é fixo, porque cada um tem um desenho próprio no código. Nos regimes, o código diz quais nós do diagrama acendem.
- O build confere campos obrigatórios, quantidades e meses, e aponta a linha do bloco.

## Capa

`00-capa.md` tem `tipo: capa` no cabeçalho e, abaixo, os campos da capa em YAML: `selo`, `titulo` (o trecho em `*itálico*` sai em vermelho), `subtitulo`, os dois botões, as órbitas (`orbita_interna`, `orbita_externa`, `destaques`), `numeros` (lista de `valor` e `texto`), `aviso` e o rodapé.

## Referências

Cada obra é uma entrada do `referencias.bib`:

```bibtex
@article{riley2021,
  author     = {Riley, R. D. and Debray, T. P. A. and Collins, G. S.},
  year       = {2021},
  title      = {Minimum sample size for external validation of a clinical prediction model with a binary outcome},
  journal    = {Statistics in Medicine},
  volume     = {40},
  number     = {19},
  pages      = {4230--4251},
  doi        = {10.1002/sim.9025},
  temas      = {cal, inf, low},
  origem     = {v5}
}
```

- O build gera a referência em APA, a citação curta ("Riley et al., 2021"), o ano da linha do tempo e o nó do grafo.
- `temas`: eixos do grafo (`cont`, `fonte`, `low`, `transf`, `sim`, `alg`, `cal`, `inf`).
- `origem`: `v5` (literatura da proposta), `norma` (norma ou fonte oficial) ou `apoio` (apoio metodológico adicional, com borda tracejada).
- `shortauthor`: sigla do autor institucional (`BCB`). Duas obras do mesmo autor e ano recebem `a` e `b` na ordem do arquivo.
- `apa`: texto APA escrito à mão (com `*itálico*`) para tipos que o formatador não cobre, como normas e conjuntos de dados.
- A ordem das entradas é a ordem dos nós no grafo.

## Conferir que o visual não mudou

Com o `.venv` do projeto:

```powershell
.venv\Scripts\python docs\apresentacao\ferramentas\capturar.py docs\index.html C:\temp\depois
.venv\Scripts\python docs\apresentacao\ferramentas\capturar.py --comparar C:\temp\antes C:\temp\depois
```

A primeira linha fotografa cada bloco nos dois modos. A segunda aponta os blocos que mudaram. O grafo pode variar um pouco entre duas capturas, porque a simulação de forças nem sempre para no mesmo ponto.
