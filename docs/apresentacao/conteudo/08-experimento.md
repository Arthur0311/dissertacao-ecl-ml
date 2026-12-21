---
titulo: O experimento passo a passo
descricao: Como comparar os modelos nos mesmos contratos, desde a concessão até a avaliação
icone: play
---

## Uma repetição {.essencial}
### O que acontece em uma rodada da simulação?

Considere as duas instituições do exemplo. A cada rodada, ou **bloco**, serão sorteados novos contratos. O histórico de B crescerá de zero para 50, 250, 1.000 e 3.000 contratos. Os métodos serão avaliados nos mesmos 2.500 contratos de teste, separados dos usados no ajuste. Selecione uma etapa para ver os detalhes. [@morris2019] [§5.4]

<div class="pipe" id="experimento" role="group" aria-label="Etapas de uma repetição">
  <button class="pn" aria-pressed="true"><span class="ic" data-i="database"></span><b>1 · Origem A</b>4.000 contratos</button>
  <button class="pn"><span class="ic" data-i="target"></span><b>2 · Destino B</b>De 0 a 3.000 contratos</button>
  <button class="pn"><span class="ic" data-i="sliders"></span><b>3 · Ajuste</b>Com e sem dados de A</button>
  <button class="pn"><span class="ic" data-i="flask"></span><b>4 · Teste em B</b>Outros 2.500 contratos</button>
  <button class="pn"><span class="ic" data-i="bars"></span><b>5 · Previsão</b>Erro por contrato</button>
  <button class="pn"><span class="ic" data-i="coins"></span><b>6 · Carteira</b>Erro total em reais</button>
</div>

<div class="box" id="expNotas" aria-live="polite">
  <p>O modelo da origem aprenderá com o perfil e o histórico de pagamento dos 4.000 contratos de A. A probabilidade que o simulador usou para sortear cada atraso ficará reservada à avaliação.</p>
  <p>B começará sem histórico e receberá os resultados de 50, 250, 1.000 e 3.000 contratos. Os primeiros 50 permanecerão nos grupos maiores, para que o efeito de ter mais informações possa ser acompanhado na mesma carteira.</p>
  <p>O modelo local usará apenas o histórico de B. Outro aproveitará as previsões de A e usará esse mesmo histórico para corrigi-las. Se um ajuste for inviável, a tentativa será registrada.</p>
  <p>Os 2.500 contratos de teste serão exclusivos da avaliação. Todos os métodos receberão os mesmos perfis, para que a comparação seja feita sobre os mesmos riscos.</p>
  <p>A avaliação comparará as previsões com as probabilidades usadas para sortear os atrasos. Duas empresas com o mesmo risco podem terminar o ano com resultados diferentes.</p>
  <p>A perda estimada de cada operação será somada às demais. A diferença em relação à soma calculada com os riscos conhecidos indica quanto a escolha do modelo afetou a mensuração.</p>
</div>

::: porque +
**O que vai variar entre as rodadas?** Serão combinadas duas formas de definir o risco, com e sem interação entre atributos, e quatro cenários. As carteiras podem ser semelhantes ou diferir na composição dos clientes, no nível geral do risco ou na relação entre o perfil e o atraso. São oito condições. [§5.3]
:::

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
