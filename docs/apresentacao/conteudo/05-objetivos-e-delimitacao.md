---
titulo: Questão de pesquisa e objetivos
descricao: O que será investigado nas operações de capital de giro de pessoas jurídicas
icone: target
---

## Questão de pesquisa {.essencial}
### A pergunta que orienta a dissertação

> Como a ==disponibilidade de dados locais==, a ==heterogeneidade entre carteiras== e a ==flexibilidade dos modelos preditivos== influenciam a ==qualidade das estimativas de probabilidade de inadimplência=={.o} obtidas com e sem transferência de aprendizado? {+}

::: colunas 2 {style="margin-top:18px"}
::: caixa +
#### O que vai variar
A pesquisa avaliará o efeito do histórico local, das diferenças entre carteiras e da capacidade de um modelo de aprender, por exemplo, que o prazo pode afetar de maneira distinta empresas de portes diferentes. [§1.1]
:::
::: caixa +
#### Como avaliar a resposta
Primeiro, será comparada a qualidade das probabilidades por contrato. Depois, será examinado se a escolha do método muda quando se considera a perda em reais da carteira inteira. [§1.2]
:::
:::

<details><summary>Quais são os cinco objetivos específicos?</summary>
<ol><li>Construir carteiras em que seja possível controlar a composição e a relação entre o perfil e o risco.</li><li>Comparar a estimação local com a transferência conforme aumenta o histórico.</li><li>Distinguir as situações em que basta corrigir o nível do risco daquelas em que é preciso rever o peso dos atributos.</li><li>Medir o efeito de incluir interações no ajuste local e na recalibração de um modelo externo.</li><li>Examinar o peso dos saldos e a compensação dos erros na perda da carteira.</li></ol></details>

## Objetivos
### O que se pretende investigar

O objetivo geral é avaliar como a quantidade de informação local, as diferenças entre as carteiras e a flexibilidade dos modelos afetam a qualidade das estimativas de PD com e sem transferência de aprendizado. [§1.2] {.lead2}

```componente objetivos
marca: "[§1.2]"
itens:
- rotulo: 1 Carteiras
  texto: |
    Construir carteiras simuladas que permitam variar a composição dos contratos e a relação entre suas características e o risco de inadimplência.
- rotulo: 2 Histórico
  texto: |
    Comparar as estimativas obtidas apenas com dados locais às que incorporam informações de outra carteira, conforme aumenta o número de contratos e de eventos observados.
- rotulo: 3 Adaptação
  texto: |
    Identificar em que situações basta corrigir o nível das probabilidades externas e em quais é preciso rever o peso das características dos contratos.
- rotulo: 4 Interações
  texto: |
    Verificar como a inclusão de interações afeta a precisão das probabilidades quando o modelo é estimado localmente e quando a instituição recalibra uma previsão externa.
- rotulo: 5 Perda esperada
  texto: |
    Medir como o valor dos contratos e a compensação dos erros de previsão afetam a estimativa da perda esperada de crédito.
```

::: porque +
**Por que comparar os mesmos contratos?** Se dois métodos fossem avaliados em grupos de risco distintos, uma diferença na carteira de teste poderia parecer uma diferença de qualidade entre os modelos. [@morris2019]
:::

## Delimitação {.essencial}
### Quais contratos e quais eventos entrarão na análise?

::: colunas 2
::: caixa +
[selo g: Experimento principal]
- Operações simuladas de capital de giro de pessoas jurídicas, com prazo definido.
- Um contrato por tomador, sem atraso anterior superior a 90 dias no histórico considerado.
- A probabilidade de inadimplência (PD) será a chance de ocorrer o primeiro atraso superior a 90 dias nos doze meses seguintes à concessão, antes da quitação.
:::
::: caixa +
[selo b: Extensão condicionada ao acesso]
- Uma base institucional permitiria testar as previsões em períodos posteriores.
- A quitação encerraria a exposição. Uma interrupção sem explicação deixaria o resultado desconhecido.
- Uma única instituição não permitiria validar a transferência entre bancos independentes.
:::
:::

::: limite +
Os pilotos usaram registros públicos agregados e contratos simulados. A comparação confirmatória poderá ser realizada sem microdados institucionais. [§5.1, §10]
:::
