---
titulo: Hipóteses e critérios de avaliação
descricao: O que se espera encontrar e como distinguir uma vantagem da variação entre os sorteios
icone: bulb
---

## Previsões da pesquisa {.essencial}
### Que resultados dariam apoio às hipóteses?

| Hipótese | O que se espera observar |
|---|---|
| **H1 · Histórico** | Com carteiras semelhantes, uma vantagem inicial da recalibração sobre o modelo local diminuiria ao passar de 250 para 3.000 contratos. |
| **H2 · Estrutura** | Se a ordem de risco dos grupos se inverter, aplicar diretamente o modelo externo aumentaria o erro em relação ao ajuste local, em comparação com o cenário de carteiras iguais. |
| **H3 · Nível** | Se o risco aumentar de forma generalizada, recalibrar a previsão externa reduziria o erro em relação a usá-la sem correção. |
| **H4 · Flexibilidade** | Com mais dados locais, um modelo de árvores ganharia mais em relação à regressão logística quando o efeito do prazo dependesse do porte da empresa. |

A regressão de referência combina os efeitos de porte, credor e prazo separadamente. As árvores dividem os contratos em grupos e podem aprender que o efeito de um atributo depende de outro. [@friedman2001]

A principal medida será a **perda logarítmica esperada**. Quanto menor o valor, mais próximas estarão as previsões, em conjunto, das probabilidades conhecidas. A comparação informará também a proporção de tentativas em que ambos os métodos funcionaram. [@gneiting2007] [§7.1]

::: porque +
**Como avaliar a flexibilidade com transferência?** H4 compara modelos locais. Para separar o efeito das interações, a pesquisa também comparará a mesma regressão com e sem elas, tanto no ajuste local quanto na recalibração externa. [§5.6]
:::

<details><summary>Como se calcula a perda de um contrato?</summary><p>Se o risco verdadeiro for 8% e o modelo prever uma probabilidade q, a perda esperada será −0,08 × ln(q) − 0,92 × ln(1 − q). Cada resultado possível recebe o peso de sua probabilidade. A expressão atinge o mínimo quando q vale 8%. O cálculo será repetido para cada contrato de teste.</p></details>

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

## H1–H4 e C1
### Quatro hipóteses e um desdobramento contábil

Selecione uma hipótese para ver qual resultado seria compatível com ela. Todas as comparações confirmatórias usarão novos sorteios. {.lead2}

```componente hipoteses
marca: "[§3, §7.6]"
itens:
- rotulo: H1 Histórico
  titulo: Uma vantagem inicial da recalibração diminui?
  texto: |
    Sob igualdade, espera-se que G com 3.000 contratos supere G com 250. Para falar em redução de uma vantagem, o intervalo de G aos 250 deverá estar abaixo de zero. Se o intervalo final ficar acima de zero, haverá troca de posição.
- rotulo: H2 Estrutura
  titulo: A transferência direta perde desempenho quando a ordem de risco muda?
  texto: |
    Com 250 contratos, espera-se que a perda de R3 menos a de R1 seja maior no estresse estrutural do que sob igualdade. A composição e a PD média por contrato permanecerão constantes.
- rotulo: H3 Nível
  titulo: A recalibração corrige um deslocamento comum?
  texto: |
    Quando o logito do risco sobe 0,85 em todos os perfis, espera-se que R4 tenha perda menor que R3 com 250 contratos. É um controle positivo, pois a mudança atinge o parâmetro corrigido por R4.
- rotulo: H4 Flexibilidade
  titulo: O ganho relativo das árvores muda com o histórico?
  texto: |
    No ajuste local, será calculada a perda do *boosting* menos a da logística. De 250 para 3.000 contratos, espera-se que essa diferença caia mais na função com interações do que na aditiva, sob igualdade entre as carteiras.
- rotulo: C1 Mensuração
  titulo: O método escolhido pela PD também aproxima a perda total?
  texto: |
    Com 250 contratos locais, serão comparados R4 e R1 logísticos. A análise medirá o erro líquido absoluto e contará as vezes em que os dois critérios favorecem métodos diferentes, separando as duas direções da mudança.
```

::: limite +
Uma rejeição com sinal oposto ao previsto contará como evidência contrária. Quando os resultados de L e N divergirem, cada função será descrita separadamente.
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
