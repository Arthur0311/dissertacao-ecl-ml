---
titulo: Fatores e estratégias
descricao: O que cada modelo poderá conhecer da origem e como será feita a comparação no destino
icone: sliders
---

## Combinações experimentais
### Como separar as três dimensões da pergunta?

::: colunas 3
::: caixa +
#### Histórico local
Os modelos terão acesso aos resultados de **0, 50, 250, 1.000 ou 3.000 contratos**. Os primeiros 50 permanecem entre os 250 e assim por diante.
:::
::: caixa +
#### Diferença entre carteiras
Haverá **quatro condições**. A igualdade será a referência. Nas demais, mudarão a composição, o nível do risco ou a relação entre o perfil do contrato e o atraso.
:::
::: caixa +
#### Flexibilidade
A regressão logística e o *gradient boosting* serão estimados em duas populações. Na função **L**, os efeitos se somam. Na **N**, eles também interagem. [@friedman2001]
:::
:::

::: porque +
**Por que registrar os eventos?** Com 250 contratos e risco médio de 5%, esperam-se 12,5 atrasos. A 1%, a expectativa cai para 2,5. O desenho fixa o número de contratos. A contagem de eventos depende também do risco e do acaso. [§5.3, §5.4]
:::

## Estratégias de estimação
### O que a instituição precisa conhecer da origem?

```componente regimes
marca: "[§6]"
itens:
- codigo: R0
  nome: Taxa externa
  descricao: |
    Todos recebem a taxa de eventos da origem, com um pequeno ajuste para evitar probabilidades iguais a zero ou um.
  zero_evento: |
    Pode ser usada mesmo sem contratos locais, desde que o evento e o horizonte sejam comparáveis.
  por_que: |
    Mostra quanto se consegue prever conhecendo apenas a frequência externa.
- codigo: RB
  nome: Taxa atualizada
  descricao: |
    A taxa externa recebe peso equivalente a 50 contratos na referência. A atualização incorpora as contagens locais. Pesos de 10 e 200 serão avaliados separadamente.
  zero_evento: |
    Contratos sem atraso reduzem a estimativa. Sem contratos, mantém-se R0.
  por_que: |
    Permite estudar quanto confiar na informação inicial quando há poucos eventos.
- codigo: RB2
  nome: Faixas
  descricao: |
    A mediana do escore externo separa duas faixas. A taxa de cada faixa é atualizada com os resultados locais. É uma análise complementar.
  zero_evento: |
    O peso da origem sustenta a estimativa nas faixas com poucas observações.
  por_que: |
    Permite observar o que se ganha ao distinguir dois grupos de risco.
- codigo: R1
  nome: Local
  descricao: |
    O modelo é ajustado apenas com os atributos e os eventos do destino.
  zero_evento: |
    Sem as duas classes, o ajuste local do piloto fica indisponível.
  por_que: |
    É a referência para medir o que se ganha ou perde ao recorrer à origem.
- codigo: R2
  nome: Conjunto
  descricao: |
    O modelo reúne registros individuais compatíveis das duas carteiras.
  zero_evento: |
    Pode aproveitar os eventos da origem. Sem histórico local, equivale a R3.
  por_que: |
    Ajuda a avaliar quando o ganho de tamanho compensa misturar populações.
- codigo: R3
  nome: Direto
  descricao: |
    O modelo da origem é aplicado ao destino sem alteração.
  zero_evento: |
    O modelo pode produzir previsões antes de se conhecer qualquer resultado local.
  por_que: |
    Isola o desempenho da previsão que vem da origem, antes de qualquer correção.
- codigo: R4
  nome: Recalibração
  descricao: |
    O destino estima uma correção penalizada do intercepto do escore externo. A ordem dos clientes é preservada.
  zero_evento: |
    Com contratos locais, a penalização pode sustentar a correção mesmo sem atrasos. Sem contratos, não há ajuste.
  por_que: |
    A diferença frente a R3 mede o efeito da correção e a diferença frente a R1 mede o ganho relativo ao ajuste local.
- codigo: R5
  nome: Adaptação
  descricao: |
    A logística revê o intercepto e os coeficientes. A penalização limita o afastamento em relação aos parâmetros da origem.
  zero_evento: |
    Exige dados locais. Com poucos eventos, a estimativa tende a depender mais dos coeficientes externos.
  por_que: |
    Pode alterar a ordem dos clientes quando uma mudança de nível seria insuficiente.
```

## Flexibilidade
### De onde pode vir a vantagem de um modelo?

::: colunas 2
::: caixa +
#### Logística e árvores
A logística aditiva estima efeitos separados no logito da PD. O *boosting* combina árvores e pode aprender interações sem que o analista as indique antecipadamente. A comparação também muda a forma de estimação e de regularização. [@friedman2001]
:::
::: caixa +
#### A mesma logística com e sem interações
Serão acrescentados os produtos entre porte e credor e entre porte e prazo. Em R1, os coeficientes serão estimados no destino. Em R4, virão da origem e o destino corrigirá apenas o nível. [§5.6]
:::
:::

::: porque +
**Por que comparar as duas versões da logística?** Os produtos são conhecidos na simulação. Em L, estimá-los acrescenta parâmetros desnecessários. Em N, eles fazem parte da função verdadeira. Isso ajuda a interpretar o custo de estimar relações adicionais com poucos dados.
:::

## Treinamento e teste
### Quais dados serão compartilhados pelos modelos?

::: colunas 3
::: caixa +
[selo b: Origem]
#### 4.000 contratos
Servirão ao ajuste externo. Os ensaios com 1.000 e 8.000 contratos ajudam a avaliar a dependência do resultado em relação ao tamanho da origem.
:::
::: caixa +
[selo a: Destino]
#### Até 3.000 contratos
Cada ampliação preservará os contratos das etapas anteriores. O crescimento do histórico representa mais observações disponíveis, sem simular a passagem do tempo.
:::
::: caixa +
[selo g: Teste]
#### 2.500 contratos
Uma amostra separada do destino será comum a todos os métodos e tamanhos de histórico dentro de cada repetição.
:::
:::

::: limite +
Cada conjunto dessas amostras forma um **bloco**. A incerteza será calculada entre blocos independentes. Os cinco tamanhos de histórico do mesmo bloco compartilham contratos e serão analisados em conjunto. [@morris2019] [§5.4]
:::
