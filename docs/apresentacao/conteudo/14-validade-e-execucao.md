---
titulo: Limitações, viabilidade e cronograma
descricao: Quais conclusões serão possíveis e o que cabe nos doze meses de pesquisa
icone: shield
---

## Validade {.essencial}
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
A etapa principal prevê 6.000 repetições por condição, 48.000 ao todo. O ensaio de custo sugere cerca de 10,8 horas de processamento para o núcleo das comparações, sem as análises adicionais. [§7.6]

Uma extensão com dados institucionais dependerá de acesso autorizado e de proteção dos registros. Separar tomadores e datas permitirá reservar períodos posteriores para teste. Reamostrar uma única instituição ainda limita a generalização entre bancos. [@schreck2024; @sigilo; @lgpd] [§10]
:::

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
Quatro estratégias (R1 a R4) serão avaliadas com dois algoritmos cada. Somadas a R0, RB e R5, serão onze alternativas. Com cinco históricos por bloco, serão 2.640.000 tentativas. As duas versões da logística exigirão 48.000 avaliações adicionais para a comparação das interações sob igualdade.
:::
:::

::: porque +
**O que cabe nessa estimativa?** Mantido o ritmo observado, o núcleo exigiria cerca de 10,8 horas em sequência. O cálculo exclui gravação final, controles e análises complementares. As repetições terão quantidade fixa, sem substituir os blocos em que um método falhar. [§7.6]
:::

## Cronograma {.essencial}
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
