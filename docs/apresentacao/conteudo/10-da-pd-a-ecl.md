---
titulo: Da PD à ECL sintética
descricao: Como o erro de PD vira erro monetário, e o que essa medida não autoriza concluir
icone: coins
---

## Propagação do erro
### Como o erro de PD vira erro monetário

::: colunas 2
::: grupo
<div class="f">LP<sub>12</sub><sup>sim</sup>(m) = Σ<sub>i</sub> <span class="hat">PD</span><sub>12,i</sub><sup>(m)</sup> · LGD<sub>i</sub> · EAD<sub>i</sub></div>

<div class="f">LP<sub>12</sub><sup>*</sup> = Σ<sub>i</sub> PD<sup>*</sup><sub>12,i</sub> · LGD<sub>i</sub> · EAD<sub>i</sub></div>

Com LGD e EAD comuns aos métodos, o desvio LP<sup>sim</sup>(m) − LP<sup>*</sup> isola, sob essas premissas, o componente monetário das diferenças de PD [§7.2]. {.small .muted}

<div class="ctl box">
  <label>Erro absoluto de PD em cada contrato afetado<output id="eEo"></output><input type="range" id="eE" min="0" max="5" step="0.5" value="2"></label>
  <label style="grid-template-columns:auto 1fr;align-items:center">Onde o modelo erra <select id="eW"><option value="all">em todos os contratos</option><option value="big" selected>nas 2 maiores exposições</option><option value="small">nas 2 menores exposições</option></select></label>
</div>
:::

::: grupo
<svg class="pl" id="ePlot" viewBox="0 0 520 240" role="img" aria-label="Carteira fictícia: perda esperada verdadeira e estimada por contrato"></svg>

<div class="tiles" style="grid-template-columns:repeat(3,1fr)"><div class="tile"><b id="ek1"></b><span>perda esperada verdadeira</span></div><div class="tile"><b id="ek2"></b><span>perda esperada estimada</span></div><div class="tile"><b id="ek3"></b><span>desvio em pontos-base da exposição</span></div></div>
:::
:::

Carteira fictícia de oito contratos, com valores arbitrários; cálculo aritmético das duas fórmulas. Compare “maiores” e “menores” exposições com o mesmo erro por contrato: o desvio monetário muda. É o motivo de variar a heterogeneidade de EAD e LGD nos exercícios complementares [§3.1]. {.small .muted style="margin-top:10px"}

## Limites da leitura contábil
### O que a ECL sintética permite, e o que não permite, concluir

::: colunas 2
::: caixa + {style="border-color:var(--green)"}
[selo g: Permite]
- Mostrar, em condições controladas, quando o erro da PD torna materialmente diferente a medida monetária de perdas esperadas.
- Separar viés frente à ECL verdadeira do ruído de realização das perdas.
- Examinar o efeito da concentração de exposições.
:::

::: caixa + {style="border-color:var(--accent)"}
[selo a: Não permite]
- Apresentar o valor como provisão contábil válida para instituição real.
- Concluir que uma divergência frente a um piso regulatório gera obrigação de complemento.
- Demonstrar insuficiência de provisão de qualquer instituição.
:::
:::

[§5.1, §7.2, §7.3] {.small .muted style="margin-top:8px"}

::: porque +
**Por que a ECL de 12 meses não é “o que vence em 12 meses”?**
A perda esperada de 12 meses decorre dos eventos de inadimplência que possam ocorrer nos próximos 12 meses [@ifrs9]; as recuperações desses eventos podem ocorrer depois. Por isso a proposta prevê, se o piloto permitir, uma versão que desconta os fluxos de recuperação, identificada à parte da aproximação estática [§1.4, §7.2, §7.3].
:::
