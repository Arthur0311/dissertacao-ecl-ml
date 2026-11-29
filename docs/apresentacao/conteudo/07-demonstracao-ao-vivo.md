---
titulo: Demonstração ao vivo
descricao: Um Monte Carlo de brinquedo, executado no navegador, para entender a lógica do experimento
icone: play
---

## Laboratório de brinquedo
### Laboratório de brinquedo: a lógica do experimento em miniatura

Simulação executada agora, no seu navegador. DGP logístico com dois atributos e parâmetros **arbitrários**; modelos logísticos com penalização. Serve para entender o desenho. **Não é o simulador da dissertação e não antecipa resultados.** {.small .muted}

::: colunas 2
<div class="ctl box">
  <label>Eventos locais esperados<output id="tEo"></output><input type="range" id="tE" min="0" max="4" step="1" value="2"></label>
  <label>Diferença de taxa-base (logito)<output id="tAo"></output><input type="range" id="tA" min="0" max="1.5" step="0.1" value="0.5"></label>
  <label>Diferença de composição<output id="tMo"></output><input type="range" id="tM" min="0" max="1.5" step="0.1" value="0.3"></label>
  <label>Diferença condicional<output id="tDo"></output><input type="range" id="tD" min="0" max="1" step="0.05" value="0.1"></label>
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><select id="tR" aria-label="Número de replicações"><option>20</option><option selected>40</option><option>80</option><option>160</option></select><span class="small muted">replicações</span><span class="sp"></span><button class="btn pri" id="tRun"><svg viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg>Rodar</button></div>
</div>

::: grupo
<svg class="pl" id="tStrip" viewBox="0 0 520 150" role="img" aria-label="Diferença pareada de log-loss entre o regime recalibrado e o local, por replicação"></svg>

<svg class="pl" id="tBars" viewBox="0 0 520 170" role="img" aria-label="Excesso médio de log-loss por regime"></svg>
:::
:::

<div class="tiles"><div class="tile"><b id="tk1">–</b><span>eventos locais realizados (média)</span></div><div class="tile"><b id="tk2">–</b><span>R3 pior que o local</span></div><div class="tile"><b id="tk3">–</b><span>R4 pior que o local</span></div><div class="tile"><b id="tk4">–</b><span>local não estimável</span></div></div>

Como a PD verdadeira é conhecida, o gráfico usa o **excesso de log-loss esperado** sobre a PD verdadeira, que não depende do sorteio do evento. Barras: média ± 1,96 erro-padrão de Monte Carlo; aumente as replicações e veja o intervalo encolher [@morris2019]. “Pior que o local” usa margem zero; na dissertação haverá margem de irrelevância pré-especificada [§6.9]. {.small .muted style="margin-top:10px"}
