---
titulo: Fundamentação e referências
descricao: As razões das escolhas metodológicas e as obras citadas ao longo da apresentação
icone: network
---

## Escolhas de desenho
### O que fundamenta o desenho proposto?

::: tabela {#choices}
| Escolha | Por que foi adotada | Fundamento |
|---|---|---|
| **Históricos com poucos atrasos** | Estudar o valor da informação inicial quando há poucos eventos locais. | [@kiefer2009; @blumke2020; @caprioli2025] |
| **Uma origem e um destino** | Separar as mudanças entre carteiras antes de considerar várias fontes simultâneas. | [@li2026; @wang2026] [§2.2] |
| **Risco conhecido** | Distinguir diferenças de estimação da incerteza do evento sorteado. | [@morris2019; @mallireddy2026] |
| **Perfis de capital de giro** | Preservar referências observáveis de composição e de saldo por operação. | [@scr; @doc3040] |
| **Composição e estrutura separadas** | A estabilidade das características observáveis pode ocultar mudanças no risco. | [@peng2026; @ben2010; @tolikas2026] |
| **Ajuste local como referência** | Verificar quando a experiência de outra carteira melhora a previsão obtida apenas com dados próprios. | [@florez2014; @suryanto2022] |
:::

## Escolhas de avaliação
### Como interpretar a qualidade das estimativas?

| Escolha | O que será examinado | Fundamento |
|---|---|---|
| **Perda e calibração** | As probabilidades previstas e sua concordância com o risco, além da ordenação dos contratos. | [@gneiting2007; @vancalster2019] |
| **Sete testes e intervalos por família** | Testes com ajuste de Holm e intervalos de Wilson para as proporções de discordância, com ajuste de Bonferroni. | [@holm1979; @wilson1927] [§7.6] |
| **Dois critérios de escolha** | Uma melhora estatística pode ter efeito distinto na mensuração contábil. | [@xia2022; @jakubik2025; @qu2026] |
| **Decisão de reserva** | Quando o ajuste falha, também importa o desempenho da alternativa disponível. | [@khalili2026; @sod2026] |
| **Validação temporal** | Uma base com contratos datados permitiria avaliar o procedimento em períodos posteriores. | [@mushava2024] [§10] |

::: limite +
As marcas § indicam as seções do PDF da proposta. As citações abrem as referências externas. Os números dos pilotos são cálculos da investigação exploratória.
:::

## Grafo de referências {.largo .essencial}
### Grafo interativo das referências

Escolha um tema para localizar os estudos ou abra a lista em formato APA. As marcas § ao longo do texto remetem às seções da proposta em PDF. {.small .muted}

<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px"><input type="search" id="gq" placeholder="Buscar autor, ano ou tema" aria-label="Buscar no grafo"><button class="btn" id="gList">Ver lista APA</button><span class="small muted">arraste o fundo para mover · <kbd>Ctrl</kbd> + roda amplia · clique abre a referência · duplo clique foca a vizinhança</span></div>

<div class="leg"><span><i style="background:var(--text)"></i>tema</span><span><i style="background:var(--accent)"></i>literatura científica</span><span><i style="background:var(--amber)"></i>norma ou fonte oficial</span><span><i style="background:var(--blue)"></i>versão de trabalho</span></div>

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
  <div class="gd" id="gDet" aria-live="polite"><p class="muted">Selecione um nó. Os temas mostram as referências ligadas. As referências mostram a citação completa e os blocos da apresentação em que aparecem.</p><p class="small muted">O botão <b>Linha do tempo</b> refaz o grafo na ordem de publicação das obras. O arranjo <b>Por ano</b> põe cada tema numa faixa e cada obra no seu ano.</p></div>
</div>

<ol class="apa" id="apa" hidden></ol>
