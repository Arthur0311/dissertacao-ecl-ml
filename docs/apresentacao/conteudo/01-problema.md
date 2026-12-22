---
titulo: O problema contábil
descricao: Como estimar a perda esperada quando há pouco histórico de pagamento?
icone: compass
---

## O ponto de partida
### Uma carteira nova, uma decisão que já precisa ser tomada

Uma instituição começa a oferecer capital de giro a empresas. Precisa estimar quanto poderá perder com os empréstimos, mas poucos contratos completaram um ano. O que fazer enquanto os primeiros resultados ainda estão chegando? [@kiefer2009; @blumke2020]

::: colunas 2
::: caixa +
#### A alternativa
A instituição pode aproveitar um modelo desenvolvido em outra carteira. A dificuldade está em saber se as características que indicam maior risco em uma carteira têm o mesmo significado na outra. [@suryanto2022]
:::
::: caixa +
#### A comparação proposta
Serão simuladas carteiras de empresas a partir de perfis observados pelo Banco Central. Nos mesmos contratos, será possível comparar as previsões feitas com e sem a experiência da outra carteira. [@scr; @morris2019]
:::
:::

::: porque +
**Por que isso importa para a Contabilidade?** Um erro de previsão em um empréstimo de R$ 100 mil pesa mais na estimativa da perda do que o mesmo erro em um empréstimo de R$ 10 mil. O exemplo a seguir mostra quanto essa diferença pode representar.
:::

## Da probabilidade à perda
### Como acertar o risco médio e errar a perda em R$ 900?

Para estimar a perda esperada de crédito (ECL) de um contrato, a pesquisa combinará três grandezas. O exemplo usa o saldo como aproximação do valor exposto no momento da inadimplência. [@ifrs9; @cmn2021]

<div class="chain"><div class="cb hot"><b>PD</b><span>probabilidade de inadimplência<br><b style="font:600 11px var(--sans);color:var(--accent)">componente em análise</b></span></div><span class="op">×</span><div class="cb"><b>LGD</b><span>fração perdida<br>se houver inadimplência</span></div><span class="op">×</span><div class="cb"><b>EAD</b><span>exposição no evento<br>aproximada pelo saldo</span></div><span class="op">→</span><div class="cb"><b>ECL</b><span>perda esperada<br>aproximação simulada</span></div></div>

::: colunas 2
::: caixa +
#### Dois empréstimos de capital de giro
Uma instituição empresta R$ 10 mil a uma empresa e R$ 100 mil a outra. Se houver inadimplência, admite-se que metade de cada saldo será perdida. O modelo exagera o risco da primeira empresa em dois pontos percentuais e subestima o da segunda na mesma medida.
:::
::: caixa +
#### Uma diferença de R$ 900
O erro acrescenta R$ 100 à perda do primeiro contrato e retira R$ 1.000 da perda do segundo. A probabilidade média de inadimplência (PD) está correta. Ainda assim, a perda esperada da carteira ficou **R$ 900 abaixo** do valor de referência. [§1]
:::
:::

::: porque +
**Por que começar pela PD?** Ao comparar previsões para os mesmos contratos, mantendo a exposição e a fração perdida, será possível medir quanto da diferença em reais decorre da escolha do modelo de PD. [§2.1]
:::

<details><summary>O que seria necessário para calcular uma provisão contábil?</summary>

::: colunas 3
::: caixa
[selo a: Mensuração]
A perda esperada de crédito (ECL) considera os fluxos de caixa, o valor do dinheiro no tempo e as informações disponíveis na data da estimativa. [@ifrs9; @cmn2021; @bcb2023]
:::
::: caixa
[selo a: Julgamento]
Mudanças no risco dos clientes, nas expectativas de recuperação e nos critérios de classificação podem alterar provisões. [@beatty2014; @lopez2021; @du2023; @behn2026]
:::
::: caixa
[selo a: Recorte proposto]
A simulação permitirá isolar uma fonte de incerteza da mensuração. Será possível verificar em quais contratos os erros se concentram e quanto se compensa na soma. [@cpc2019] [§8]
:::
:::

::: limite
**O horizonte de doze meses** delimita a ocorrência do evento. As perdas que decorrem dele podem se estender pela vida do instrumento. A aproximação com saldo fixo servirá à comparação dos modelos. Uma provisão efetiva exigiria informações adicionais sobre os fluxos e o desconto. [@ifrs9] [§2.1]
:::

</details>
