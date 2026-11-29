---
titulo: Medidas e inferência
descricao: O que é medido, por que cada medida, e como a incerteza de Monte Carlo é tratada
icone: bars
---

## Medidas de desempenho
### O que é medido, e por quê

| Medida | Papel | Por que foi escolhida |
|---|---|---|
| **Log-loss** no destino | Primária | É regra de pontuação estritamente própria: em expectativa, é minimizada pela probabilidade verdadeira, de modo que não premia previsões distorcidas [@gneiting2007]. | {+}
| **Escore de Brier** | Complementar | Também é regra própria, em escala quadrática [@brier1950; @gneiting2007]. | {+}
| **Intercepto, inclinação e curva** de calibração | Calibração observada | Separam erro de nível, de dispersão e de forma [@vancalster2019]. | {+}
| **AUC-ROC** | Complementar | Mede só a ordenação; não informa o nível da probabilidade [@vancalster2019]. | {+}
| **Erro frente à PD verdadeira** (médio, absoluto, quadrático) | Verdade conhecida | Só a simulação permite; o viés é calculado ao longo das replicações [@morris2019] [§6.9]. | {+}
| **Frequência de transferência negativa** | Risco da estratégia | Operacionaliza o conceito de transferência que piora o desempenho [@panyang2010], com margem pré-especificada. | {+}
| **Custo operacional** | Descritivo | Tempo, memória e decisões de ajuste; não sustenta afirmações sobre custo comercial [§6.9]. | {+}

## Três grandezas
### Três grandezas que não se confundem

::: colunas 3
::: caixa
[selo g: PD verdadeira]
<div class="f" style="margin:4px 0">PD<sup>*</sup><sub>12,i</sub></div>

Produzida pelo DGP. Só o simulador conhece. {.small}
:::

::: caixa
[selo a: PD estimada]
<div class="f" style="margin:4px 0"><span class="hat">PD</span><sub>12,i</sub></div>

Saída do modelo. {.small}
:::

::: caixa
[selo b: Evento observado]
<div class="f" style="margin:4px 0">Y<sub>12,i</sub> ∈ {0, 1}</div>

Sujeito à variabilidade aleatória. {.small}
:::
:::

::: colunas 2 {style="margin-top:14px"}
::: caixa
<div class="ctl"><label>PD verdadeira de cada um dos 100 contratos<output id="qPo"></output><input type="range" id="qP" min="1" max="30" step="1" value="8"></label></div>

<div class="dots" id="qDots" aria-hidden="true"></div>

<div style="display:flex;gap:10px;align-items:center"><button class="btn" id="qGo">Sortear outra realização</button><span class="small" id="qMsg" aria-live="polite"></span></div>
:::

::: grupo
Com a mesma PD verdadeira, a taxa observada muda a cada sorteio. A diferença entre PD estimada e evento observado é **erro de previsão realizado**, não medida direta de viés [§7.1].

::: porque {style="margin-top:8px"}
**Por que isso muda o desenho?**
O desvio sistemático é calculado ao longo de replicações independentes, e não a partir de uma única realização binária [§6.9] [@morris2019].
:::
:::
:::

## Incerteza de Monte Carlo
### Replicações, pareamento e erro de Monte Carlo

::: colunas 2
::: grupo
<svg class="pl" id="mcPlot" viewBox="0 0 520 220" role="img" aria-label="Erro-padrão de Monte Carlo em função do número de replicações"></svg>

Erro-padrão de Monte Carlo de uma média = desvio-padrão entre replicações ÷ √(número de replicações) [@morris2019]. Curva em unidades do desvio-padrão; relação matemática, sem dados. {.small .muted}
:::

::: grupo
::: caixa +
#### Unidade de incerteza
A replicação independente. Contratos, tomadores e datas-base dentro de uma replicação não contam como replicações [§6.10].
:::

::: caixa + {style="margin-top:10px"}
#### Comparação pareada
Todos os métodos são avaliados nas mesmas operações de teste de cada replicação; a comparação entre métodos aplicados aos mesmos dados simulados é pareada [@morris2019].
:::

::: caixa + {style="margin-top:10px"}
#### Multiplicidade
Os testes confirmatórios são controlados por procedimento pré-especificado, por exemplo o sequencial de Holm [@holm1979].
:::
:::
:::

::: porque +
**Por que não fixar agora o número de replicações?**
Ele deve ser escolhido para que o erro de Monte Carlo dos contrastes principais seja suficientemente pequeno [@morris2019]. As 100 replicações por condição do piloto são valor ilustrativo, não dimensionamento definitivo [§6.10].
:::

## Critério de adequação
### Critério de adequação com três classes

::: colunas 3
::: caixa + {style="border-color:var(--green)"}
[selo g: Adequada]
O intervalo e as margens de relevância prática permitem concluir a favor.
:::

::: caixa + {style="border-color:var(--accent)"}
[selo a: Inadequada]
O intervalo e as margens permitem concluir contra.
:::

::: caixa + {style="border-color:var(--amber)"}
[selo y: Inconclusiva]
O intervalo ou o número de eventos não permite conclusão. **Não é “adequada por ausência de rejeição”.**
:::
:::

As margens serão fixadas após piloto independente, sem acesso aos resultados confirmatórios [§6.9]. {.small .muted style="margin-top:10px"}

::: porque +
**Por que uma classe “inconclusiva”?**
A precisão das medidas de calibração depende do tamanho da amostra e do número de eventos [@riley2021]. Mesmo milhares de replicações não tornam precisa a calibração de uma carteira individual com poucos eventos; apenas descrevem o comportamento esperado do método sob o DGP. A frequência de falha, não estimação ou inconclusão é resultado substantivo [§6.10].
:::
