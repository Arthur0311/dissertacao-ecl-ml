---
titulo: Validade e execução
descricao: O que os pilotos permitiram decidir, o cronograma e as questões para a orientação
icone: shield
---

## Validade
### Até onde os resultados poderão ser generalizados?

::: colunas 2
::: caixa +
#### O que a simulação permite
- Comparar os métodos nos mesmos contratos, conhecendo a PD usada para gerar cada atraso.
- Identificar a perda causada por uma inversão da ordem de risco, mesmo com a média preservada.
- Examinar separadamente as falhas de ajuste e o desempenho entre os pares disponíveis.
:::
::: caixa +
#### O que ficará em aberto
- Oito perfis limitam a variedade de relações que o modelo pode aprender.
- Os saldos agregados admitem diferentes distribuições de contratos.
- A inversão completa é um teste de estresse. Sua frequência em carteiras reais é desconhecida. [§5.3, §5.5]
:::
:::

::: limite +
Uma extensão com dados institucionais dependerá de acesso autorizado e de proteção dos registros. Separar tomadores e datas permitirá reservar períodos posteriores para teste. Reamostrar uma única instituição ainda limita a generalização entre bancos. [@schreck2024; @sigilo; @lgpd] [§10]
:::

## Cronograma
### Como organizar os doze meses de pesquisa

```componente cronograma
- de: 1
  ate: 2
  tarefa: Atualizar buscas e aprofundar a leitura dos antecedentes
- de: 2
  ate: 3
  tarefa: Verificar acesso e maturação dos registros institucionais
- de: 3
  ate: 4
  tarefa: Registrar protocolo, sementes, precisão e orçamento
- de: 4
  ate: 6
  tarefa: Executar as comparações confirmatórias
- de: 6
  ate: 8
  tarefa: Examinar sensibilidades e, se viável, regras de escolha
- de: 8
  ate: 9
  tarefa: Decompor os erros e discutir os efeitos contábeis
- de: 9
  ate: 12
  tarefa: Redigir, revisar e preparar o material de reprodução
```

Cronograma indicativo. A etapa principal poderá prosseguir independentemente da extensão institucional. [§10] {.small .muted style="margin-top:10px"}

## Viabilidade
### Do ensaio de execução ao experimento confirmatório

::: colunas 2
::: caixa +
[selo g: Realizado]
#### 32 blocos em 25,91 segundos
No ensaio de custo, 1.594 das 1.760 tentativas produziram previsões. Em 160 casos faltavam contratos locais por construção. Em seis, observou-se apenas uma classe.
:::
::: caixa +
[selo b: Planejado]
#### 48.000 blocos independentes
Onze estratégias e cinco históricos por bloco resultarão em 2.640.000 tentativas. As duas versões da logística exigirão 48.000 avaliações adicionais para a comparação das interações sob igualdade.
:::
:::

::: porque +
**O que cabe nessa estimativa?** Mantido o ritmo observado, o núcleo exigiria cerca de 10,8 horas em sequência. O cálculo exclui gravação final, controles e análises complementares. As repetições terão quantidade fixa, sem substituir os blocos em que um método falhar. [§7.6]
:::

## Discussão com a orientação
### Três decisões para a próxima etapa

::: colunas 3
::: caixa +
#### Flexibilidade
Manter H4 como teste do ajuste local e tratar os quatro efeitos relativos da inclusão de interações como estimativas planejadas é suficiente para responder à pergunta? [§5.6]
:::
::: caixa +
#### Repercussão contábil
A escolha de 250 contratos como referência está adequada, considerando a disponibilidade de todos os pares no piloto e as falhas observadas com 50 contratos? [§7.4]
:::
::: caixa +
#### Escopo
Convém reservar a escolha automática por nível de acesso e a avaliação institucional para extensões, priorizando a comparação de PD e do erro em reais? [§10]
:::
:::

::: limite +
O protocolo confirmatório ainda será registrado. A proposta detalha as hipóteses e os critérios de decisão. O relatório documenta os dados públicos, os pilotos e os ensaios de sensibilidade.
:::

<div class="cta" style="margin-top:16px"><a class="btn pri" target="_blank" rel="noopener" href="proposta/v7.6/proposta.pdf">Proposta · PDF</a><a class="btn" target="_blank" rel="noopener" href="investigacao/v7.6/relatorio.pdf">Relatório · PDF</a></div>
