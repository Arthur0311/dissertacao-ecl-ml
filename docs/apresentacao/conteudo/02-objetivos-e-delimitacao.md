---
titulo: Objetivos e delimitação
descricao: Objetivo geral, sete objetivos específicos e as fronteiras do que a pesquisa afirma
icone: target
---

## Objetivos
### Objetivo geral e objetivos específicos

Avaliar, por simulações de Monte Carlo com carteiras de crédito sintéticas, como disponibilidade de dados locais, heterogeneidade entre carteiras e complexidade dos algoritmos influenciam a qualidade da PD em 12 meses obtida por estratégias com e sem transferência de aprendizado, examinando a repercussão na perda esperada simulada [§2.1]. {.lead2}

```componente objetivos
marca: "[§2.2]"
itens:
- rotulo: 1 Cenários
  texto: |
    **Construir cenários** de carteiras sintéticas com diferentes históricos, perfis de tomadores e relações de risco, utilizando estatísticas públicas brasileiras para fundamentar características agregadas selecionadas.
- rotulo: 2 Comparar
  texto: |
    **Comparar** as estimativas de PD de 12 meses de modelos locais, transferidos e recalibrados com as referências disponíveis em cada cenário, avaliando também o treinamento agrupado quando houver acesso aos dados individuais da origem.
- rotulo: 3 Informação local
  texto: |
    **Examinar** como o número de tomadores, a extensão do histórico e a quantidade de eventos locais observados afetam a viabilidade e o desempenho de cada estratégia.
- rotulo: 4 Heterogeneidade
  texto: |
    **Analisar** como diferenças de composição, nível de risco e relação entre os atributos e a inadimplência afetam a transferência entre carteiras.
- rotulo: 5 Algoritmo
  texto: |
    **Avaliar** como a complexidade do algoritmo interage com a disponibilidade de dados e a estrutura do risco, comparando regressão logística regularizada e *gradient boosting* sob diferentes mecanismos geradores.
- rotulo: 6 Condições
  texto: |
    **Identificar** as condições em que cada estratégia produz melhores probabilidades na carteira de destino, considerando desempenho preditivo, calibração, erro frente à PD de referência e estabilidade entre replicações.
- rotulo: 7 Perda esperada
  texto: |
    **Quantificar** a repercussão dos erros de PD sobre a perda esperada simulada, sob premissas comuns de exposição, recuperação e desconto.
```

## Delimitação
### Delimitação: o que está dentro e o que está fora

::: colunas 3
::: caixa +
[selo a: Objeto estatístico]
PD do primeiro atraso superior a 90 dias em até 12 meses, para contratos sem o evento na data-base. É *proxy* operacional [§1.4].
:::

::: caixa +
[selo a: População]
Instituições e carteiras **virtuais**, com perfis estilizados. Não é amostra representativa de instituições brasileiras [§1.4].
:::

::: caixa +
[selo a: Fontes]
Leiaute público do Documento 3040, agregados do SCR.data, séries macroeconômicas públicas e literatura [@doc3040; @scrdata].
:::
:::

::: colunas 2 {style="margin-top:14px"}
::: porque + {style="margin-top:0"}
**Por que 90 dias e 12 meses?**
A IFRS 9 adota a presunção refutável de que a inadimplência não ocorre depois de 90 dias de atraso e define a perda esperada de 12 meses a partir dos eventos de inadimplência possíveis nesse horizonte [@ifrs9]. O horizonte único permite comparação uniforme entre métodos; 3 e 6 meses ficam como sensibilidade [§1.4].
:::

::: limite + {style="margin-top:0"}
**Exclusões.** Validação regulatória para instituições concretas, ECL por toda a vida em dados reais, balanço integral, piso de provisão por carteira C1–C5, inferência sobre decisões gerenciais e produto comercial. LGD e EAD não são modeladas por ML [§1.4].
:::
:::
