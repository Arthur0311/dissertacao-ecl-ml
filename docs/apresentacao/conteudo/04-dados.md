---
titulo: Dos dados brasileiros às carteiras simuladas
descricao: O que o Banco Central permite observar e quais premissas serão necessárias
icone: database
---

## O limite dos saldos
### Os 5,42% em atraso indicam a chance de uma empresa atrasar?

::: colunas 2
::: caixa +
[selo a: Observação · outubro de 2026]
#### 5,42% do saldo
O SCR.data, base pública do Banco Central, registrou R$ 783,50 bilhões em capital de giro com prazo definido. Desse total, R$ 42,49 bilhões estavam em operações com alguma parcela vencida havia mais de 90 dias. [@scr; @scrmet] [§4.1]
:::
::: caixa +
[selo b: Previsão · doze meses]
#### Primeiro atraso por contrato
Para estimar essa probabilidade, seria preciso acompanhar os contratos desde a concessão. Os saldos mostram uma situação em uma data específica. Um mesmo saldo vencido pode aparecer em vários meses consecutivos.
:::
:::

::: porque +
**Por que simular?** A instituição observa o desfecho de um contrato, mas esse único resultado não revela o risco que ele tinha na concessão. A simulação permitirá conhecer esse risco e medir o erro de cada previsão. [@morris2019] [§5.2]
:::

<details><summary>Por que a Selic, a inflação e a atividade econômica ficaram fora do cálculo individual?</summary>

::: colunas 2
::: caixa
#### Perfil das operações
O Documento 3040 orientou a interpretação dos campos de crédito. O SCR.data forneceu saldos e contagens por grupo. A análise concentrou-se no capital de giro com prazo definido para comparar operações com prazos identificáveis. [@doc3040; @scrmet; @scr]
:::
::: caixa
#### Condições macroeconômicas
A investigação explorou a relação entre ciclo econômico e crédito empresarial. Foram usadas a Selic, a inflação e uma medida de atividade econômica. [@marins2013; @sgs; @sidra]
:::
:::

::: limite
Nas doze previsões mensais de 2024, repetir a taxa anterior produziu uma raiz do erro quadrático médio de **0,1540 ponto percentual**, ante **0,1688** na regressão. Essa comparação se limita à janela observada. Os coeficientes agregados não identificam a resposta de cada empresa e ficarão fora da geração das PDs individuais. [§4.3]
:::

</details>

## Do saldo ao evento
### Como um saldo publicado dá origem a uma carteira simulada?

::: colunas 3
::: caixa +
[selo b: 1 · Observar]
#### Reais emprestados
No comércio, as microempresas respondiam por **6,36% do saldo** sem atraso superior a 90 dias em outubro de 2026. Esse percentual indica quanto do dinheiro estava nesse grupo. [@scr]
:::
::: caixa +
[selo a: 2 · Reconstruir]
#### Número de contratos
Ao dividir os saldos dos grupos pelos respectivos valores médios por operação, estima-se quantos contratos representam. Como os das microempresas são menores, elas chegam a **35,51% dos contratos** na simulação de referência. [§4.2]
:::
::: caixa +
[selo g: 3 · Sortear]
#### Perfis e atrasos
Cada contrato receberá um perfil de porte, credor e prazo. O simulador atribuirá um risco ao perfil e sorteará se houve atraso. Mesmo com risco de 5%, uma empresa pode terminar o ano em dia. [§5.2]
:::
:::

::: limite +
**Onde entram as premissas?** Há grupos sem contagem publicada, por isso serão testadas nove combinações de premissas sobre quantidades e saldos médios. Os riscos individuais serão definidos no experimento. A média inicial de 5% é uma escolha experimental, distinta dos 5,42% do saldo em atraso. [@scrmet]
:::

<details><summary>Como variam os números entre os setores?</summary>

No comércio, a participação das microempresas passa de pouco mais de seis em cada cem reais para cerca de 36 em cada cem contratos simulados. A diferença decorre do saldo médio por operação. [§4.2] {.lead2}

| Setor | Saldo das microempresas | Contratos simulados de microempresas | Saldo médio simulado do setor |
|---|---|---|---|
| Agropecuária | 4,53% | 32,42% | R$ 256.597 |
| Comércio | 6,36% | 35,51% | R$ 106.826 |
| Transformação | 3,66% | 36,32% | R$ 190.133 |

Cálculos de outubro de 2026 com as premissas de referência. A parcela do saldo exclui operações com atraso superior a 90 dias. O saldo médio considera o setor inteiro. [@scr] [§4.2] {.small .muted}

::: porque
**Por que separar os pesos?** Um contrato pequeno conta tanto quanto um grande na avaliação da PD por operação. No cálculo monetário, o mesmo erro de probabilidade pesa mais sobre o maior saldo.
:::

</details>

## Calibração das carteiras
### Que parte da simulação tem apoio nos dados?

::: colunas 2
::: caixa +
#### Saldos observados
O SCR.data informa quanto se emprestou a cada grupo. Em algumas células com saldo positivo, a quantidade de contratos é desconhecida. No cálculo de referência, foram admitidas cinco operações por célula omitida e saldos médios iguais entre contratos em dia e inadimplentes. [@scrmet]
:::
::: caixa +
#### Premissas que serão variadas
A análise considera uma, cinco ou vinte operações nas células omitidas. O saldo médio dos inadimplentes pode ser metade, igual ou o dobro do saldo dos demais. As nove combinações ajudam a medir a dependência das conclusões em relação a essas escolhas. [§4.2]
:::
:::

::: limite +
Reproduzir os saldos publicados confere a aritmética da reconstrução. Várias distribuições de contratos podem gerar os mesmos totais. **Os riscos individuais são estipulados para o experimento.** [§5.2]
:::

<details><summary>O que significa calibrar as carteiras e as previsões?</summary><p>Ao calibrar a carteira, verifica-se se os saldos simulados reproduzem, em média, as participações publicadas pelo Banco Central. Ao calibrar a previsão, compara-se o risco previsto para um grupo com a frequência de atrasos nesse grupo. Uma carteira pode reproduzir os saldos publicados e ainda admitir riscos muito diferentes para cada empresa.</p></details>

## Informação disponível
### O que entra no ajuste e o que fica reservado à avaliação

```componente entidades
- nome: Porte
  grao: Atributo 1
  descricao: Indica se o tomador é microempresa.
- nome: Credor
  grao: Atributo 2
  descricao: Indica se o credor é uma cooperativa.
- nome: Prazo
  grao: Atributo 3
  descricao: Indica se o prazo supera 365 dias.
- nome: Evento
  grao: Treinamento
  descricao: Atraso sorteado segundo o risco do contrato.
- nome: Saldo
  grao: Mensuração
  descricao: Pondera os erros no cálculo em reais.
- nome: PD verdadeira
  grao: Avaliação
  descricao: Probabilidade usada no sorteio
  trancada: sim
```

::: limite +
Os três atributos binários formam até **oito perfis**. O desenho manterá um contrato por tomador e acompanhamento completo. O modelo será avaliado em uma amostra separada de contratos. [§5.1, §5.2]
:::
