# Plano: sistema de edição da apresentação

**Estado:** aprovado em 29/11/2026, com as recomendações D-01 a D-05 · E01 a E04 feitas (texto, capa e 8 componentes em Markdown); E05 quase completa; E06 não iniciada
**Objetivo:** editar textos, tabelas, cartões, componentes e referências da apresentação sem mexer no código. O visual atual não muda.

## 1. Situação hoje

- Todo o conteúdo está escrito à mão em `apresentacao-fragmento-artefato.html` (cerca de 1.300 linhas), junto com o estilo e o comportamento.
- Os 38 blocos de conteúdo são `<article class="slide">`. As aberturas de seção e os cartões da capa são gerados pelo script a partir de `data-title` e `data-desc`.
- As 33 referências estão numa lista `REFS` dentro do JavaScript, já formatadas em APA. As 66 citações são `<cite data-r="chave">`.
- Os textos de abas e painéis (objetivos, ADEMP, DGP, regimes, hipóteses, entidades) estão em listas JavaScript, misturados à lógica.
- `build.py` só acrescenta o esqueleto do documento.

## 2. Como fica

```
docs/apresentacao/
  conteudo/
    00-capa.md
    01-contexto-e-problema.md
    ...
    12-escolhas-e-referencias.md
  modelo/
    estilo.css               ← o CSS de hoje, sem mudança visual
    base.html                ← esqueleto: barra, sumário, barra da apresentação
    componentes/             ← um arquivo JS por componente interativo
  build.py                   ← lê, valida e monta docs/index.html
referencias.bib              ← na raiz: fonte única das obras (serve também ao LaTeX)
```

A separação de responsabilidades:

| Camada | O que guarda | Quem edita |
|---|---|---|
| Markdown | textos, tabelas, cartões, citações, ordem dos blocos, dados dos componentes | o Arthur, no dia a dia |
| `.bib` | as obras citadas | o Arthur ou o gerenciador de referências |
| Modelo e componentes | aparência, animações, interação | só quando se quer mudar o design |

## 3. A sintaxe do Markdown

### 3.1 Seção e bloco

Cada arquivo é uma seção. O cabeçalho em YAML dá o que hoje está em `data-title`, `data-desc` e `data-ic`. Cada `##` é um bloco (slide).

```markdown
---
titulo: Contexto e problema
descricao: Da PD à perda esperada, o dilema entre dados locais e informação emprestada, e a questão de pesquisa
icone: compass
---

## PD não é ECL
### A PD é um componente da perda esperada, não a perda esperada

Texto corrido normal, com **negrito**, *itálico* e listas.
```

- O `##` é o nome curto que aparece no sumário e na barra da apresentação (`data-t`).
- O `###` logo abaixo é o título grande do bloco (o `h3` de hoje). Se faltar, usa o `##`.
- Atributos opcionais no `##`: `## Grafo de referências {largo}` deixa o bloco largo; `{id=grafo}` dá um endereço fixo.

### 3.2 Citações e marcas da proposta

| Escrevo | Vira |
|---|---|
| `[@ifrs9]` | o botão de citação "IASB, 2014", com o cartão da referência e o "Ver no grafo" |
| `[@morris2019; @burton2006]` | duas citações lado a lado |
| `[§1.1]` | a marca `§1.1` com a dica "Proposta v5, seção 1.1" |
| `[§1.4, §3.1, §7.2]` | uma marca com as três seções |

O build acusa erro se a chave não existir no `.bib`.

### 3.3 Blocos de layout (contêineres `:::`)

Cada modelo visual da apresentação tem um nome. O texto dentro continua Markdown comum.

```markdown
::: colunas 2
::: caixa +
#### O que a norma contábil pede da mensuração
A perda esperada deve refletir um valor imparcial… [@ifrs9]
:::
::: caixa +
#### O que isso implica para o estudo
A PD não se confunde com a ECL… [§1.1]
:::
:::

::: porque +
**Por que estimar só a PD por ML?**
Para isolar um único componente… [§1.4, §3.1, §7.2]
:::
```

- O `+` depois do nome marca um passo: no modo apresentação, o item entra com um clique (o `data-step` de hoje).
- Nomes previstos, um para cada modelo que existe hoje:

