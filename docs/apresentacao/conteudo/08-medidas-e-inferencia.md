---
titulo: Medidas e inferência
descricao: A diferença entre perdas, a incerteza das simulações e as condições para declarar equivalência
icone: bars
---

## Desempenho
### Como saber se uma previsão melhorou?

| Medida | O que revela | Como interpretar |
|---|---|---|
| **Perda logarítmica esperada** | Qualidade da probabilidade | É mínima quando a previsão coincide com o risco verdadeiro. Será a medida principal. [@gneiting2007] | {+}
| **Calibração** | Concordância das probabilidades com as frequências | Intercepto e inclinação ajudam a distinguir erros de nível e dispersão. [@vancalster2019] | {+}
| **Área sob a curva ROC** | Ordenação dos clientes | Uma correção que preserva a ordem pode melhorar a PD sem alterar a AUC. [@beque2017] | {+}
| **Cobertura** | Disponibilidade do método | Quantos ajustes produziram previsão entre todas as tentativas? [§7.4] | {+}

<div class="f">G = perda de R4 − perda de R1</div>

Um valor negativo favorece a recalibração. Um valor positivo favorece o ajuste local. A média será calculada nos pares disponíveis, sempre acompanhada da cobertura. [§3.1]

## Risco, previsão e evento
### Um contrato pode ter risco de 8% e terminar em dia

::: colunas 3
::: caixa
[selo g: PD verdadeira]
<div class="f" style="margin:4px 0">PD<sup>*</sup><sub>12,i</sub></div>

Probabilidade usada pelo simulador. {.small}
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
Mantendo o risco fixo, sorteie novamente os eventos. A frequência de atrasos pode mudar mesmo que a previsão esteja correta. [§7.1]

::: porque {style="margin-top:8px"}
**Por que conhecer o risco verdadeiro?**
É possível ponderar os dois desfechos por suas probabilidades e reduzir a influência de um único sorteio na avaliação dos modelos. [@morris2019]
:::
:::
:::

## Precisão
### Quantas vezes será preciso repetir a comparação?

::: colunas 2
::: grupo
<svg class="pl" id="mcPlot" viewBox="0 0 520 220" role="img" aria-label="Erro-padrão de Monte Carlo em função do número de repetições"></svg>

Dividir o desvio-padrão das diferenças pela raiz do número de repetições dá o erro-padrão da média. A curva ilustra essa relação. [@morris2019] {.small .muted}
:::

::: grupo
::: caixa +
#### 6.000 blocos por condição
O plano prevê 48.000 blocos independentes. A meta contábil é uma meia-largura de 2,5 pontos-base para o erro médio e de dois pontos percentuais para as discordâncias. [§7.6]
:::
::: caixa + {style="margin-top:10px"}
#### Sete testes principais
H1, H2 e H3 serão avaliadas em L e em N. H4 terá um contraste entre as duas funções. Os testes serão bilaterais com ajuste de Holm a 5%. [@holm1979]
:::
:::
:::

::: porque +
**O que o piloto permite projetar?** Com a variabilidade observada e todos os pares válidos, as maiores meias-larguras individuais de 95% seriam 0,000108 em H1, 0,000294 em H2, 0,000130 em H3 e 0,000155 em H4. São projeções de precisão de Monte Carlo. [§7.6]
:::

## Margens de comparação
### Quando uma diferença justifica a troca de método?

A diferença G será comparada com uma faixa de tolerância de −δ a +δ. As margens exploradas para a perda por contrato serão 0,001 e 0,005. [§7.3] {.lead2}

::: colunas 3
::: caixa +
[selo g: Vantagem]
Se o intervalo ficar todo abaixo de −δ, a vantagem será de R4. Se ficar todo acima de +δ, será de R1.
:::
::: caixa +
[selo b: Equivalência]
Quando o intervalo inteiro estiver dentro da faixa, os métodos serão considerados equivalentes para a margem escolhida.
:::
::: caixa +
[selo y: Incerteza]
Se o intervalo cruzar um limite, a comparação será inconclusiva. Se faltar um ajuste, será registrada como indisponível.
:::
:::

::: limite +
Para cada algoritmo e função de risco, os intervalos simultâneos cobrirão quatro condições e quatro tamanhos positivos de histórico. O ajuste de Bonferroni considerará essas 16 comparações. A ausência de rejeição de uma hipótese, por si só, não estabelece equivalência. [§7.6]
:::
