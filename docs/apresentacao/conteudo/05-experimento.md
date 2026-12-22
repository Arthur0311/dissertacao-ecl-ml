---
titulo: O experimento passo a passo
descricao: Da geração dos atrasos à comparação das previsões nos mesmos contratos
icone: flask
---

## Uma repetição
### O que acontece em uma rodada da simulação?

O modelo de A será estimado com 4.000 contratos. Em cada rodada da simulação de Monte Carlo, chamada de **bloco**, serão sorteados novos contratos nas duas instituições. Em B, os primeiros 50 contratos farão parte dos 250, que por sua vez estarão entre os 1.000 e os 3.000. Haverá também uma comparação sem histórico local. Os métodos serão avaliados nos mesmos 2.500 contratos de teste, separados dos usados no ajuste. Selecione uma etapa para ver os detalhes. [@morris2019] [§5.4]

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

## Risco, previsão e evento
### Um contrato pode ter risco de 8% e terminar em dia

::: colunas 3
::: caixa
[selo g: PD verdadeira]
<div class="f" style="margin:4px 0">PD<sup>*</sup><sub>12,i</sub></div>

Probabilidade usada pelo simulador. {.small}
:::

::: caixa
[selo a: PD estimada]
<div class="f" style="margin:4px 0"><span class="hat">PD</span><sub>12,i</sub></div>

Saída do modelo. {.small}
:::

::: caixa
[selo b: Evento observado]
<div class="f" style="margin:4px 0">Y<sub>12,i</sub> ∈ {0, 1}</div>

Sujeito à variabilidade aleatória. {.small}
:::
:::

::: colunas 2 {style="margin-top:14px"}
::: caixa
<div class="ctl"><label>PD verdadeira de cada um dos 100 contratos<output id="qPo"></output><input type="range" id="qP" min="1" max="30" step="1" value="8"></label></div>

<div class="dots" id="qDots" aria-hidden="true"></div>

<div style="display:flex;gap:10px;align-items:center"><button class="btn" id="qGo">Sortear os atrasos novamente</button><span class="small" id="qMsg" aria-live="polite"></span></div>
:::
::: grupo
Mantendo o risco fixo, sorteie novamente os eventos. A frequência de atrasos pode mudar mesmo que a previsão esteja correta. [§7.1]

::: porque {style="margin-top:8px"}
**Por que conhecer o risco verdadeiro?**
É possível ponderar os dois desfechos por suas probabilidades e reduzir a influência de um único sorteio na avaliação dos modelos. [@morris2019]
:::
:::
:::

## Funções e controles
### Como o perfil da empresa afeta o risco?

No cenário de referência, a probabilidade média em A será de 5%. Na função L, o efeito do prazo é o mesmo para todos os portes. Na função N, um prazo maior pode elevar o risco de um grupo e reduzi-lo em outro. Os coeficientes são escolhas experimentais. [§5.2, §5.3] {.lead2}

```componente dgp
- rotulo: L · Aditiva
  papel: núcleo
  titulo: Efeitos separados
  texto: |
    O índice de risco é **a + 0,9x₁ − 0,65x₂ + 0,4x₃**. A mudança associada ao prazo é a mesma nos dois grupos de porte.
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

<details><summary>Como interpretar os símbolos das duas funções?</summary>

Os indicadores x₁, x₂ e x₃ valem 1 quando a empresa é microempresa, o credor é cooperativa e o prazo supera 365 dias, respectivamente. Nos demais casos, o indicador correspondente vale zero. O índice expressa o logito da probabilidade p, ou seja, ln[p/(1 − p)]. A constante a ajusta o risco médio na origem. [§5.2]

</details>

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