| Nome no Markdown | Modelo de hoje | Uso |
|---|---|---|
| `caixa` | `.box` | quadro com título e texto |
| `porque` | `.why` | quadro "Por que", com justificativa e fonte |
| `limite` | `.limit` | quadro de limite ou ressalva |
| `colunas 2`, `colunas 3`, `colunas 4` | `.g2`, `.g3`, `.g4` | grade de quadros ou cartões |
| `cadeia` | `.chain` | PD × LGD × EAD, com operadores |
| `etapas` | `.pipe` | fluxo numerado |
| `numeros` | `.tiles` e `.stats` | números grandes com legenda |
| `lista-conferir` | `.chk` | lista com caixas de marcar |
| `nota` | `.small.muted` | observação em letra menor |

Exemplo de números:

```markdown
::: numeros
- **5** regimes de estimação comparados (R0–R4)
- **12 m** horizonte principal da PD de primeiro evento
- **0** microdados reais de instituições utilizados
:::
```

### 3.4 Tabelas

A tabela é escrita como tabela comum de Markdown. Por padrão ela já sai no modelo da apresentação (`.tw`, com rolagem lateral no celular). Variações vão num contêiner:

```markdown
::: tabela {modelo=amarracao}
| Objetivo | Hipótese ou análise | Fatores manipulados | Desfechos |
|---|---|---|---|
| 2 e 3 | **H1** | Volume local e número de eventos | Diferença de log-loss, calibração |
| 4 e 6 | **H2** | Composição e diferença condicional | Transferência negativa, desempenho |
:::
```

- `modelo` escolhe a aparência (por exemplo `escolhas`, para o quadro-resumo com a coluna de base em selos).
- Uma célula pode ter citações (`[@morris2019]`), marcas `[§6.4]` e selos (`{selo: v5}`).

### 3.5 Cartões

```markdown
::: cartoes 3
### Base {ícone=chart}
Diferença na taxa média de inadimplência entre carteiras.
[@moreno2012]

### Composição
Perfis de tomadores diferentes, com a mesma relação de risco.

### Condicional
A relação entre características e risco muda.
:::
```

Cada `###` dentro de `cartoes` vira um cartão.

### 3.6 Componentes interativos e gráficos

Os componentes (abas dos regimes, curva de calibração, laboratório de Monte Carlo, gráfico do erro-padrão, cronograma, grafo) continuam sendo código, porque é ali que ficam as animações e a matemática. O Markdown só diz **qual componente** entra no bloco e passa **os textos e os dados** em YAML:

````markdown
```componente abas
- rotulo: 1 Cenários
  texto: |
    **Construir cenários** de carteiras sintéticas com diferentes históricos…
- rotulo: 2 Comparar
  texto: |
    **Comparar** as estimativas de PD de 12 meses… [@suryanto2022]
```
````

````markdown
```componente cronograma
inicio: 2026-12
meses: 12
tarefas:                 # datas ilustrativas
  - nome: Mini revisão sistemática
    de: 2026-12
    ate: 2027-02
  - nome: Simulador e piloto
    de: 2027-02
    ate: 2027-05
    cor: azul
```
````

Para gráficos simples de dados, um componente genérico (valores ilustrativos):

````markdown
```componente grafico
tipo: barras            # barras | linhas | pontos
titulo: Excesso médio de log-loss por regime
eixo_y: diferença de log-loss
series:
  - rotulo: R3
    valores: [0.012, 0.008, 0.003]
categorias: [20 eventos, 50 eventos, 100 eventos]
```
````

- Cada componente tem um esquema: o build confere os campos obrigatórios e os tipos e aponta a linha do erro.
- Os componentes de hoje que só existem uma vez (laboratório de Monte Carlo, curva de calibração, diagrama dos regimes) viram componentes com nome próprio. Os parâmetros e textos vão para o YAML, e o desenho fica no JS.
- Um componente novo exige código uma vez. Depois, aparece em qualquer bloco só com o Markdown.

### 3.7 Referências

