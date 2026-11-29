---
titulo: Fatores e regimes
descricao: O que é manipulado, os cinco regimes de estimação, os dois algoritmos e a validação temporal
icone: sliders
---

## Fatores experimentais
### Três fatores manipulados

::: colunas 3
::: caixa +
[selo a: Disponibilidade local]
Número de tomadores, número de eventos e extensão do histórico, variados separadamente quando possível. Malha candidata para o piloto: <b class="mono">0 · 5 · 20 · 50 · 200</b> eventos maturados, e níveis maiores [§6.6].
:::

::: caixa +
[selo a: Heterogeneidade]
Taxa-base (interceptos), composição (distribuição dos atributos e suporte) e relação condicional (coeficientes, interações ou funções). As diferenças de parâmetros são a verdade experimental [§6.6].
:::

::: caixa +
[selo a: Algoritmo]
Regressão logística regularizada e *gradient boosting*, com protocolo comparável de seleção de hiperparâmetros. O custo observado é reportado à parte [§6.6].
:::
:::

::: colunas 2
::: porque +
**Por que contar eventos, e não só contratos?**
O desempenho de modelos de risco binário depende do número de eventos e da fração de eventos, não apenas do total de observações [@vansmeden2019]; a precisão das medidas de calibração também [@riley2021].
:::

::: porque +
**Por que desenho fracionário?**
O desenho fatorial completo pode ser inviável computacionalmente, e desenhos parciais são admitidos desde que declarados [@morris2019]. A proposta parte de dois níveis por fator e amplia só as regiões de mudança relevante, sem usar o resultado final reservado [§6.6].
:::
:::

## Regimes R0–R4
### Cinco regimes de estimação

<div class="tabs" id="regTabs" role="tablist"></div>

::: colunas 2
<svg class="pl rg" id="regSvg" viewBox="0 -26 640 270" role="img" aria-label="Fluxo de dados de cada regime">
  <path class="e" id="eRP" d="M545 28 L545 98"/><path class="e" id="eOM" d="M180 51 L250 51"/><path class="e" id="eDM" d="M180 188 C218 188 212 62 250 62"/><path class="e" id="eDC" d="M180 205 L250 205"/><path class="e" id="eMP" d="M400 51 C438 51 432 118 470 118"/><path class="e" id="eMC" d="M325 78 L325 172"/><path class="e" id="eCP" d="M400 199 C438 199 432 132 470 132"/>
  <g class="nd" id="nO"><rect x="20" y="24" width="160" height="54" rx="12"/><text x="100" y="47">Origem</text><text x="100" y="64" style="font-size:10.5px;font-weight:400">muitos dados</text></g>
  <g class="nd" id="nD"><rect x="20" y="172" width="160" height="54" rx="12"/><text x="100" y="195">Destino</text><text x="100" y="212" style="font-size:10.5px;font-weight:400">desenvolvimento local</text></g>
  <g class="nd" id="nM"><rect x="250" y="24" width="150" height="54" rx="12"/><text x="325" y="55">Modelo de PD</text></g>
  <g class="nd" id="nC"><rect x="250" y="172" width="150" height="54" rx="12"/><text x="325" y="195">Recalibração</text><text x="325" y="212" style="font-size:10.5px;font-weight:400">intercepto e inclinação</text></g>
  <g class="nd" id="nR"><rect x="470" y="-20" width="150" height="48" rx="12"/><text x="545" y="0">Referência agregada</text><text x="545" y="16" style="font-size:10.5px;font-weight:400">taxa na data-base</text></g>
  <g class="nd" id="nP"><rect x="470" y="98" width="150" height="54" rx="12"/><text x="545" y="121">PD no destino</text><text x="545" y="138" style="font-size:10.5px;font-weight:400">teste futuro</text></g>
</svg>

<div class="box panel" id="regPanel" aria-live="polite"></div>
:::

R1 a R4 são avaliados com os dois algoritmos, quando a arquitetura do regime comportar. Reponderação por importância, atualização bayesiana e modelo hierárquico parcial são extensões condicionadas ao piloto [§6.7]. {.small .muted style="margin-top:8px"}

## Algoritmos
### Dois algoritmos, sem presumir um vencedor

::: colunas 2
::: caixa +
[selo b: Regressão logística regularizada]
Referência estatística transparente [§3.2]. É o padrão de comparação em *credit scoring* [@lessmann2015], e a penalização é recomendada quando há poucos eventos [@pavlou2015].
:::

::: caixa +
[selo a: Gradient boosting]
Combina árvores de decisão em sequência e capta não linearidades e interações [@friedman2001]. Métodos de *ensemble* estão entre os avaliados em comparações amplas de classificadores de crédito [@lessmann2015].
:::
:::

::: colunas 2
::: porque +
**Por que não assumir que o mais complexo vence?**
Ganhos de classificadores sofisticados sobre métodos simples podem ser menores na prática do que em comparações controladas, inclusive por mudança da população [@hand2006]. A superioridade é objeto de teste (H4), não premissa [§3.2, §4].
:::

::: porque +
**Por que medir calibração dos dois?**
Métodos de *boosting* podem produzir probabilidades distorcidas mesmo quando ordenam bem [@niculescu2005]. Como a perda esperada usa o nível da probabilidade, comparar só a discriminação seria insuficiente [@vancalster2019].
:::
:::

## Validação temporal
### Treino, ajuste e teste separados no tempo

<div class="tl" aria-hidden="true"><span class="win">resultado 12 m</span><div class="dv">Desenvolvimento</div><div class="em">embargo</div><div class="va">Validação interna</div><div class="em">embargo</div><div class="te">Teste futuro, sem reuso</div></div>

Cada data-base de treino precisa de 12 meses de resultado. As datas-base cuja janela invade a validação ou o teste são excluídas ou separadas por embargo [§6.8]. {.small .muted}

::: colunas 3
::: caixa +
#### Rótulos maturados
O rótulo de primeiro evento em 12 meses exige maturação completa do horizonte ou tratamento explícito de censura.
:::

::: caixa +
#### Um tomador, um domínio
O identificador de tomador controla a dependência entre contratos; ninguém aparece em origem e destino.
:::

::: caixa +
#### Tudo dentro da janela
Transformações, imputação, seleção, reponderação e recalibração ocorrem só com dados permitidos, sem a PD verdadeira.
:::
:::

::: porque +
**Por que separar cronologicamente?**
O poder preditivo se avalia fora da amostra [@shmueli2010]. Usar informação que não estaria disponível no momento da previsão é vazamento e infla o desempenho estimado [@kaufman2012].
:::
