---
titulo: Transferência de aprendizado
descricao: Como aproveitar um modelo desenvolvido por outra instituição e quando rever suas previsões
icone: sliders
---

## O dilema {.essencial}
### Até que ponto a experiência de outra carteira ajuda?

A instituição A acompanhou 4.000 contratos por um ano. A instituição B tem resultados de apenas 250. Usar em B o que se aprendeu em A é uma forma de **transferência de aprendizado**. Neste exemplo, A é a origem e B é o destino. [@suryanto2022] [§5.4]

::: colunas 2
::: grupo
<svg class="pl" viewBox="0 0 520 230" role="img" aria-label="Carteira de origem com muitos dados transfere informação para carteira de destino com poucos dados">
  <rect x="10" y="20" width="200" height="190" rx="16" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="110" y="42" text-anchor="middle" style="font-weight:600;fill:var(--blue)">Carteira de origem</text>
  <g id="dOrig"></g>
  <rect x="330" y="50" width="180" height="130" rx="16" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="420" y="72" text-anchor="middle" style="font-weight:600;fill:var(--accent)">Carteira de destino</text>
  <g id="dDest"></g>
  <path class="ld draw" pathLength="1" d="M215 115 C255 80 290 80 325 112"/><path d="M325 112l-9-1 5-8z" fill="var(--accent)"/>
  <text x="270" y="72" text-anchor="middle">transferir?</text><text x="110" y="225" text-anchor="middle">muitos contratos e eventos</text><text x="420" y="198" text-anchor="middle">poucos eventos observados</text>
</svg>
:::
::: grupo
::: caixa +
[selo b: Usar o histórico local]
B pode estimar o risco usando apenas seus 250 contratos. Se houver poucos atrasos, será difícil distinguir os perfis de maior risco. [@kiefer2009; @blumke2020]
:::
::: caixa + {style="margin-top:10px"}
[selo a: Aprender com a origem]
B pode aplicar o modelo de A, corrigir o nível das previsões ou rever a importância de cada característica com os resultados locais. [@suryanto2022; @ben2010]
:::
:::
:::

::: porque +
**Por que variar o volume local?** A mesma previsão externa pode ajudar nos primeiros contratos e perder a vantagem quando o destino acumula informação suficiente para estimar seu próprio modelo. [§3]
:::

## Diferenças entre carteiras
### O que pode mudar da origem para o destino?

As curvas ilustram o risco na <span style="color:var(--blue);font-weight:600">origem</span> e no <span style="color:var(--accent);font-weight:600">destino</span>. A referência para as três comparações será o caso em que as carteiras têm a mesma composição e a mesma relação de risco. [§5.3] {.lead2}

```componente heterogeneidades
- titulo: Nível
  termo: intercepto
  texto: |
    O risco aumenta para todos os perfis, preservando a ordem dos clientes. O aumento é constante na escala do logito, que transforma uma probabilidade p no logaritmo da razão p/(1 − p).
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
