---
titulo: A investigação dos dados brasileiros
descricao: O que os registros de crédito permitem observar e por que não revelam o risco de cada empresa
icone: database
---

## O limite dos saldos {.essencial}
### Quanto do saldo está em atraso e quem entrará em atraso?

::: colunas 2
::: caixa +
[selo a: Observação · outubro de 2026]
#### 5,42% do saldo
O SCR.data, base pública do Banco Central, registrou R$ 783,50 bilhões em capital de giro com prazo definido. Desse total, R$ 42,49 bilhões estavam em operações com alguma parcela vencida havia mais de 90 dias. [@scr; @scrmet] [§4.1]
:::
::: caixa +
[selo b: Previsão · doze meses]
#### Primeiro atraso por contrato
Para saber quais empresas entrarão em atraso, seria preciso identificar os contratos elegíveis e acompanhá-los. Um mesmo saldo vencido pode aparecer em vários meses consecutivos.
:::
:::

::: porque +
**Por que simular?** A instituição observa o desfecho de um contrato, mas esse único resultado não revela o risco que ele tinha na concessão. A simulação permitirá conhecer esse risco e medir o erro de cada previsão. [@morris2019] [§5.2]
:::

## Fontes públicas
### Como os dados brasileiros orientaram o desenho

::: colunas 2
::: caixa +
#### Perfil das operações
O Documento 3040 orientou a interpretação dos campos de crédito. O SCR.data forneceu saldos e contagens por grupo. A análise concentrou-se no capital de giro com prazo definido para comparar operações com prazos identificáveis. [@doc3040; @scrmet; @scr]
:::
::: caixa +
#### Condições macroeconômicas
A investigação explorou a relação entre ciclo econômico e crédito empresarial. Foram usadas a Selic, a inflação e uma medida de atividade econômica. [@marins2013; @sgs; @sidra]
:::
:::

::: limite +
Nas doze previsões mensais de 2024, repetir a taxa anterior produziu uma raiz do erro quadrático médio de **0,1540 ponto percentual**, ante **0,1688** na regressão. Essa comparação se limita à janela observada. Os coeficientes agregados não identificam a resposta de cada empresa e ficarão fora da geração das PDs individuais. [§4.3]
:::

## Do saldo ao contrato
### Quanto pesam as microempresas na carteira?

No comércio, a participação das microempresas passa de pouco mais de seis em cada cem reais para cerca de 36 em cada cem contratos simulados. A diferença decorre do saldo médio por operação. [§4.2] {.lead2}

| Setor | Saldo das microempresas | Contratos simulados de microempresas | Saldo médio simulado do setor |
|---|---|---|---|
| Agropecuária | 4,53% | 32,42% | R$ 256.597 | {+}
| Comércio | 6,36% | 35,51% | R$ 106.826 | {+}
| Transformação | 3,66% | 36,32% | R$ 190.133 | {+}

Cálculos de outubro de 2026 com as premissas de referência. A parcela do saldo exclui operações com atraso superior a 90 dias. O saldo médio considera o setor inteiro. [@scr] [§4.2] {.small .muted}

::: porque +
**Por que separar os pesos?** Um contrato pequeno conta tanto quanto um grande na avaliação da PD por operação. No cálculo monetário, o mesmo erro de probabilidade pesa mais sobre o maior saldo.
:::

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
