---
titulo: Como estimar o risco na nova carteira
descricao: Que informações a instituição B precisa ter para aplicar, corrigir ou adaptar o modelo de A?
icone: sliders
---

## Três alternativas
### O que a instituição B pode fazer com a previsão de A?

::: colunas 3
::: caixa +
[selo b: Local · R1]
#### Usar o histórico de B
B estima o risco usando apenas os resultados dos próprios contratos. Essa será a referência para avaliar se a experiência de A acrescenta informação útil.
:::
::: caixa +
[selo a: Transferência direta · R3]
#### Aplicar a previsão de A
B mantém a probabilidade que A atribuiu a cada cliente. Pode fazer isso antes mesmo de observar os primeiros atrasos locais.
:::
::: caixa +
[selo g: Recalibração · R4]
#### Corrigir o nível
Se as previsões de A forem sistematicamente baixas em B, o histórico local poderá elevar as probabilidades. A ordem dos clientes, do menor para o maior risco, continuará a mesma.
:::
:::

::: porque +
**Quando seria preciso ir além?** Suponha que as microempresas sejam o grupo de maior risco em A e o de menor risco em B. Uma correção geral manteria a ordem equivocada. Se B tiver acesso aos coeficientes de A, poderá rever o peso do porte no modelo (R5). [@vergouwe2017] [§6]
:::

<details><summary>Como decidir quando faltam dados?</summary><p>Se B conhecer apenas a taxa média de A, poderá usá-la como referência inicial e atualizá-la à medida que observar os próprios contratos. Se tiver previsões individuais de A, poderá usá-las diretamente quando o ajuste local falhar. A pesquisa registrará os casos em que nenhuma alternativa estiver disponível.</p></details>

## Estratégias de estimação
### O que muda quando B tem acesso a mais informações?

Com uma taxa média, B já pode fazer uma estimativa inicial. Para reunir as duas amostras em um único modelo, precisará dos registros individuais. Selecione uma estratégia para ver quais dados ela exige. [§6]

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
### Por que comparar a regressão logística com árvores de decisão?

::: colunas 2
::: caixa +
#### Logística e árvores
A regressão de referência soma os efeitos do porte, do credor e do prazo. O *gradient boosting* combina árvores de decisão e pode aprender, por exemplo, que o efeito do prazo depende do porte. A comparação também muda a forma de estimação e de regularização. [@friedman2001]
:::
::: caixa +
#### A mesma logística com e sem interações
Serão acrescentados os produtos entre porte e credor e entre porte e prazo. Em R1, os coeficientes serão estimados no destino. Em R4, virão da origem e o destino corrigirá apenas o nível. [§5.6]
:::
:::

::: porque +
**Por que comparar as duas versões da logística?** Os produtos são conhecidos na simulação. Em L, estimá-los acrescenta parâmetros desnecessários. Em N, eles fazem parte da função verdadeira. Isso ajuda a interpretar o custo de estimar relações adicionais com poucos dados.
:::
