---
titulo: Contexto e problema
descricao: Da PD à perda esperada, o dilema entre dados locais e informação emprestada, e a questão de pesquisa
icone: compass
---

## PD não é ECL
### A PD é um componente da perda esperada, não a perda esperada

<div class="chain"><div class="cb hot"><b>PD</b><span>probabilidade de inadimplência<br><b style="font:600 11px var(--sans);color:var(--accent)">estimada por ML neste estudo</b></span></div><span class="op">×</span><div class="cb"><b>LGD</b><span>severidade da perda<br>mecanismo explícito</span></div><span class="op">×</span><div class="cb"><b>EAD</b><span>exposição no evento<br>mecanismo explícito</span></div><span class="op">→</span><div class="cb"><b>ECL</b><span>perda esperada<br>com horizonte e desconto</span></div></div>

::: colunas 2
::: caixa +
#### O que a norma contábil pede da mensuração
A perda esperada deve refletir um valor imparcial e ponderado por probabilidades, o valor do dinheiro no tempo e informações razoáveis e sustentáveis [@ifrs9]. O arcabouço brasileiro de perdas esperadas decorre da Resolução CMN nº 4.966/2021 e de normas complementares do BCB [@cmn4966; @bcb352].
:::
::: caixa +
#### O que isso implica para o estudo
A PD não se confunde com a ECL: esta depende também da exposição, da recuperação dos fluxos de caixa, do horizonte e do desconto [§1.1]. A multiplicação PD × LGD × EAD é uma representação simplificada, não uma fórmula universal da IFRS 9 [§7.3].
:::
:::

::: porque +
**Por que estimar só a PD por ML?**
Para isolar um único componente. Com LGD, EAD e desconto gerados por mecanismos explícitos e comuns a todos os métodos, a diferença de perda esperada entre métodos decorre apenas da diferença de PD [§1.4, §3.1, §7.2]. Orientações de supervisão tratam a robustez e a documentação dos modelos de risco como parte da qualidade da estimativa de perdas [@bcbs2015].
:::

## Relevância contábil
### Por que a qualidade da PD é um problema contábil

::: colunas 3
::: caixa +
[selo a: Estrutura conceitual]
Relevância e representação fidedigna são as características qualitativas fundamentais da informação útil; a representação fidedigna requer informação completa, neutra e isenta de erro [@cpc00].
:::
::: caixa +
[selo a: Literatura contábil]
A provisão para perdas de crédito é a principal estimativa contábil dos bancos, e a pesquisa empírica associa suas propriedades à qualidade da informação financeira [@beatty2014].
:::
::: caixa +
[selo a: Posição da proposta]
Uma PD mal calibrada pode introduzir desvios na mensuração mesmo sem discricionariedade gerencial oportunista [§1.3].
:::
:::

::: limite +
**Limite assumido.** Calibração, erro probabilístico e desvio monetário são **indicadores operacionais parciais**. Não são tratados como equivalentes diretos de neutralidade ou de ausência de erro [§1.1, §3.1].
:::

## O dilema
### O dilema: poucos dados locais ou informação emprestada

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
[selo b: Estimar só com dados locais]
Carteiras com poucos ou nenhum evento tornam instável a estimação da PD; a literatura trata o caso com informação prévia e estimadores específicos [@kiefer2009; @blumke2020].
:::
::: caixa + {style="margin-top:10px"}
[selo a: Aproveitar outra população]
A transferência de aprendizado e a adaptação de domínio já foram aplicadas à modelagem de risco de crédito [@suryanto2022]. Quando origem e destino diferem, a transferência pode piorar o desempenho: é a **transferência negativa** [@panyang2010].
:::
:::
:::

::: limite +
**Distinção da proposta.** A escassez de dados não decorre do enquadramento prudencial: a restrição **informacional** é tratada no experimento; a restrição **operacional** (equipe, orçamento, infraestrutura) é apenas caracterizada [§1.1].
:::

## Questão de pesquisa
### Problema científico e questão de pesquisa

Nem o uso de Machine Learning nem a possibilidade de transferência negativa constituem, isoladamente, uma lacuna [§1.2]. O problema é determinar **sob quais condições** a transferência melhora ou prejudica a estimativa. {.lead2}

> Como a ==disponibilidade de dados locais==, a ==heterogeneidade entre carteiras== e a ==complexidade dos algoritmos== influenciam a ==qualidade das estimativas de probabilidade de inadimplência em 12 meses=={.o} obtidas por estratégias de Machine Learning com e sem transferência de aprendizado? {+}

::: colunas 2 {style="margin-top:18px"}
::: caixa +
#### Três fatores manipulados
Disponibilidade, heterogeneidade e algoritmo. Em carteiras reais eles se combinam e os dados individuais raramente estão disponíveis à pesquisa, o que dificulta separar seus efeitos [§1.1].
:::
::: caixa +
#### Um desfecho central
A **qualidade da PD**. O cálculo da perda esperada é desdobramento contábil subordinado. Conformidade de instituições reais e produto comercial ficam fora [§1.2].
:::
:::
