---
titulo: O que aprendemos com os pilotos
descricao: Como as comparações preliminares orientaram o desenho da etapa confirmatória
icone: bars
---

## Decisões após os pilotos {.essencial}
### Em que situações a experiência da outra carteira ajudou?

O primeiro piloto usou características contínuas. O segundo incorporou os perfis setoriais do SCR.data. Nos dois, com 250 contratos, a recalibração da regressão logística teve perda média maior que a do ajuste local quando a ordem de risco se inverteu. No segundo, cada condição foi avaliada em 16 blocos, num total de 128. [§9.1]

| O que se observou no segundo piloto | Decisão para a pesquisa |
|---|---|
| Com 250 contratos, a regressão logística recalibrada teve menor perda média em **seis das oito condições**. | Acompanhar a vantagem conforme cresce o histórico local. |
| Nas duas condições com inversão da ordem de risco, o ajuste local teve menor perda média. | Investigar separadamente as mudanças de nível, composição e estrutura. |
| Com 50 contratos, faltaram atrasos para ajustar a regressão local em **14 dos 128 blocos**. Com 250, todos os pares estavam disponíveis. | Usar 250 como referência e mostrar quantas tentativas entraram em cada comparação. |
| Em **19 dos 128 pares** com 250 contratos, a escolha mudou ao considerar o erro em reais. | Medir em qual direção a escolha mudou e examinar o peso dos saldos. |

::: limite +
**A flexibilidade ainda é uma questão em aberto.** Os resultados foram compatíveis tanto com ganho quanto com perda. Como os pilotos orientaram as escolhas, os testes das hipóteses usarão novos sorteios. [§9.4]
:::

## Comparação dos dois pilotos
### O que se repetiu ao incorporar os perfis brasileiros?

A tabela mostra a perda da logística recalibrada menos a da logística local, com 250 contratos e efeitos separados. Valores negativos favorecem a recalibração. [§9.1]

| Cenário | Primeiro piloto · desenvolvimento | Segundo piloto · desenvolvimento | Segundo piloto · avaliação |
|---|---|---|---|
| Sem mudança | −0,00548 | −0,00376 | −0,00383 |
| Composição | −0,00438 | −0,00378 | −0,00363 |
| Nível | −0,00694 | −0,00411 | −0,00475 |
| Estrutura | +0,06197 | +0,01395 | +0,01362 |

As colunas reúnem, respectivamente, 8, 32 e 16 pares por cenário. A etapa de avaliação usou blocos separados dos usados para desenvolver as comparações. {.small .muted}

::: porque +
**Por que comparar os sinais?** O padrão se manteve, mas o tamanho da diferença variou. Entre os pilotos mudaram tanto os atributos quanto as restrições sobre o risco médio. Seria precipitado atribuir a redução da última linha apenas à calibração pelos saldos.
:::

## Evidências preliminares
### O que mudou com o tamanho da amostra e o risco?

| Contraste do piloto setorial | L · Aditiva | N · Interações |
|---|---|---|
| H1 · Mudança de G ao passar de 250 para 3.000 sob igualdade | +0,003643 | +0,003569 |
| H2 · Mudança de R3 menos R1 entre igualdade e inversão | +0,018991 | +0,013241 |
| H3 · R4 menos R3 após o aumento de nível | −0,027733 | −0,024814 |

::: colunas 2
::: caixa +
#### A origem faz diferença
Em um ensaio com 3.000 contratos locais, R1 teve menor perda média quando a origem tinha 1.000 contratos. Com 8.000 na origem, a média favoreceu R4. As diferenças ficaram abaixo de 0,001 em módulo. [§9.3]
:::
::: caixa +
#### A referência também importa
Em L, com mudança de nível e 250 contratos, R4 reduziu a perda em 0,027733 diante de R3. A redução diante de R1 foi de 0,004747. Parte do ganho apenas compensou o erro da previsão externa. [§9.2]
:::
:::

Cálculos exploratórios com 16 blocos por condição. As estimativas de H1 a H3 usam a logística aditiva. O relatório detalha os intervalos individuais na seção 12. {.small .muted}

## Interações com e sem transferência
### A flexibilidade ajuda mais na origem ou no destino?

No piloto, o contraste local de H4 foi +0,000063, com intervalo de 95% de −0,003112 a +0,003239. Para examinar a transferência, a análise também comparará duas versões da logística. **F** é a perda com interações menos a perda sem elas. **D = F de R4 − F de R1**. [§5.6]

| Função e contratos | F em R1 | F em R4 | D | Intervalo simultâneo de 95% para D |
|---|---|---|---|---|
| L · 250 | +0,000704 | +0,000158 | −0,000546 | −0,001281 a +0,000190 |
| L · 3.000 | +0,000242 | +0,000138 | −0,000104 | −0,000236 a +0,000027 |
| N · 250 | +0,001023 | −0,000322 | −0,001345 | −0,002924 a +0,000234 |
| N · 3.000 | −0,000377 | −0,000339 | +0,000038 | −0,000112 a +0,000188 |

::: porque +
**Como ler a primeira linha?** Incluir interações piorou as duas médias. Como R4 piorou menos, D ficou negativo. Os quatro intervalos do piloto incluem zero. Essas estimativas planejadas complementam H4 e ficam fora dos sete testes principais. [§9.4]
:::
