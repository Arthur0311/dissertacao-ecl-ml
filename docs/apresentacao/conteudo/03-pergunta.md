---
titulo: Questão de pesquisa e objetivos
descricao: O que os estudos anteriores deixam em aberto e como a dissertação pretende avançar
icone: book
---

## Contribuição científica
### O que ainda se pretende esclarecer?

Estudos sobre crédito já examinaram a transferência entre produtos e a calibração das probabilidades, isto é, a concordância entre o risco previsto e o observado. [@suryanto2022; @did2024; @vancalster2019]

::: colunas 2
::: caixa +
#### O que muda com o histórico?
Em um estudo sobre recuperação de crédito, a vantagem de transferir informações diminuiu à medida que aumentou a amostra local. Aqui, o interesse recai sobre uma etapa anterior. Será que o mesmo acontece ao prever quem entrará em atraso? [@gerling2026]
:::
::: caixa +
#### O que muda ao somar os erros?
Dar mais peso aos contratos de maior valor ao avaliar uma previsão é uma forma de considerar a exposição. No cálculo da perda total, há outro efeito. Uma estimativa acima do risco pode compensar outra abaixo dele, como no exemplo dos R$ 900. [@qu2026]
:::
:::

::: porque +
**Contribuição pretendida.** Para os mesmos contratos, a pesquisa mostrará a qualidade das probabilidades, a frequência com que a escolha do modelo muda ao medir o erro em reais, em cada direção, e quantas vezes foi possível comparar os dois métodos. A leitura dirigida de cinco trabalhos não identificou essa análise conjunta. A revisão continua aberta. [§2.4]
:::

<details><summary>Como a proposta se distingue dos cinco estudos examinados?</summary>

A triagem inicial reuniu 204 estudos na Web of Science. Para delimitar a contribuição, a leitura dirigida incluiu também trabalhos da busca complementar. Os cinco antecedentes abaixo ilustram o recorte. [§2.4]

| Antecedente | Aspecto examinado | Como a proposta desenvolve a comparação |
|---|---|---|
| [@suryanto2022] | Transferência entre produtos e ordenação dos clientes | Avaliar a probabilidade atribuída a cada contrato à medida que o histórico cresce. |
| [@did2024] | Calibração da probabilidade de inadimplência e escore de Brier | Comparar previsões com o risco conhecido e registrar ajustes inviáveis. |
| [@gerling2026] | Recuperação de crédito sob mudanças entre populações | Investigar a entrada em atraso e separar três tipos de mudança. |
| [@tolikas2026] | Redistribuição do risco entre grupos sob estabilidade agregada | Preservar a média por contrato ao inverter a ordem de risco. |
| [@qu2026] | Erro quadrático ponderado pela exposição | Verificar quanto os erros de sinais opostos se compensam na soma em reais. |

O escore de Brier mede o erro quadrático de uma previsão de probabilidade. A versão ponderada pelo saldo servirá de diagnóstico adicional. Dois dos cinco antecedentes são versões de trabalho. [@did2024; @gerling2026] {.small .muted}

</details>

## Questão de pesquisa
### A pergunta que orienta a dissertação

> Como a ==disponibilidade de dados locais==, a ==heterogeneidade entre carteiras== e a ==flexibilidade dos modelos preditivos== influenciam a ==qualidade das estimativas de probabilidade de inadimplência=={.o} obtidas com e sem transferência de aprendizado? {+}

::: colunas 2 {style="margin-top:18px"}
::: caixa +
#### O que se pretende avaliar
Por exemplo, um prazo mais longo pode indicar maior risco entre as microempresas e menor risco entre as demais. Interessa saber quando um modelo capaz de captar essa diferença melhora a previsão. [§1.1]
:::
::: caixa +
#### Como avaliar a resposta
Primeiro, será comparada a qualidade das probabilidades por contrato. Depois, será examinado se a escolha do método muda quando se considera a perda em reais da carteira inteira. [§1.2]
:::
:::

## Objetivos
### Como a pergunta se traduz em cinco objetivos?

A comparação começará pela construção das carteiras e terminará no cálculo da perda em reais. Selecione uma etapa para conhecer o objetivo correspondente. [§1.2] {.lead2}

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

## Delimitação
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
