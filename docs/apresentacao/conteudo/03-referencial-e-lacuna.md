---
titulo: Referencial e contribuição
descricao: Três mudanças entre carteiras, a calibração das previsões e os estudos mais próximos
icone: book
---

## Diferenças entre carteiras
### O que pode mudar da origem para o destino?

As curvas ilustram o risco na <span style="color:var(--blue);font-weight:600">origem</span> e no <span style="color:var(--accent);font-weight:600">destino</span>. A referência para as três comparações será o caso em que as carteiras têm a mesma composição e a mesma relação de risco. [§5.3] {.lead2}

```componente heterogeneidades
- titulo: Nível
  termo: intercepto
  texto: |
    O risco aumenta para todos os perfis, preservando a ordem dos clientes. A diferença é constante na escala do logito.
- titulo: Composição
  termo: perfis
  texto: |
    O destino recebe mais clientes de certos perfis. O risco de cada perfil se mantém. As áreas coloridas indicam as distribuições dos clientes.
- titulo: Estrutura
  termo: efeitos
  texto: |
    A relação entre um atributo e o risco muda. No teste de estresse, grupos de empresas trocam de posição na ordem de risco.
```

::: porque +
**Por que separar essas mudanças?** Corrigir o nível pode resolver um deslocamento geral. Se a ordem estiver errada, será necessário rever como as características entram no modelo. [@beque2017; @vergouwe2017]
:::

## Calibração
### As probabilidades previstas correspondem ao risco?

::: colunas 2
::: grupo
<svg class="pl" id="calPlot" viewBox="0 0 320 300" role="img" aria-label="Curva de calibração interativa"></svg>
:::

::: grupo
Calibração é a concordância entre probabilidades previstas e riscos efetivos. A literatura distingue calibração média, inclinação e curva de calibração, e mostra que boa discriminação não garante boa calibração [@vancalster2019].

<div class="ctl box">
  <label>Intercepto de calibração (a)<output id="calAo"></output><input type="range" id="calA" min="-1.5" max="1.5" step="0.05" value="0"></label>
  <label>Inclinação de calibração (b)<output id="calBo"></output><input type="range" id="calB" min="0.3" max="1.8" step="0.05" value="1"></label>
  <p class="small muted" id="calMsg" style="margin:0"></p>
</div>

A diagonal representa a calibração perfeita. Experimente alterar o intercepto mantendo a inclinação em 1. A ordem das previsões permanece a mesma. {.small .muted style="margin-top:8px"}
:::
:::

::: porque
**Por que a ordenação pode enganar?** Um modelo que prevê 2% e 6% para dois grupos ainda os ordenará corretamente se os riscos forem 4% e 12%. A perda estimada, porém, ficará pela metade para saldos e frações de perda iguais. [§2.3]
:::

## Contribuição em exame
### O que os estudos mais próximos deixam em aberto?

A triagem inicial reuniu **204 estudos** da Web of Science. A leitura dirigida de cinco trabalhos, incluindo textos da busca complementar, ajudou a delimitar a contribuição pretendida. [§2.4] {.lead2}

::: colunas 3
::: caixa +
#### Transferência
Trabalhos sobre crédito e recuperação examinam adaptação, calibração e escassez de dados no destino. A recuperação é um desfecho posterior ao atraso. [@suryanto2022; @did2024; @gerling2026]
:::
::: caixa +
#### Composição do risco
Uma taxa agregada estável pode ocultar mudanças na distribuição da inadimplência entre grupos. [@tolikas2026]
:::
::: caixa +
#### Exposição
No Brier ponderado pela exposição, erros de sinais opostos contribuem para a soma dos quadrados. Na estimativa monetária, eles podem se compensar. [@qu2026]
:::
:::

::: limite +
Nos cinco trabalhos examinados, não se encontrou o relato conjunto da qualidade da PD, das duas direções de discordância monetária e da frequência de ajustes inviáveis nos mesmos contratos. Essa é a contribuição a investigar. A revisão seguirá aberta a novos antecedentes.
:::
