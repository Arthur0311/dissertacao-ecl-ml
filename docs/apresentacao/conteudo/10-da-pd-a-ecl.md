---
titulo: Da PD à perda em reais
descricao: O peso dos saldos, a compensação entre contratos e as duas direções de discordância
icone: coins
---

## Propagação do erro
### Como o erro da probabilidade chega à carteira?

::: colunas 2
::: grupo
<div class="f">LP<sub>12</sub><sup>sim</sup>(m) = Σ<sub>i</sub> <span class="hat">PD</span><sub>12,i</sub><sup>(m)</sup> · LGD<sub>i</sub> · EAD<sub>i</sub></div>

<div class="f">LP<sub>12</sub><sup>*</sup> = Σ<sub>i</sub> PD<sup>*</sup><sub>12,i</sub> · LGD<sub>i</sub> · EAD<sub>i</sub></div>

Com LGD e EAD comuns aos métodos, o desvio LP<sup>sim</sup>(m) − LP<sup>*</sup> isola, sob essas premissas, o componente monetário das diferenças de PD [§8]. {.small .muted}

<div class="ctl box">
  <label>Aumento da PD nos contratos selecionados<output id="eEo"></output><input type="range" id="eE" min="0" max="5" step="0.5" value="2"></label>
  <label style="grid-template-columns:auto 1fr;align-items:center">Onde o modelo erra <select id="eW"><option value="all">em todos os contratos</option><option value="big" selected>nas 2 maiores exposições</option><option value="small">nas 2 menores exposições</option></select></label>
</div>
:::

::: grupo
<svg class="pl" id="ePlot" viewBox="0 0 520 240" role="img" aria-label="Carteira fictícia: perda esperada verdadeira e estimada por contrato"></svg>

<div class="tiles" style="grid-template-columns:repeat(3,1fr)"><div class="tile"><b id="ek1"></b><span>perda esperada verdadeira</span></div><div class="tile"><b id="ek2"></b><span>perda esperada estimada</span></div><div class="tile"><b id="ek3"></b><span>desvio em pontos-base da exposição</span></div></div>
:::
:::

Ilustração com oito contratos fictícios e frações de perda diferentes. Compare as duas maiores e as duas menores exposições com o mesmo erro de PD. Na análise principal, a fração perdida será de 50% para todos os contratos. [§8] {.small .muted style="margin-top:10px"}

## Discordância entre critérios
### Quando o modelo de menor perda por contrato erra mais em reais?

No piloto com 250 contratos locais, houve discordância em **19 dos 128 pares** de R4 e R1 logísticos, com as margens de 0,001 na perda logarítmica e 25 pontos-base no erro líquido absoluto. [§9.5] {.lead2}

::: colunas 3
::: caixa +
[selo a: 14 pares]
A recalibração melhorou a qualidade da PD e piorou a estimativa monetária.
:::
::: caixa +
[selo b: 5 pares]
A recalibração piorou a qualidade da PD e aproximou a estimativa monetária do valor de referência.
:::
::: caixa +
[selo y: 40 em 498]
Ao reunir os quatro históricos positivos, foram 27 casos na primeira direção e 13 na segunda. Os históricos de um bloco compartilham contratos.
:::
:::

::: porque +
**Por que variar os saldos?** Ao redistribuí-los ao acaso entre os mesmos contratos, a frequência média com 250 observações caiu de 14,84% para 4,92%. Com saldos iguais, caiu para 2,34%. A análise examinará quanto se deve à concentração dos valores e quanto à compensação dos erros. [§8.1, §9.5]
:::

Os 25 pontos-base representam R$ 25 mil em R$ 10 milhões. A margem é experimental e não define materialidade para uma instituição. {.small .muted}
