---
titulo: Por que simular
descricao: A passagem da v4 para a v5, o esquema ADEMP e o papel de cada fonte pública
icone: flask
---

## Da v4 à v5
### Da v4 à v5: de microdados reais a um laboratório sintético

|  | Proposta v4 | Proposta v5 |
|---|---|---|
| **Dados** | Microdados reais, com acesso não confirmado | Carteiras sintéticas geradas por DGP explícito |
| **Referência de verdade** | Evento observado | PD verdadeira do simulador e evento observado |
| **Documento 3040** | Possível fonte de dados | Referência estrutural; nenhum arquivo individual |
| **Regimes** | Sete, com reponderação | Cinco (R0–R4); reponderação é extensão |
| **Incerteza** | Reamostragem das carteiras estudadas | Replicações independentes de Monte Carlo |
| **Alcance** | Condicional às carteiras estudadas | Condicional às famílias de DGP estudadas |

Fonte: registro de alterações da proposta v5 e proposta v4. {.small .muted style="margin-top:8px"}

::: porque +
**Por que simulação de Monte Carlo?**
Estudos de simulação avaliam métodos estatísticos em condições nas quais a verdade é conhecida, porque decorre do próprio processo de geração dos dados [@morris2019]. Isso permite variar um fator de cada vez e medir o erro frente à PD verdadeira, o que dados observacionais não permitem [§1.1, §1.3, §6.1].
:::

::: limite +
**O custo da troca.** A simulação reduz a dependência de dados sigilosos, mas transfere esforço científico para construir, calibrar e validar o mecanismo gerador, e impede afirmar validação externa em carteiras reais [§8.1, §11].
:::

## ADEMP
### O protocolo segue o esquema ADEMP

O esquema obriga a definir, antes dos resultados, o que o gerador conhece, quais métodos são comparados e quais estimandos justificam cada inferência [@morris2019] [§3.3]. {.lead2}

```componente ademp
fonte: |
  Fonte: proposta v5, seções 3.3 e 6.1, e protocolo experimental v5 (preliminar, ainda não congelado).
itens:
- letra: A
  nome: Aims · objetivos
  titulo: Objetivos
  texto: |
    Estimar, sob mecanismos geradores fixados, a diferença esperada de desempenho entre regimes de estimação da PD de 12 meses, em função de disponibilidade local, heterogeneidade e algoritmo (H1–H4), e medir a propagação à ECL sintética (C1).
- letra: D
  nome: Data-generating mechanisms
  titulo: Mecanismos geradores
  texto: |
    Instituições virtuais IF-A a IF-D e cinco famílias de DGP: L (logístico), N (não linear), C (composição), R (condicional) e T (temporal). Núcleo obrigatório: L, N, C e R.
- letra: E
  nome: Estimands · alvos
  titulo: Estimandos
  texto: |
    Central: diferença esperada de *log-loss* entre métodos na população de teste do destino. Também: erro frente à PD verdadeira, probabilidade de transferência negativa e desvio da ECL sintética frente à verdadeira.
- letra: M
  nome: Methods · métodos
  titulo: Métodos
  texto: |
    Regimes R0 (referência simples), R1 (local), R2 (agrupado), R3 (transferido) e R4 (transferido com recalibração), com regressão logística regularizada e *gradient boosting*.
- letra: P
  nome: Performance measures
  titulo: Medidas de desempenho
  texto: |
    *Log-loss* (primária), Brier, intercepto e inclinação de calibração, AUC-ROC, erro frente à PD verdadeira, frequência de transferência negativa e desvio monetário, com erro-padrão de Monte Carlo.
```

::: porque
**Por que fixar o protocolo antes?**
Planejar a simulação em protocolo prévio é recomendação da literatura de desenho de estudos de simulação [@burton2006; @morris2019]. A proposta separa um **piloto**, que configura o experimento, das **simulações confirmatórias** independentes, para não escolher cenários em função do resultado desejado [§6.1].
:::

## Fluxo do estudo
### O fluxo do estudo, de ponta a ponta

<div class="pipe">
  <div class="pn" data-step><span class="ic" data-i="database"></span><b>Fontes públicas</b>Leiaute 3040, SCR.data, séries macro</div>
  <div class="pn" data-step><span class="ic" data-i="flask"></span><b>DGPs</b>Instituições virtuais e PD verdadeira</div>
  <div class="pn" data-step><span class="ic" data-i="play"></span><b>Monte Carlo</b>Replicações independentes, sementes versionadas</div>
  <div class="pn" data-step><span class="ic" data-i="sliders"></span><b>Regimes R0–R4</b>Logística regularizada e gradient boosting</div>
  <div class="pn" data-step><span class="ic" data-i="bars"></span><b>Avaliação da PD</b>Log-loss, calibração, erro frente à verdade</div>
  <div class="pn" data-step><span class="ic" data-i="coins"></span><b>ECL sintética</b>Propagação do erro de PD</div>
</div>

Os modelos nunca acessam a tabela de verdade do simulador; ela serve só à avaliação externa dos métodos [§6.3, §6.8]. {.small .muted}

## Fontes públicas
### O que cada fonte pública oferece, e o que não oferece

::: colunas 2
::: caixa +
[selo y: Documento 3040]
#### Referência semântica e estrutural
Orienta a representação de contratos, exposições, vencimentos, modalidades, garantias e evolução mensal [@doc3040]. O leiaute é atualizado periodicamente; a versão usada será congelada e identificada [@in733] [§5.2].

**Não oferece:** históricos de originação, renda, fluxos de recuperação nem relações condicionais de risco. Nenhum arquivo de instituição real é acessado. {.small .muted}
:::

::: caixa +
[selo y: SCR.data]
#### Calibração de agregados
Estatísticas mensais agregadas por segmento, tipo de cliente e modalidade, usadas para faixas de exposição, participação por modalidade e indicadores agregados [@scrdata] [§5.3].

**Não oferece:** a PD de cada tomador, correlações microeconômicas, coeficientes de risco ou fluxos de recuperação. {.small .muted}
:::
:::

::: limite +
**Estoque não é fluxo.** A inadimplência agregada em estoque não equivale à incidência de primeiro atraso superior a 90 dias nos 12 meses seguintes. A taxa do SCR.data não é usada como PD verdadeira nem como rótulo [§5.3].
:::