- `referencias.bib` guarda as obras em BibTeX, com DOI e URL.
- O build gera a lista em APA 7, o rótulo curto ("Riley et al., 2021"), o ano da linha do tempo e o grafo.
- Os campos que o `.bib` não tem viram campos próprios: `temas` (os eixos do grafo) e `origem` (`v5`, `norma` ou `apoio`, as três cores de hoje).
- Pode ser o mesmo arquivo usado pelo projeto em LaTeX, para as duas peças citarem as mesmas obras.

## 4. O que o build faz

1. Lê o `.bib` e os arquivos de `conteudo/`, na ordem do número do arquivo.
2. Converte o Markdown e os contêineres no HTML dos modelos de hoje (mesmas classes e mesma estrutura).
3. Monta a lista `REFS` e os dados de cada componente.
4. Valida e para com mensagem clara se houver: citação sem obra, obra nunca citada (aviso), contêiner desconhecido, componente sem campo obrigatório, `##` repetido.
5. Escreve `docs/index.html`.

Sem dependências novas: o leitor do Markdown e o do BibTeX são do próprio `build.py` (só biblioteca padrão do Python). A saída fica sob controle total, o que permite garantir o mesmo HTML de hoje. A captura de tela usa o Playwright do `.venv` com o Edge do sistema.

## 5. Etapas

| Etapa | O que entrega | Como se comprova |
|---|---|---|
| E01 Fundação do build | `build.py` novo, pasta `modelo/`, `.bib` com as 33 obras, citações e marcas | build roda com um arquivo de exemplo |
| E02 Linha de base visual | captura de tela de cada um dos 51 blocos nos dois modos, antes da migração | imagens guardadas fora do repositório |
| E03 Migrar o texto | seções 1 a 12 em Markdown, com `caixa`, `porque`, `colunas`, tabelas e cartões | o HTML gerado bate com o de hoje; capturas iguais às da E02 |
| E04 Extrair os componentes | abas, cronograma, regimes, calibração, laboratório, gráficos e grafo lendo dados do Markdown | capturas iguais; interação testada no navegador |
| E05 Validação e guia | mensagens de erro, aviso de obra não citada e um guia curto de edição com exemplos de cada modelo | um erro proposital de cada tipo é apontado |
| E06 (opcional) Edição pelo navegador | modo de edição: clicar num texto, corrigir e exportar o trecho de Markdown | depende da decisão D-04 |

A comparação da E03 e da E04 é feita bloco a bloco, por captura de tela. Assim se garante que nenhuma linha do design mudou.

## 6. Decisões para aprovar

| # | Pergunta | Recomendação |
|---|---|---|
| D-01 | Python ou Node para o build? | Python: já é o que o `build.py` e as tabelas do LaTeX usam |
| D-02 | Um arquivo por seção ou por bloco? | Por seção: 12 arquivos, fáceis de achar pelo número |
| D-03 | O `.bib` é o mesmo do projeto LaTeX? | Sim, um `referencias.bib` na raiz, lido pelos dois |
| D-04 | Fazer a edição pelo navegador (E06)? | Depois: avaliar quando E01 a E05 estiverem em uso |
| D-05 | Chaves das citações | Padrão `sobrenomeano` (as de hoje, como `riley2021`), para não reescrever nada |

## 7. Como ficou a E04 (29/11/2026)

- Viraram blocos `componente`, com os textos no Markdown: `objetivos`, `ademp`, `hipoteses`, `heterogeneidades`, `dgp`, `entidades`, `regimes` e `cronograma`. A capa virou `00-capa.md`, com `tipo: capa`.
- Ficaram em código as ilustrações matemáticas: curva de calibração, pontos da realização, erro de Monte Carlo, carteira fictícia da ECL, laboratório de Monte Carlo, janela da validação temporal e grafo. Elas não têm dados a editar, só parâmetros de desenho; os rótulos dos controles ficam no HTML direto da seção.
- O componente genérico `grafico` da seção 3.6 não foi feito: nenhum gráfico atual se alimenta de uma tabela de dados. Entra quando houver resultados do simulador para mostrar.
- O YAML dos componentes é lido por um leitor próprio do `build.py` (subconjunto documentado no guia), porque o Python do sistema não tem `pyyaml`.
- Conferência: `ferramentas/comparar_componentes.py` clica em cada aba das duas versões e comparou 42 trechos, todos iguais; as capturas dos 51 blocos também batem.

