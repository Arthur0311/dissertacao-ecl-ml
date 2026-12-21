---
titulo: Contexto e problema
descricao: Como um modelo pode acertar o risco médio e ainda subestimar a perda da carteira
icone: compass
---

## Da probabilidade à perda
### Quanto custa errar a probabilidade de inadimplência?

<div class="chain"><div class="cb hot"><b>PD</b><span>probabilidade de inadimplência<br><b style="font:600 11px var(--sans);color:var(--accent)">componente em análise</b></span></div><span class="op">×</span><div class="cb"><b>LGD</b><span>fração perdida<br>em caso de atraso</span></div><span class="op">×</span><div class="cb"><b>EAD</b><span>exposição no evento<br>aproximada pelo saldo</span></div><span class="op">→</span><div class="cb"><b>ECL</b><span>perda esperada<br>aproximação simulada</span></div></div>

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

## Relevância contábil
### O que a comparação em reais poderá esclarecer

::: colunas 3
::: caixa +
[selo a: Mensuração]
A perda esperada de crédito (ECL) considera os fluxos de caixa, o valor do dinheiro no tempo e as informações disponíveis na data da estimativa. [@ifrs9; @cmn2021; @bcb2023]
:::
::: caixa +
[selo a: Julgamento]
Mudanças no risco dos clientes, nas expectativas de recuperação e nos critérios de classificação podem alterar provisões. [@beatty2014; @lopez2021; @du2023; @behn2026]
:::
::: caixa +
[selo a: Recorte proposto]
A simulação permitirá isolar uma fonte de incerteza da mensuração. Será possível verificar em quais contratos os erros se concentram e quanto se compensa na soma. [@cpc2019] [§8]
:::
:::

::: limite +
**O horizonte de doze meses** delimita a ocorrência do evento. As perdas que decorrem dele podem se estender pela vida do instrumento. A aproximação com saldo fixo servirá à comparação dos modelos. Uma provisão efetiva exigiria informações adicionais sobre os fluxos e o desconto. [@ifrs9] [§2.1]
:::

## O dilema
### Até que ponto a experiência de outra carteira ajuda?

::: colunas 2
::: grupo
<svg class="pl" viewBox="0 0 520 230" role="img" aria-label="Carteira de origem com muitos dados transfere informação para carteira de destino com poucos dados">
  <rect x="10" y="20" width="200" height="190" rx="16" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="110" y="42" text-anchor="middle" style="font-weight:600;fill:var(--blue)">Carteira de origem</text>
  <g id="dOrig"></g>
  <rect x="330" y="50" width="180" height="130" rx="16" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="420" y="72" text-anchor="middle" style="font-weight:600;fill:var(--accent)">Carteira de destino</text>
  <g id="dDest"></g>
  <path class="ld draw" pathLength="1" d="M215 115 C255 80 290 80 325 112"/><path d="M325 112l-9-1 5-8z" fill="var(--accent)"/>
  <text x="270" y="72" text-anchor="middle">transferir?</text><text x="110" y="225" text-anchor="middle">muitos contratos e eventos</text><text x="420" y="198" text-anchor="middle">poucos eventos observados</text>
</svg>
:::
::: grupo
::: caixa +
[selo b: Usar o histórico local]
Cinquenta contratos acompanhados por um ano sem atraso fornecem informação sobre o risco. Cinquenta contratos concedidos há dois meses ainda não tiveram tempo de registrar um atraso superior a 90 dias. [@kiefer2009; @blumke2020]
:::
::: caixa + {style="margin-top:10px"}
[selo a: Aprender com a origem]
Uma instituição pode aproveitar uma previsão externa enquanto reúne dados próprios. Se a relação entre o perfil do cliente e o risco mudar, a transferência pode piorar a previsão. [@suryanto2022; @ben2010]
:::
:::
:::

::: porque +
**Por que variar o volume local?** A mesma previsão externa pode ajudar nos primeiros contratos e perder a vantagem quando o destino acumula informação suficiente para estimar seu próprio modelo. [§3]
:::

## Questão de pesquisa
### Questão de pesquisa

> Como a ==disponibilidade de dados locais==, a ==heterogeneidade entre carteiras== e a ==flexibilidade dos modelos preditivos== influenciam a ==qualidade das estimativas de probabilidade de inadimplência=={.o} obtidas com e sem transferência de aprendizado? {+}

::: colunas 2 {style="margin-top:18px"}
::: caixa +
#### O que vai variar
O número de contratos disponíveis, as diferenças entre as carteiras e a capacidade dos modelos de representar interações entre características dos clientes. [§1.1]
:::
::: caixa +
#### Como avaliar a resposta
Primeiro, será comparada a qualidade das probabilidades por contrato. Depois, será examinado se a escolha do método muda quando se considera a perda em reais da carteira inteira. [§1.2]
:::
:::
