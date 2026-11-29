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

```componente regimes
marca: "[§6.7]"
itens:
- codigo: R0
  nome: Referência simples
  descricao: |
    Taxa agregada comparável ao evento e ao horizonte, ou estimativa suavizada fundamentada nas informações disponíveis na data-base.
  zero_evento: |
    Aplicável se houver base documentada; sem ela, registra-se indisponibilidade.
  por_que: |
    Dá o piso de comparação: um modelo só é útil se superar a referência simples.
- codigo: R1
  nome: Local
  descricao: Modelo ajustado apenas com o desenvolvimento do destino.
  zero_evento: Pode ser não estimável sem regularização ou prior apropriado.
  por_que: |
    É o comparador da transferência negativa: transferir só vale se não piorar o local.
- codigo: R2
  nome: Agrupado
  descricao: Modelo único com dados de origem e destino elegíveis.
  zero_evento: Executável quando houver eventos na origem.
  por_que: |
    Representa o compartilhamento mais simples de informação, sem tratar as carteiras como distintas.
- codigo: R3
  nome: Transferido
  descricao: Treinado na origem e aplicado no destino sem atualização.
  zero_evento: Executável; a calibração local não pode ser comprovada sem rótulos.
  por_que: |
    Isola o efeito de usar o modelo alheio sem adaptação; continua disponível com zero evento local.
- codigo: R4
  nome: Transferido + recalibração
  descricao: |
    Modelo da origem atualizado com intercepto e, quando suportado, inclinação estimados no destino, com estabilização.
  zero_evento: |
    A adaptação supervisionada pode ser não estimável; retorna a R3 ou a atualização por prior documentado.
  por_que: |
    Com amostra local pequena, atualizações simples de intercepto e inclinação são preferíveis à reestimação completa [@steyerberg2004].
```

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
