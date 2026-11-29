---
titulo: O laboratório sintético
descricao: Instituições virtuais, base relacional, famílias de mecanismos geradores e calibração do simulador
icone: database
---

## Instituições virtuais
### Quatro instituições virtuais, como arquétipos experimentais

::: colunas 4
::: caixa +
[selo a: IF-A · iniciante]
#### Crédito pessoal PF
Histórico curto, poucos eventos.

Varia: disponibilidade e ausência de eventos observados. {.small .muted}
:::

::: caixa +
[selo a: IF-B · especializada]
#### Consignado PF
Histórico maior, público específico.

Varia: composição e taxa-base. {.small .muted}
:::

::: caixa +
[selo a: IF-C · especializada]
#### Capital de giro PJ
Histórico médio, exposição heterogênea.

Varia: relação condicional e sensibilidade econômica. {.small .muted}
:::

::: caixa +
[selo b: IF-D · referência]
#### Conjunto de carteiras
Histórico longo e maior volume.

Papel: possível origem do aprendizado. {.small .muted}
:::
:::

Sugestão inicial da proposta [§6.2]. Não reproduzem empresas reais nem representam segmentos prudenciais. {.small .muted style="margin-top:10px"}

::: porque +
**Por que um núcleo comum de atributos?**
Instituições de modalidades distintas não dispõem necessariamente das mesmas variáveis. Os testes confirmatórios de transferência usam só atributos representáveis de modo consistente em origem e destino; variáveis específicas ficam para testes complementares [§6.2].
:::

## Base sintética
### A base sintética: sete entidades e uma tabela trancada

::: colunas 4 {#ents}
:::

::: colunas 2 {style="margin-top:14px"}
::: caixa +
#### Quatro classes de atributo
(a) inspirado na estrutura do 3040; (b) variável analítica adicional; (c) variável latente do DGP, invisível ao algoritmo; (d) parâmetro de cenário [§5.2].
:::

::: caixa +
#### Restrições de coerência
Saldos não negativos, amortizações coerentes, atraso compatível com pagamentos e nenhum fluxo após a extinção do contrato, salvo recuperação [§6.3].
:::
:::

## Famílias de DGP
### Cinco famílias de mecanismos geradores

<div class="tabs" id="dgpTabs" role="tablist"></div>

::: colunas 2 {.panel #dgpPanel}
:::

<div class="f" style="font-size:17px">Pr(Y<sub>i,t</sub> = 1 | X<sub>i,t</sub>, M<sub>t</sub>, j) = logit<sup>−1</sup>(α<sub>j</sub> + β<sub>j</sub><sup>⊤</sup>X<sub>i,t</sub> + γ<sub>j</sub><sup>⊤</sup>M<sub>t</sub>) <span class="small muted" style="font-family:var(--sans)">&nbsp; cenário introdutório, apenas uma das famílias</span></div>

::: porque
**Por que mais de uma família?**
Um experimento inteiramente logístico favoreceria, por construção, o modelo logístico [§6.4]. A literatura de simulação recomenda que os mecanismos geradores cubram condições variadas e sejam declarados antes da análise [@morris2019]. O núcleo obrigatório é L, N, C e R; T é sensibilidade, se o piloto demonstrar viabilidade.
:::

## Calibração do simulador
### Calibrar o simulador em dois níveis que não se confundem

::: colunas 2
::: caixa +
[selo g: Nível 1]
#### Coerência estrutural
Integridade de contratos, transições entre estados, saldos, cronogramas, ausência de eventos impossíveis e consistência do primeiro evento em 12 meses. Verificada por testes unitários e de propriedades.
:::

::: caixa +
[selo y: Nível 2]
#### Plausibilidade agregada
Confronto entre métricas da base sintética e indicadores selecionados do SCR.data, com tolerâncias definidas antes. Um recorte público é reservado, quando possível, para verificar a estabilidade [@scrdata].
:::
:::

::: limite +
**Como isso é nomeado.** Parâmetros identificados só por suposição são variados em análise de sensibilidade e não são descritos como “estimados pelo SCR”. Aproximar estatísticas agregadas não é validação microeconômica nem externa [§6.5].
:::

::: porque +
**Por que gerar por DGP e não sintetizar a partir de dados reais?**
A literatura distingue gerar dados por modelo paramétrico de reamostrar dados existentes [@morris2019]. Só a geração por DGP explícito dá a PD verdadeira de cada contrato e dispensa microdados sob sigilo; dados sintéticos derivados de registros reais exigiriam avaliação de risco de reidentificação [§3.3, §9].
:::
