---
titulo: Escolhas e referências
descricao: Quadro-resumo de cada escolha metodológica com sua justificativa, e o grafo interativo das referências
icone: network
---

## Quadro de escolhas (1)
### Cada escolha metodológica e sua justificativa

::: tabela {#choices}
| Escolha | Por que foi adotada | Base |
|---|---|---|
| **Simulação de Monte Carlo** | Verdade conhecida e fatores isoláveis | [@morris2019; @burton2006] |
| **Protocolo ADEMP prévio, com piloto separado** | Evita escolher cenários pelo resultado | [@morris2019; @burton2006] |
| **Várias famílias de DGP** | Um único DGP logístico favoreceria o modelo logístico | [@morris2019] [§6.4] |
| **Três tipos de heterogeneidade** | Cada tipo pede um remédio diferente | [@moreno2012; @shimodaira2000] |
| **Evento: atraso superior a 90 dias, em 12 meses** | Presunção de 90 dias e perda esperada de 12 meses; *proxy* declarado | [@ifrs9] [§1.4] |
| **Malha por número de eventos** | Desempenho e precisão dependem dos eventos | [@vansmeden2019; @riley2021] |
| **Regressão logística regularizada** | Referência transparente; penalização com poucos eventos | [@lessmann2015; @pavlou2015] |
| **Gradient boosting** | Capta não linearidades e interações | [@friedman2001; @lessmann2015] |
| **Sem presumir superioridade do algoritmo complexo** | Ganhos podem não se manter na prática | [@hand2006] |
| **R4: recalibrar intercepto e inclinação** | Atualização simples é preferível com amostra local pequena | [@steyerberg2004] |
:::

Continua no próximo bloco. {.small .muted style="margin-top:8px"}

## Quadro de escolhas (2)
### Escolhas de avaliação, inferência e leitura contábil

| Escolha | Por que foi adotada | Base |
|---|---|---|
| **Reponderação só como extensão** | Supõe relação condicional estável; pesos instáveis | [@shimodaira2000; @sugiyama2007] |
| **Log-loss como medida primária** | Regra de pontuação estritamente própria | [@gneiting2007] |
| **Calibração além da discriminação** | A perda esperada usa o nível da probabilidade | [@vancalster2019; @niculescu2005] |
| **Validação cronológica com embargo** | Avaliação fora da amostra, sem vazamento | [@shmueli2010; @kaufman2012] |
| **Replicações dimensionadas pelo erro de Monte Carlo** | A precisão do contraste define o tamanho | [@morris2019] |
| **Controle de multiplicidade** | Vários contrastes confirmatórios | [@holm1979] |
| **Classe “inconclusiva”** | Poucos eventos não permitem concluir sobre calibração | [@riley2021] |
| **Arrependimento frente a um oráculo** | Mede o custo de não saber o melhor regime | [@savage1951] |
| **ECL sintética com LGD e EAD comuns** | Isola o componente monetário da PD | [@ifrs9; @bcbs2015] [§7.2] |

::: limite
**Sobre as fontes.** As referências com borda tracejada são **apoio metodológico acrescentado nesta apresentação**: não constam na lista da proposta v5 e devem ser confirmadas na mini revisão antes de entrarem no texto da dissertação. Seus metadados foram conferidos no Crossref em 15/11/2026.
:::

## Grafo de referências {largo}
### Grafo interativo das referências

<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px"><input type="search" id="gq" placeholder="Buscar autor, ano ou tema" aria-label="Buscar no grafo"><button class="btn" id="gList">Ver lista APA</button><span class="small muted">arraste o fundo para mover · <kbd>Ctrl</kbd> + roda amplia · clique abre a referência · duplo clique foca a vizinhança</span></div>

<div class="leg"><span><i style="background:var(--text)"></i>tema</span><span><i style="background:var(--accent)"></i>literatura da proposta v5</span><span><i style="background:var(--amber)"></i>norma ou fonte oficial</span><span><i style="background:var(--blue)"></i>apoio metodológico adicional</span></div>

<div class="gw" id="gWrap">
  <div class="gcol">
    <div class="gbox">
      <svg id="graph" viewBox="0 0 1000 680" role="img" aria-label="Grafo das referências por tema e por ano de publicação"></svg>
      <div class="gseg" id="gSeg" role="group" aria-label="Arranjo do grafo"><button data-m="tema" aria-pressed="true">Por tema</button><button data-m="ano" aria-pressed="false">Por ano</button></div>
      <div class="gctl"><button id="gZin" aria-label="Ampliar" title="Ampliar">+</button><button id="gZout" aria-label="Reduzir" title="Reduzir">−</button><button id="gFit" aria-label="Enquadrar tudo" title="Enquadrar tudo"><svg viewBox="0 0 24 24"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></svg></button></div>
      <div class="ghint" id="gHint">Segure <b>Ctrl</b> e use a roda do mouse para ampliar</div>
    </div>
    <div class="gtl">
      <button class="btn pri" id="gPlay" aria-pressed="false"></button>
      <div class="gtrack"><div class="gdots" id="gDots"></div><input type="range" id="gYr" aria-label="Mostrar as referências publicadas até o ano"><div class="gscale" id="gScale"></div></div>
      <output id="gYo">Todas</output>
    </div>
  </div>
  <div class="gd" id="gDet" aria-live="polite"><p class="muted">Selecione um nó. Os temas mostram as referências ligadas; as referências mostram a citação completa e os blocos da apresentação em que aparecem.</p><p class="small muted">O botão <b>Linha do tempo</b> refaz o grafo na ordem de publicação das obras. O arranjo <b>Por ano</b> põe cada tema numa faixa e cada obra no seu ano.</p></div>
</div>

<ol class="apa" id="apa" hidden></ol>
