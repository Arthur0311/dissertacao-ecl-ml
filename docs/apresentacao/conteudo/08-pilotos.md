---
titulo: O que os pilotos mostraram
descricao: Quando a recalibração ajudou e por que ainda é preciso testar as hipóteses
icone: play
---

## Decisões após os pilotos
### Em que situações a experiência da outra carteira ajudou?

O primeiro piloto usou características contínuas. O segundo incorporou os perfis setoriais do SCR.data e avaliou cada uma das oito condições em 16 rodadas. O quadro resume o que essas 128 rodadas ensinaram. [§9.1]

| O que se observou no segundo piloto | Decisão para a pesquisa |
|---|---|
| Com 250 contratos, a regressão logística recalibrada teve menor perda média em **seis das oito condições**, em comparação com o ajuste local. | Acompanhar a vantagem conforme cresce o histórico local. |
| Nas duas condições com inversão da ordem de risco, o ajuste local teve menor perda média. | Investigar separadamente as mudanças de nível, composição e estrutura. |
| Com 50 contratos, faltaram atrasos para ajustar a regressão local em **14 dos 128 blocos**. Com 250, todos os pares estavam disponíveis. | Usar 250 como referência e mostrar quantas tentativas entraram em cada comparação. |
| Em **19 dos 128 pares de modelos** com 250 contratos, a escolha mudou ao considerar o erro em reais. | Medir em qual direção a escolha mudou e examinar o peso dos saldos. |

::: limite +
**A flexibilidade ainda é uma questão em aberto.** Os resultados foram compatíveis tanto com ganho quanto com perda. Como os pilotos orientaram as escolhas, os testes das hipóteses usarão novos sorteios. [§9.4]
:::

<details><summary>O que se repetiu nos dois pilotos?</summary>

A tabela mostra a perda da logística recalibrada menos a da logística local, com 250 contratos e efeitos separados. Valores negativos favorecem a recalibração. [§9.1]

| Cenário | Primeiro piloto · desenvolvimento | Segundo piloto · desenvolvimento | Segundo piloto · avaliação |
|---|---|---|---|
| Sem mudança | −0,00548 | −0,00376 | −0,00383 |
| Composição | −0,00438 | −0,00378 | −0,00363 |
| Nível | −0,00694 | −0,00411 | −0,00475 |
| Estrutura | +0,06197 | +0,01395 | +0,01362 |

As colunas reúnem, respectivamente, 8, 32 e 16 pares por cenário. A etapa de avaliação usou blocos separados dos usados para desenvolver as comparações. {.small .muted}

::: porque
**Por que comparar os sinais?** O padrão se manteve, mas o tamanho da diferença variou. Entre os pilotos mudaram tanto os atributos quanto as restrições sobre o risco médio. Seria precipitado atribuir a redução da última linha apenas à calibração pelos saldos.
:::

</details>

## Resultados do piloto
### Em quais carteiras a recalibração teve menor perda?

**Como ler o gráfico.** Cada ponto representa uma rodada. À esquerda do zero, a recalibração (R4) teve menor perda. À direita, o modelo local (R1) foi melhor. Experimente inverter a ordem de risco e observe o deslocamento dos pontos. [§9.1] {.small .muted}

::: colunas 2
<div class="ctl box" id="piloto">
  <label>Função de risco<select id="tF"><option value="L">L · Aditiva</option><option value="N">N · Interações</option></select></label>
  <label>Carteiras<select id="tS"><option value="igual">Iguais</option><option value="composicao">Composição</option><option value="intercepto">Nível</option><option value="estrutura">Estrutura</option></select></label>
  <label>Algoritmo<select id="tAlg"><option value="logistica">Logística</option><option value="boosting">Boosting</option></select></label>
  <label>Contratos locais<output id="tNo"></output><input type="range" id="tN" min="0" max="3" value="1" step="1"></label>
  <p id="tMsg" class="small" aria-live="polite"></p>
  <div class="pilotActions"><button type="button" id="tCompare" class="btn pri">Inverter a ordem de risco</button><button type="button" id="tReset" class="btn">Reiniciar</button></div>
