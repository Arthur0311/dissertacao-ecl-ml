---
titulo: Hipóteses e evidências
descricao: As previsões de H1 a H4, os sinais observados nos pilotos e a incerteza sobre a flexibilidade
icone: bulb
---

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
