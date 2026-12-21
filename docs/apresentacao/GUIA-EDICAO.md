# Guia de edição da apresentação

A apresentação é montada pelo `build.py` a partir de três fontes:

| Onde | O quê |
|---|---|
| `conteudo/NN-nome.md` | o texto de cada seção, em Markdown; `NN` dá a ordem |
| `../proposta/v7.6/referencias.bib` e `temas.json` | as obras citadas |
| `modelo/` | o design: página, estilo e comportamento |

Depois de editar, rode na raiz do repositório:

```powershell
python docs/apresentacao/build.py
```

O build gera `docs/index.html` e para com uma mensagem `arquivo:linha` se algo estiver errado (citação sem obra, contêiner desconhecido, bloco repetido).

Marque os blocos comuns aos dois percursos com `## Título {.essencial}`. No grafo, use `{.largo .essencial}`. Cada seção deve ter ao menos um bloco comum e fazer sentido na leitura essencial sem depender de abas. Os demais blocos entram apenas na exploração completa. A numeração dos blocos segue a versão completa para facilitar a consulta entre percursos.

Todo o texto da apresentação está nos arquivos de `conteudo/`: a capa, as 16 seções e os textos dos componentes interativos. O HTML direto que sobrou nas seções desenha ilustrações matemáticas (curva de calibração, erro de Monte Carlo, carteira fictícia da ECL, laboratório de Monte Carlo e grafo); os rótulos dos controles dessas ilustrações ficam ali mesmo, e o cálculo fica em `modelo/app.js`.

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
| `[§1.1]`, `[§1.4, §3.1, §7.2]` | marca da proposta, com a dica "Proposta v7.6, seção…" |
| `[§4](Proposta v7.6, seção 4, matriz de amarração)` | marca com dica escrita à mão |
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
| `objetivos` | 5 · Objetivos | `rotulo`, `texto` | `marca` (marca da proposta ao fim do painel) |
| `heterogeneidades` | 3 · Três heterogeneidades | `titulo`, `termo`, `texto` | — (são 3; a curva de cada um está no código, na ordem) |
| `ademp` | 7 · ADEMP | `letra`, `nome`, `titulo`, `texto` | `fonte` |
| `entidades` | 7 · Informação disponível | `nome`, `grao`, `descricao`, `trancada: sim` (opcional) | — |
| `dgp` | 7 · Funções e controles | `rotulo`, `papel`, `titulo`, `texto` | — (são 5; o gráfico de cada um está no código, na ordem) |
| `regimes` | 9 · Estratégias de estimação | `codigo` (R0, RB, RB2, R1 a R5), `nome`, `descricao`, `zero_evento`, `por_que` | `marca` |
| `hipoteses` | 10 · H1–H4 e C1 | `rotulo`, `titulo`, `texto` | `marca` |
| `cronograma` | 14 · Cronograma | `de`, `ate` (meses de 1 a 12), `tarefa` | — |

- Dá para acrescentar ou tirar itens de objetivos, ADEMP, entidades, hipóteses e cronograma. Em heterogeneidades e DGP, o número de itens é fixo, porque cada um tem um desenho próprio no código. Nos regimes, o código diz quais nós do diagrama acendem.
- O build confere campos obrigatórios, quantidades e meses, e aponta a linha do bloco.

## Capa

`00-capa.md` tem `tipo: capa` no cabeçalho e, abaixo, os campos da capa em YAML: `selo`, `titulo` (o trecho em `*itálico*` sai em vermelho), `subtitulo`, os dois botões, as órbitas (`orbita_interna`, `orbita_externa`, `destaques`), `numeros` (lista de `valor` e `texto`), `aviso` e o rodapé.

## Referências

Edite a bibliografia de `docs/proposta/v7.6/referencias.bib` em sintaxe BibTeX. A apresentação usa apenas as chaves selecionadas em `docs/apresentacao/temas.json`. Cada chave recebe uma lista de temas. O primeiro indica onde a obra aparece no grafo.

Os temas são `cont` (contabilidade), `fonte` (dados), `low` (poucos eventos), `transf` (transferência), `sim` (simulação), `alg` (algoritmos), `cal` (calibração) e `inf` (inferência). Os rótulos abreviados de fontes oficiais ficam em ROTULOS no arquivo de construção. Cada entrada precisa de DOI ou URL. Uma citação desconhecida interrompe a construção.

## Conferir que o visual não mudou

Com o `.venv` do projeto:

```powershell
.venv\Scripts\python docs\apresentacao\ferramentas\capturar.py docs\index.html C:\temp\depois
.venv\Scripts\python docs\apresentacao\ferramentas\capturar.py --comparar C:\temp\antes C:\temp\depois
```

A primeira linha fotografa cada bloco nos dois modos. A segunda aponta os blocos que mudaram. O grafo pode variar um pouco entre duas capturas, porque a simulação de forças nem sempre para no mesmo ponto.