</div>

::: grupo
<svg class="pl" id="tStrip" viewBox="0 0 520 150" role="img" aria-label="Diferenças por bloco entre a perda de R4 e a de R1"></svg>

<svg class="pl" id="tBars" viewBox="0 0 520 170" role="img" aria-label="Excesso médio de perda nos mesmos blocos disponíveis"></svg>
:::
:::

<div class="tiles"><div class="tile"><b id="tk1"></b><span>atrasos locais em média</span></div><div class="tile"><b id="tk2"></b><span>rodadas com os dois ajustes</span></div><div class="tile"><b id="tk3"></b><span>perda média de R4 menos R1</span></div><div class="tile"><b id="tk4"></b><span>rodadas em que a recalibração foi melhor</span></div></div>

Os pontos comparam dois modelos. As barras mostram cinco estratégias. Quanto menor a barra, mais próxima a previsão ficou do risco conhecido. Os gráficos usam valores multiplicados por 1.000. A média de atrasos considera todas as rodadas. Para comparar os modelos, entram apenas as rodadas em que ambos produziram previsões. [§7.1, §9.1] {.small .muted style="margin-top:10px"}

## O que ainda falta esclarecer
### O resultado mudaria com outra carteira ou outro modelo?

::: colunas 2
::: caixa
#### O tamanho da origem
Com 3.000 contratos em B, o modelo local teve menor perda média quando A tinha 1.000 contratos. Com 8.000 em A, a média favoreceu a recalibração. As diferenças foram pequenas, abaixo de 0,001 em valor absoluto. [§9.3]
:::
::: caixa
#### O efeito de incluir interações
Os intervalos das quatro comparações entre regressões com e sem interações incluíram zero. Ainda não é possível dizer se acrescentar esses termos beneficia mais o modelo local ou o transferido. [§9.4]
:::
:::

::: porque
**Por que repetir as comparações?** Os pilotos ajudaram a escolher hipóteses e tamanhos de amostra. Novos sorteios permitirão verificar se os padrões se repetem em outras carteiras. [§7.6]
:::

<details><summary>Resultados numéricos de H1, H2 e H3</summary>

| Contraste do piloto setorial | L · Aditiva | N · Interações |
|---|---|---|
| H1 · Mudança de G ao passar de 250 para 3.000 sob igualdade | +0,003643 | +0,003569 |
| H2 · Mudança de R3 menos R1 entre igualdade e inversão | +0,018991 | +0,013241 |
| H3 · R4 menos R3 após o aumento de nível | −0,027733 | −0,024814 |

Em L, com mudança de nível e 250 contratos, R4 reduziu a perda em 0,027733 diante de R3. A redução diante de R1 foi de 0,004747. Parte do ganho apenas compensou o erro da previsão externa. [§9.2]

</details>

<details><summary>Resultados sobre flexibilidade e interações</summary>

No piloto, o contraste local de H4 foi +0,000063, com intervalo de 95% de −0,003112 a +0,003239. Para examinar a transferência, a análise também comparará duas versões da logística. **F** é a perda com interações menos a perda sem elas. **D = F de R4 − F de R1**. [§5.6]

| Função e contratos | F em R1 | F em R4 | D | Intervalo simultâneo de 95% para D |
|---|---|---|---|---|
| L · 250 | +0,000704 | +0,000158 | −0,000546 | −0,001281 a +0,000190 |
| L · 3.000 | +0,000242 | +0,000138 | −0,000104 | −0,000236 a +0,000027 |
| N · 250 | +0,001023 | −0,000322 | −0,001345 | −0,002924 a +0,000234 |
| N · 3.000 | −0,000377 | −0,000339 | +0,000038 | −0,000112 a +0,000188 |

::: porque
**Como ler a primeira linha?** Incluir interações piorou as duas médias. Como R4 piorou menos, D ficou negativo. Os quatro intervalos do piloto incluem zero. Essas estimativas planejadas complementam H4 e ficam fora dos sete testes principais. [§9.4]
:::

</details>
