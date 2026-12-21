---
titulo: Dados e simulação
descricao: O que os saldos do SCR.data revelam e como construir carteiras com riscos conhecidos
icone: flask
---

## O limite dos saldos
### Quanto do saldo está em atraso e quem entrará em atraso?

::: colunas 2
::: caixa +
[selo a: Observação · outubro de 2026]
#### 5,42% do saldo
No capital de giro com prazo definido, R$ 42,49 bilhões dos R$ 783,50 bilhões estavam em operações com alguma parcela vencida havia mais de 90 dias. [@scr; @scrmet] [§4.1]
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

## Fluxo da pesquisa
### Dos dados públicos à comparação em reais

<div class="pipe">
  <div class="pn" data-step><span class="ic" data-i="database"></span><b>SCR.data</b>Saldos e perfis de crédito</div>
  <div class="pn" data-step><span class="ic" data-i="flask"></span><b>Carteiras</b>Perfis simulados e risco conhecido</div>
  <div class="pn" data-step><span class="ic" data-i="play"></span><b>Monte Carlo</b>Novos contratos e eventos por repetição</div>
  <div class="pn" data-step><span class="ic" data-i="sliders"></span><b>Previsões</b>Ajustes locais e com transferência</div>
  <div class="pn" data-step><span class="ic" data-i="bars"></span><b>Qualidade da PD</b>Erro nos mesmos contratos</div>
  <div class="pn" data-step><span class="ic" data-i="coins"></span><b>Perda esperada</b>Erro líquido da carteira</div>
</div>

::: porque +
**Quem conhecerá a PD verdadeira?** O programa de avaliação terá acesso às probabilidades usadas no sorteio. Os modelos receberão apenas os atributos e os resultados disponíveis em cada regime. Assim, será possível avaliar a previsão sem fornecer de antemão a resposta ao modelo. [§5.2, §7.1]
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
