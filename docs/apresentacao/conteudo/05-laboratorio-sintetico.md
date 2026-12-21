---
titulo: Construção das carteiras
descricao: Da composição por saldo à frequência de contratos e às duas funções de risco
icone: database
---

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

## Funções e controles
### Como o perfil da empresa afeta o risco?

A probabilidade média na origem será de 5% no cenário de referência. Em cada função, o intercepto ajustará essa média. Os coeficientes foram escolhidos para o experimento. [§5.2, §5.3] {.lead2}

```componente dgp
- rotulo: L · Aditiva
  papel: núcleo
  titulo: Efeitos separados
  texto: |
    Na escala do logito, o índice é **a + 0,9x₁ − 0,65x₂ + 0,4x₃**. A mudança associada ao prazo é a mesma nos dois grupos de porte.
- rotulo: N · Interações
  papel: núcleo
  titulo: O efeito depende do porte
  texto: |
    Somam-se **0,7x₁x₂ − 0,6x₁x₃** ao índice de L. O efeito do prazo passa de +0,4 para −0,2 quando o tomador é microempresa. O desenho permite saber quais interações deveriam ser estimadas.
- rotulo: Composição
  papel: cenário
  titulo: Muda a frequência dos perfis
  texto: |
    O comércio fornecerá a composição da origem e a agropecuária, a do destino. Esse par apresentou a maior distância nas nove combinações de premissas. A função de risco continuará a mesma.
- rotulo: Estrutura
  papel: estresse
  titulo: Muda a ordem de risco
  texto: |
    O índice recebe **−1,8x₁ + 0,8x₂**. Na função L, o efeito do porte passa de +0,9 a −0,9. O intercepto será reajustado para preservar a média de 5% por contrato.
- rotulo: Dispersão
  papel: controle
  titulo: Muda a distância entre os riscos
  texto: |
    Multiplicar a parte variável do índice por 0,5 ou 1,5 preserva a ordem dos perfis. O intercepto volta a igualar a PD média. Assim se poderá investigar quando vale corrigir também a inclinação do escore.
```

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
