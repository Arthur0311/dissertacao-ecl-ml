---
titulo: Referencial e lacuna
descricao: Tipos de heterogeneidade, calibração e a lacuna candidata, ainda a confirmar pela mini revisão
icone: book
---

## Três heterogeneidades
### Três formas de duas carteiras serem diferentes

A proposta separa a heterogeneidade em três componentes [§3.2], que correspondem à taxonomia de mudança de distribuição da literatura [@moreno2012]. <span style="color:var(--blue);font-weight:600">Origem</span> em azul, <span style="color:var(--accent);font-weight:600">destino</span> em vermelho. {.lead2}

```componente heterogeneidades
- titulo: Taxa-base
  termo: prior shift
  texto: |
    Mesma relação entre atributo e risco, em outro nível. A curva sobe ou desce inteira.
- titulo: Composição
  termo: covariate shift
  texto: |
    A mesma curva de risco, mas o destino concentra tomadores em outra região do atributo.
- titulo: Relação condicional
  termo: concept shift
  texto: |
    O mesmo atributo tem efeito diferente sobre o risco no destino. A curva muda de forma.
```

::: porque +
**Por que separar os três?**
Porque o remédio depende do tipo. A correção de intercepto trata diferenças de taxa-base. A reponderação por importância corrige diferenças de composição, mas supõe relação condicional estável e suporte comum [@shimodaira2000], e pesos extremos aumentam a variância [@sugiyama2007]. Diferenças na relação condicional podem provocar transferência negativa [@panyang2010].
:::

## Calibração
### Calibração: a probabilidade prevista corresponde ao risco?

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

Curva: risco = logit⁻¹(a + b · logit(p̂)). A calibração perfeita é a = 0 e b = 1. Ilustração matemática da definição, sem dados. {.small .muted style="margin-top:8px"}
:::
:::

::: porque
**Por que calibração e não só discriminação?**
A perda esperada usa o **valor** da probabilidade, não apenas a ordenação dos contratos. Um modelo que ordena bem e erra o nível distorce o montante estimado. A proposta preserva as distinções entre calibração média, inclinação, discriminação e pontuação probabilística [§3.2] [@vancalster2019].
:::

## Lacuna candidata
### Lacuna candidata, em três eixos combinados

::: colunas 3
::: caixa +
[selo a: Eixo a]
#### Fronteira de utilidade
Onde a transferência deixa de ajudar, segundo a disponibilidade de eventos e a diferença entre populações.
:::

::: caixa +
[selo a: Eixo b]
#### Estabilidade da fronteira
Entre mecanismos geradores distintos e sob avaliação de calibração, além de discriminação.
:::

::: caixa +
[selo a: Eixo c]
#### Repercussão monetária
Do erro de PD em uma medida sintética de perda esperada, sob condições conhecidas.
:::
:::

Antecedentes necessários: [@kiefer2009; @blumke2020; @suryanto2022] [§3.4] {.small .muted style="margin-top:10px"}

::: limite +
**A lacuna não está demonstrada.** A mini revisão sistematizada (consultas Q0–Q6 na Web of Science) está estruturada e **não foi executada**. Se houver estudos com a mesma combinação, a contribuição será reclassificada como replicação, extensão metodológica ou aplicação em condições calibradas com dados brasileiros [§3.4, §11].
:::
