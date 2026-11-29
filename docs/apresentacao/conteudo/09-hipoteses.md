---
titulo: Hipóteses
descricao: H1 a H4, o desdobramento contábil C1, a matriz de amarração e a fronteira de utilidade
icone: bulb
---

## H1–H4 e C1
### Quatro hipóteses e um desdobramento contábil

Estimando central: a diferença esperada de desempenho preditivo entre métodos na população de teste do destino, sob mecanismo gerador fixado [§4]. {.lead2}

```componente hipoteses
marca: "[§4]"
itens:
- rotulo: H1 Disponibilidade
  titulo: H1 — Disponibilidade local
  texto: |
    Onde há compartilhamento informacional útil, a vantagem média do modelo transferido e adaptado sobre o local tende a **diminuir** com o aumento do número de eventos disponíveis no destino.

    Teste: contraste pareado de *log-loss* em função da disponibilidade. A relação não é imposta como monotônica e pode não se verificar em todos os DGPs. {.small .muted}
- rotulo: H2 Heterogeneidade
  titulo: H2 — Heterogeneidade e transferência negativa
  texto: |
    Com o aumento da diferença condicional entre carteiras, a frequência e/ou a magnitude da transferência negativa tendem a **aumentar**, sobretudo quando a adaptação não recupera as relações específicas do destino.

    Teste: contrastes pareados sob níveis controlados de heterogeneidade de composição e de relação condicional. {.small .muted}
- rotulo: H3 Recalibração
  titulo: H3 — Recalibração
  texto: |
    Quando as carteiras diferem predominantemente em taxa-base, o transferido com recalibração local tende a ter **melhor calibração média** que o transferido sem adaptação, desde que haja informação local suficiente.

    A hipótese não presume correção adequada de diferenças condicionais. {.small .muted}
- rotulo: H4 Algoritmo
  titulo: H4 — Especificação do algoritmo
  texto: |
    A vantagem relativa entre *gradient boosting* e regressão logística regularizada depende **conjuntamente** do tamanho amostral e do mecanismo gerador. Prevê-se ausência de superioridade sistemática do algoritmo complexo em DGPs logísticos, com vantagem potencial em DGPs não lineares com informação suficiente.

    Teste: interação entre algoritmo, volume local e tipo de DGP. {.small .muted}
- rotulo: C1 Contábil
  titulo: C1 — Desdobramento contábil pré-especificado
  texto: |
    Diferenças de PD entre métodos produzem diferenças no erro da ECL sintética; a magnitude depende da distribuição das exposições, das recuperações e do desconto.

    Análise predominantemente quantitativa e descritiva, com intervalos de Monte Carlo e sensibilidade às hipóteses do simulador. {.small .muted}
```

::: limite
**Hipóteses dependentes de cenário.** Os sinais podem variar entre DGPs. Resultados discrepantes são interpretados como dependência das condições de geração, não como inconsistência a ocultar [§4].
:::

## Matriz de amarração

| Objetivo | Hipótese ou análise | Fatores manipulados | Desfechos |
|---|---|---|---|
| 1 | Verificação do DGP | Família de DGP, parâmetros, sementes | Taxas agregadas, eventos, distribuições |
| 2, 3 e 6 | Cenário sem modelo externo | Histórico e eventos locais | Viabilidade de R0 e R1; diferença pareada de log-loss |
| 2 e 3 | **H1** | Volume local e número de eventos | Diferença de log-loss, calibração |
| 4 e 6 | **H2** | Composição e diferença condicional | Transferência negativa, desempenho |
| 2 e 4 | **H3** | Diferença de taxa-base e tamanho local | Calibração média; log-loss |
| 5 | **H4** | Complexidade × DGP × volume | Diferença de desempenho |
| 7 | **C1** | Exposição, LGD, recuperação, desconto | Desvio da ECL estimada frente à verdadeira simulada |
| 6 | Regra de seleção | Condições conhecidas de treino | Arrependimento e frequência de acerto |

Unidade de inferência: replicação de Monte Carlo × cenário; para a regra de seleção, novas replicações independentes [§4](Proposta v5, seção 4, matriz de amarração). {.small .muted style="margin-top:8px"}

## Fronteira e regra de seleção
### Fronteira de utilidade e regra de seleção

::: colunas 2
::: caixa +
[selo a: Resultado derivado]
#### Fronteira de utilidade
Ponto ou faixa de disponibilidade em que o contraste esperado entre a estratégia adaptada e a local cruza zero ou a margem de irrelevância prática. Sem cruzamento na região testada, registra-se **“não identificado no domínio experimental”**, sem extrapolar [§4].
:::

::: caixa +
[selo a: Contribuição metodológica]
#### Regra experimental de seleção
Usa só o que se conhece antes de estimar o destino: volume local, eventos maturados, duração do histórico e distância de composição. Não usa as diferenças condicionais que só o simulador conhece [§6.11].
:::
:::

::: colunas 2
::: porque +
**Por que medir arrependimento?**
A regra é comparada ao local, ao transferido e a um oráculo retrospectivo que escolhe o melhor método conhecendo o desempenho de teste. A distância ao oráculo é o arrependimento, critério clássico da teoria da decisão [@savage1951]. O oráculo não é aplicável por instituição real [§6.11].
:::

::: porque +
**Por que testar em novas replicações?**
A regra é ajustada em replicações de desenvolvimento e testada em replicações geradas com sementes independentes, para não escolher o vencedor conhecendo o conjunto de avaliação [§6.8] [@kaufman2012].
:::
:::

::: limite +
Se as condições observáveis não permitirem prever qual regime é melhor, esse resultado será relatado. Não há compromisso de produzir um seletor universal [§6.11].
:::
