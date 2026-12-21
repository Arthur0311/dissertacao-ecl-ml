---
titulo: Explorando os resultados
descricao: As comparações do segundo piloto nos mesmos contratos de teste
icone: play
---

## Resultados do piloto {.essencial}
### Em quais carteiras a recalibração teve menor perda?

**Como ler o gráfico.** Cada ponto representa uma rodada. À esquerda do zero, a recalibração (R4) teve menor perda. À direita, o modelo local (R1) foi melhor. Mantenha os demais controles fixos e passe de Iguais para Estrutura. Observe como os pontos se deslocam quando muda a ordem de risco. [§9.1] {.small .muted}

::: colunas 2
<div class="ctl box" id="piloto">
  <label>Função de risco<select id="tF"><option value="L">L · Aditiva</option><option value="N">N · Interações</option></select></label>
  <label>Carteiras<select id="tS"><option value="igual">Iguais</option><option value="composicao">Composição</option><option value="intercepto">Nível</option><option value="estrutura">Estrutura</option></select></label>
  <label>Algoritmo<select id="tAlg"><option value="logistica">Logística</option><option value="boosting">Boosting</option></select></label>
  <label>Contratos locais<output id="tNo"></output><input type="range" id="tN" min="0" max="3" value="1" step="1"></label>
  <p id="tMsg" class="small" aria-live="polite"></p>
  <button type="button" id="tReset" class="btn">Restaurar comparação inicial</button>
</div>

::: grupo
<svg class="pl" id="tStrip" viewBox="0 0 520 150" role="img" aria-label="Diferenças por bloco entre a perda de R4 e a de R1"></svg>

<svg class="pl" id="tBars" viewBox="0 0 520 170" role="img" aria-label="Excesso médio de perda nos mesmos blocos disponíveis"></svg>
:::
:::

<div class="tiles"><div class="tile"><b id="tk1"></b><span>eventos locais em média</span></div><div class="tile"><b id="tk2"></b><span>pares R4 e R1 disponíveis</span></div><div class="tile"><b id="tk3"></b><span>perda média de R4 menos R1</span></div><div class="tile"><b id="tk4"></b><span>pares com menor perda em R4</span></div></div>

Barras menores indicam previsões melhores. Nos dois gráficos, os valores aparecem multiplicados por 1.000 para facilitar a leitura. A média de eventos usa todos os blocos. As barras usam apenas os pares disponíveis e mostram o excesso sobre a previsão com risco conhecido. Sem histórico local, a comparação com R1 é inviável. [§7.1, §9.1] {.small .muted style="margin-top:10px"}
