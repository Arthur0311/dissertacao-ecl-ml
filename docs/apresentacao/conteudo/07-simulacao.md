---
titulo: Por que e como simular
descricao: Dos saldos publicados pelo Banco Central à construção de contratos com risco conhecido
icone: flask
---

## Do saldo ao evento {.essencial}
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

## Planejamento da simulação
### Como organizar as decisões antes de simular

O roteiro ADEMP organiza cinco decisões de um estudo de simulação. Selecione uma letra para examinar sua aplicação à proposta. [@morris2019] {.lead2}

```componente ademp
fonte: |
  Desenho previsto para a etapa confirmatória. [§3, §5, §6, §7]
itens:
- letra: A
  nome: Objetivo
  titulo: Em que condições vale a pena transferir?
  texto: |
    A pesquisa comparará a qualidade das probabilidades estimadas com dados locais e com informação de outra carteira, à medida que o histórico local aumenta.
- letra: D
  nome: Geração de dados
  titulo: Quais carteiras serão comparadas?
  texto: |
    Duas funções de risco serão combinadas com quatro condições entre origem e destino. A composição terá como referência os dados públicos de capital de giro.
- letra: E
  nome: Quantidade de interesse
  titulo: Qual diferença se pretende estimar?
  texto: |
    A diferença média de perda entre métodos avaliados nos mesmos contratos, nas repetições em que ambos produzirem previsões. A proporção de pares disponíveis acompanhará a média.
- letra: M
  nome: Métodos
  titulo: Que informação poderá vir da origem?
  texto: |
    A origem poderá fornecer uma taxa, um escore, coeficientes ou registros individuais. Cada estratégia exige um nível de acesso diferente.
- letra: P
  nome: Desempenho
  titulo: Como será avaliada a previsão?
  texto: |
    A perda logarítmica esperada será o critério principal. A calibração e a ordenação ajudarão a interpretar a diferença. A consequência contábil será medida no conjunto da carteira.
```
