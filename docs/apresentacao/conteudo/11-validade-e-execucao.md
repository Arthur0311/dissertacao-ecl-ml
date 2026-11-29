---
titulo: Validade e execução
descricao: Ameaças à validade, cronograma, entregas, contingência e decisões pendentes
icone: shield
---

## Validade
### Validade: o que o desenho garante e o que não garante

::: colunas 4
::: caixa +
[selo g: Interna]
Deriva do controle experimental, da geração transparente, dos contrastes pareados e da verdade conhecida. Ameaças: falhas de código, vazamento temporal e escolha retrospectiva de cenários.
:::

::: caixa +
[selo y: De construto]
Instituições virtuais não reproduzem políticas de crédito, seleção, cobrança, renegociação e governança reais. Reduzir a amostra não equivale a início de operação.
:::

::: caixa +
[selo a: Externa]
Calibrar com agregados do SCR não valida relações individuais de risco nem o desempenho em instituições reais. A inferência é condicional aos DGPs estudados.
:::

::: caixa +
[selo b: Robustez]
Repetir conclusões sob DGP linear e não linear, heterogeneidade de composição e condicional, diferentes frequências do evento e ausência de eventos.
:::
:::

[§6.12] {.small .muted style="margin-top:8px"}

::: porque +
**Por que tratar validade externa como etapa separada?**
Conclusões de simulação valem para os mecanismos geradores considerados [@morris2019]. Se surgirem dados reais autorizados, sua aplicação será validação externa complementar, com protocolo próprio e sem rever as hipóteses confirmatórias [§6.12, §8.2].
:::

## Cronograma
### Cronograma indicativo de 12 meses

```componente cronograma
- de: 1
  ate: 2
  tarefa: Revisão de literatura; recorte de eventos; indicadores SCR.data
- de: 2
  ate: 3
  tarefa: Dicionário inspirado no 3040; DGP piloto; coerência
- de: 3
  ate: 4
  tarefa: Calibração agregada; cenários confirmatórios
- de: 4
  ate: 5
  tarefa: Modelos locais, agrupados, transferidos, recalibrados
- de: 5
  ate: 7
  tarefa: Simulações confirmatórias; precisão de Monte Carlo
- de: 7
  ate: 8
  tarefa: Sensibilidades, zero eventos, custos
- de: 8
  ate: 9
  tarefa: ECL sintética; fronteira; regra de seleção
- de: 9
  ate: 10
  tarefa: Inferência e relatório de limites de validade
- de: 10
  ate: 12
  tarefa: Redação, orientação e revisão final
```

Os prazos pressupõem aprovação do piloto nos quatro primeiros meses. Se a simulação longitudinal completa exceder os recursos, o núcleo mínimo será um DGP de evento em horizonte fixo, relatado como redução de escopo [§10.2]. O roteiro é técnico e não fixa a data de defesa. {.small .muted style="margin-top:10px"}

## Entregas e contingência
### Entregas científicas e plano de contingência

::: colunas 2
::: caixa
#### Oito entregas
<ol style="font-size:14px"><li data-step>Revisão sistematizada e protocolo ADEMP.</li><li data-step>Dicionário sintético inspirado no 3040.</li><li data-step>Gerador longitudinal reproduzível.</li><li data-step>Relatório de calibração frente ao SCR.data.</li><li data-step>Comparação de regimes e algoritmos, com erros de Monte Carlo.</li><li data-step>Mapas de transferência negativa, fronteiras e regra de seleção.</li><li data-step>Repercussão monetária do erro de PD.</li><li data-step>Relatório de validade e de ausência de validação externa automática.</li></ol>

[§10.1] {.small .muted}
:::

::: grupo
::: caixa +
[selo g: Plano principal]
Dados inteiramente sintéticos, com plausibilidade agregada verificada; conclusões condicionais aos DGPs.
:::

::: caixa + {style="margin-top:10px"}
[selo y: Extensão opcional]
Parte dos regimes em base pública de microdados de crédito legalmente utilizável; não comprova aderência ao mercado brasileiro se for de outra jurisdição.
:::

::: caixa + {style="margin-top:10px"}
[selo b: Extensão externa posterior]
Acesso autorizado a carteiras reais, em avaliação totalmente separada.
:::

A dissertação segue executável no plano principal sem as extensões [§8.2]. {.small .muted style="margin-top:8px"}
:::
:::

## Decisões pendentes
### Oito decisões pendentes, anteriores aos experimentos confirmatórios

::: conferir
- **Revisão da lacuna.** Verificar se há estudos com desenho equivalente. {+}
- **Agregados do SCR.data.** Séries, intervalos e segmentos comparáveis. {+}
- **Versão do 3040.** Data-base de referência e dicionário congelado. {+}
- **DGPs e parâmetros.** Hipóteses identificáveis, parcialmente identificáveis e arbitradas. {+}
- **Escopo temporal.** Horizonte fixo ou trajetórias mensais completas. {+}
- **Precisão.** Replicações, eventos e faixas de adequação por piloto. {+}
- **Contribuição contábil.** Aproximação estática ou também fluxos descontados. {+}
- **Limite de generalização.** Resultados não valem como evidência para instituições reais. {+}
:::

[§11] {.small .muted style="margin-top:10px"}

::: limite +
**Parecer de viabilidade da própria proposta.** A viabilidade deve ser comprovada por um piloto anterior à execução confirmatória. A aplicação comercial posterior exigiria dados legítimos da instituição, validação externa e governança, fora do objeto da dissertação [§10.3, §11].
:::
