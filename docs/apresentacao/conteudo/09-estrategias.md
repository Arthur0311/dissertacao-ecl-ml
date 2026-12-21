---
titulo: Estratégias de estimação
descricao: O que se pode fazer com uma taxa média, com previsões individuais ou com os registros da origem
icone: sliders
---

## Três alternativas {.essencial}
### O que a instituição B pode fazer com a previsão de A?

::: colunas 3
::: caixa +
[selo b: R1 · Local]
#### Aprender sozinha
B estima o risco usando apenas os resultados dos próprios contratos. Essa será a referência para avaliar se a experiência de A acrescenta informação útil.
:::
::: caixa +
[selo a: R3 · Direta]
#### Aplicar a previsão de A
B mantém a probabilidade que A atribuiu a cada cliente. Pode fazer isso antes mesmo de observar os primeiros atrasos locais.
:::
::: caixa +
[selo g: R4 · Recalibração]
#### Corrigir o nível
Se as previsões de A forem sistematicamente baixas em B, o histórico local poderá elevar as probabilidades. A ordem dos clientes, do menor para o maior risco, continuará a mesma.
:::
:::

::: porque +
**Quando seria preciso ir além?** Suponha que as microempresas sejam o grupo de maior risco em A e o de menor risco em B. Uma correção geral manteria a ordem equivocada. Se B tiver acesso aos coeficientes de A, poderá rever o peso do porte no modelo (R5). [@vergouwe2017] [§6]
:::

<details><summary>Como decidir quando faltam dados?</summary><p>Se B conhecer apenas a taxa média de A, poderá usá-la como referência inicial e atualizá-la à medida que observar os próprios contratos. Se tiver previsões individuais de A, poderá usá-las diretamente quando o ajuste local falhar. A pesquisa registrará os casos em que nenhuma alternativa estiver disponível.</p></details>

<details><summary>O que significam os outros códigos do gráfico?</summary><p>R0 atribui a todos a taxa de atrasos da origem. R2 reúne os contratos individuais das duas instituições para ajustar um único modelo. Essa opção só existe se os registros forem compatíveis e puderem ser compartilhados.</p></details>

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
