(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var NS='http://www.w3.org/2000/svg';
function S(tag,at,txt){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;return e}
function H(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
var IC={compass:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z',target:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',flask:'M9 2h6M10 2v6L4.5 18.5a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 8V2M7 15h10',database:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',sliders:'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',play:'M5 3l14 9-14 9V3z',bars:'M4 20V10M10 20V4M16 20v-8M22 20H2',bulb:'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z',coins:'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',network:'M12 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 23a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 23a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 5v6M12 11l-6 8M12 11l6 8',lock:'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4'};
function icon(n){return '<svg viewBox="0 0 24 24"><path d="'+IC[n]+'"/></svg>'}
$$('[data-i]').forEach(function(e){e.innerHTML=icon(e.dataset.i)});
function fmt(x,d){return x.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d})}

/* ---------- Referências ---------- */
var D='https://doi.org/';
var THEMES={cont:'Contabilidade e normas',fonte:'Fontes de dados',low:'Poucos eventos',transf:'Transferência e heterogeneidade',sim:'Estudos de simulação',alg:'Algoritmos',cal:'Calibração e pontuação',inf:'Validação e inferência'};
var REFS={{refs}};
var TYPE={nm:'Norma ou fonte oficial · lista da proposta v5',v5:'Literatura · lista da proposta v5',ex:'Apoio metodológico adicional · não consta na lista da v5'};

/* ---------- Estrutura: vistas, slides, cartões ---------- */
var views=$$('.view'), secs=views.slice(1), home=views[0];
secs.forEach(function(v,i){
  var n=i+1, hd=H('header','slide divider','<span class="num">Seção '+n+' de '+secs.length+'</span><h2>'+v.dataset.title+'</h2><p>'+v.dataset.desc+'</p>');
  hd.dataset.t=v.dataset.title; v.insertBefore(hd,v.firstChild);
  $$('article.slide',v).forEach(function(s,j){var k=H('p','k',n+'.'+(j+1)+' · '+v.dataset.title);s.insertBefore(k,s.firstChild);s.dataset.n=n+'.'+(j+1)});
  var nav=H('div','nav2');
  nav.innerHTML=(i>0?'<button class="btn" data-go="'+i+'"><small>← Anterior</small>'+secs[i-1].dataset.title+'</button>':'<button class="btn" data-go="0"><small>←</small>Visão geral</button>')+(i<secs.length-1?'<button class="btn" data-go="'+(n+1)+'" style="text-align:right"><small>Próxima →</small>'+secs[i+1].dataset.title+'</button>':'<button class="btn" data-go="0" style="text-align:right"><small>Fim →</small>Visão geral</button>');
  v.appendChild(nav);
  var c=H('button','card','<span class="ic">'+icon(v.dataset.ic)+'</span><span class="n">'+n+'</span><b>'+v.dataset.title+'</b><p>'+v.dataset.desc+'</p>');
  c.style.animationDelay=(i*45)+'ms'; c.dataset.go=n; $('#cards').appendChild(c);
});
var slides=$$('.slide');
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.dispatchEvent(new Event('shown'))}})},{threshold:.12}):null;
slides.forEach(function(s){if(io)io.observe(s);else s.classList.add('in')});
var cur=0;
function show(i,noHash){
  cur=Math.max(0,Math.min(secs.length,i));
  views.forEach(function(v,j){v.classList.toggle('on',j===cur)});
  $('#crumb').textContent=cur?'/ Proposta v5 / '+cur+'. '+secs[cur-1].dataset.title:'/ Proposta v5';
  if(!noHash){try{history.replaceState(null,'',cur?'#/s/'+cur:'#/')}catch(e){}}
  if(!document.body.classList.contains('present'))window.scrollTo(0,0);
  window.dispatchEvent(new Event('resize'));
}
document.addEventListener('click',function(e){
  var g=e.target.closest('[data-go]');if(g){show(+g.dataset.go);return}
  if(e.target.closest('[data-present]'))startPresent();
});
$('#homeBtn').onclick=function(){show(0)};
function route(){var m=/^#\/s\/(\d+)/.exec(location.hash);show(m?+m[1]:0,true)}
window.addEventListener('hashchange',route);
window.addEventListener('scroll',function(){var h=document.documentElement;$('#readbar').style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});

/* ---------- Tema ---------- */
var root=document.documentElement;
function setTheme(t){root.setAttribute('data-theme',t);try{localStorage.setItem('pd-v5-theme',t)}catch(e){}}
var saved=null;try{saved=localStorage.getItem('pd-v5-theme')}catch(e){}
setTheme(saved||((window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'));
function toggleTheme(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark')}
$('#themeBtn').onclick=toggleTheme;$('#pTheme').onclick=toggleTheme;

/* ---------- Citações ---------- */
var usedIn={};
$$('cite[data-r]').forEach(function(c){
  var sl=c.closest('.slide');
  c.dataset.r.split(' ').forEach(function(k){
    var r=REFS[k];if(!r){c.appendChild(document.createTextNode('[?'+k+']'));return}
    var b=H('button','c'+(r.t==='ex'?' x':''),r.s);b.dataset.k=k;b.setAttribute('aria-label','Referência: '+r.s);c.appendChild(b);
    if(sl&&sl.dataset.n){(usedIn[k]=usedIn[k]||[]);if(usedIn[k].indexOf(sl)<0)usedIn[k].push(sl)}
  });
});
function usedHtml(k){var u=usedIn[k]||[];if(!u.length)return '';return '<p class="small muted" style="margin-bottom:4px">Citada em:</p><div style="display:flex;gap:6px;flex-wrap:wrap">'+u.map(function(s){return '<button class="tab" data-slide="'+slides.indexOf(s)+'">'+s.dataset.n+' '+s.dataset.t+'</button>'}).join('')+'</div>'}
function refHtml(k){var r=REFS[k];return '<span class="tag '+(r.t==='ex'?'b':r.t==='nm'?'y':'a')+'">'+TYPE[r.t]+'</span><p>'+r.a+'</p><p><a href="'+r.u+'" target="_blank" rel="noopener">'+r.u.replace(/^https?:\/\//,'').slice(0,60)+'</a></p>'}
var pop=$('#pop');
document.addEventListener('click',function(e){
  var b=e.target.closest('.c');
  if(b){var k=b.dataset.k;pop.innerHTML=refHtml(k)+'<div class="acts"><button class="btn" data-graph="'+k+'">Ver no grafo</button></div>';pop.classList.add('on');
    var r=b.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,x=Math.min(innerWidth-w-12,Math.max(12,r.left)),y=r.bottom+8;if(y+h>innerHeight-12)y=Math.max(12,r.top-h-8);pop.style.left=x+'px';pop.style.top=y+'px';return}
  var g=e.target.closest('[data-graph]');
  if(g){pop.classList.remove('on');gotoSlide(slides.indexOf($('#graph').closest('.slide')));setTimeout(function(){selectNode(g.dataset.graph)},350);return}
  var s=e.target.closest('[data-slide]');if(s){gotoSlide(+s.dataset.slide);return}
  if(!e.target.closest('.pop'))pop.classList.remove('on');
});
function gotoSlide(i){var s=slides[i];if(!s)return;if(document.body.classList.contains('present')){pShow(i,true)}else{var v=views.indexOf(s.closest('.view')),same=v===cur;show(v);setTimeout(function(){s.scrollIntoView({behavior:same?'smooth':'instant',block:'start'})},60)}}

/* ---------- Sumário ---------- */
var toc=$('#toc'),tocBg=$('#tocBg'),tocL=$('#tocL'),tocQ=$('#tocQ'),tocItems=[];
(function(){
  function item(cls,i,no,t){var b=H('button',cls,'<span class="no">'+no+'</span><span>'+t+'</span>');b.dataset.slide=i;tocItems.push(b);return b}
  var li=H('li');li.appendChild(item('ts',0,'○','Capa e visão geral'));tocL.appendChild(li);
  secs.forEach(function(v,i){var sl=$$('.slide',v),li=H('li'),ol=H('ol','tsub');
    li.appendChild(item('ts',slides.indexOf(sl[0]),i+1,v.dataset.title));
    sl.slice(1).forEach(function(s){var l2=H('li');l2.appendChild(item('tb',slides.indexOf(s),s.dataset.n,s.dataset.t||''));ol.appendChild(l2)});
    li.appendChild(ol);tocL.appendChild(li)});
  $('#tocCnt').textContent=secs.length+' seções · '+slides.length+' blocos';
})();
function norm(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
function curSlide(){if(document.body.classList.contains('present'))return pi;var v=views[cur],best=slides.indexOf($('.slide',v));$$('.slide',v).forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.4)best=slides.indexOf(s)});return best}
function tocVisible(){return tocItems.filter(function(b){return b.offsetParent!==null})}
function openToc(){var c=curSlide(),a=null;tocItems.forEach(function(b){var on=+b.dataset.slide===c;b.classList.toggle('cur',on);if(on){a=b;b.setAttribute('aria-current','true')}else b.removeAttribute('aria-current')});
  pop.classList.remove('on');toc.classList.add('on');tocBg.classList.add('on');toc.setAttribute('aria-hidden','false');
  if(a)a.scrollIntoView({block:'center'});setTimeout(function(){tocQ.focus({preventScroll:true});tocQ.select()},80)}
function closeToc(){if(!toc.classList.contains('on'))return;toc.classList.remove('on');tocBg.classList.remove('on');toc.setAttribute('aria-hidden','true');if(toc.contains(document.activeElement))document.activeElement.blur()}
function toggleToc(){if(toc.classList.contains('on'))closeToc();else openToc()}
$('#tocBtn').onclick=openToc;$('#pToc').onclick=openToc;$('#plab').onclick=openToc;$('#tocX').onclick=closeToc;tocBg.onclick=closeToc;
tocL.addEventListener('click',function(e){if(e.target.closest('[data-slide]'))closeToc()});
tocQ.addEventListener('input',function(){var q=norm(this.value.trim());
  $$('#tocL>li').forEach(function(li){var head=$('.ts',li),hit=!q||norm(head.textContent).indexOf(q)>=0,any=hit;head.classList.toggle('m',hit);
    $$('.tsub>li',li).forEach(function(l2){var own=!!q&&norm(l2.textContent).indexOf(q)>=0,ok=hit||own;l2.hidden=!ok;l2.firstChild.classList.toggle('m',own||!q);if(ok)any=true});li.hidden=!any})});
function tocKey(e){
  if(e.key==='Escape'){e.preventDefault();closeToc();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var l=tocVisible(),i=l.indexOf(document.activeElement);if(i<0&&e.key==='ArrowDown'){var c=$('.cur',tocL);i=c&&!tocQ.value&&l.indexOf(c)>=0?l.indexOf(c):0}else i=e.key==='ArrowDown'?Math.min(l.length-1,i+1):i-1;if(i<0)tocQ.focus();else l[i].focus();return}
  if(e.key==='Enter'&&e.target===tocQ){var l=tocVisible(),f=l.filter(function(b){return b.classList.contains('m')})[0]||l[0];if(f)f.click();return}
  if((e.key==='s'||e.key==='S')&&e.target!==tocQ&&!e.ctrlKey&&!e.metaKey)closeToc();
}

/* ---------- Abas genéricas ---------- */
function tabs(host,items,render,cls){
  items.forEach(function(it,i){var b=H('button',cls||'tab',it.l);b.setAttribute('role','tab');b.setAttribute('aria-selected',i===0);b.onclick=function(){$$('button',host).forEach(function(x,j){x.setAttribute('aria-selected',j===i)});render(it,i)};host.appendChild(b)});
  render(items[0],0);
}
function swap(p,html){p.classList.remove('panel');void p.offsetWidth;p.innerHTML=html;p.classList.add('panel')}

/* Objetivos */
tabs($('#objTabs'),[
 {l:'1 Cenários',h:'<b>Construir cenários</b> de carteiras sintéticas com diferentes históricos, perfis de tomadores e relações de risco, utilizando estatísticas públicas brasileiras para fundamentar características agregadas selecionadas.'},
 {l:'2 Comparar',h:'<b>Comparar</b> as estimativas de PD de 12 meses de modelos locais, transferidos e recalibrados com as referências disponíveis em cada cenário, avaliando também o treinamento agrupado quando houver acesso aos dados individuais da origem.'},
 {l:'3 Informação local',h:'<b>Examinar</b> como o número de tomadores, a extensão do histórico e a quantidade de eventos locais observados afetam a viabilidade e o desempenho de cada estratégia.'},
 {l:'4 Heterogeneidade',h:'<b>Analisar</b> como diferenças de composição, nível de risco e relação entre os atributos e a inadimplência afetam a transferência entre carteiras.'},
 {l:'5 Algoritmo',h:'<b>Avaliar</b> como a complexidade do algoritmo interage com a disponibilidade de dados e a estrutura do risco, comparando regressão logística regularizada e <i>gradient boosting</i> sob diferentes mecanismos geradores.'},
 {l:'6 Condições',h:'<b>Identificar</b> as condições em que cada estratégia produz melhores probabilidades na carteira de destino, considerando desempenho preditivo, calibração, erro frente à PD de referência e estabilidade entre replicações.'},
 {l:'7 Perda esperada',h:'<b>Quantificar</b> a repercussão dos erros de PD sobre a perda esperada simulada, sob premissas comuns de exposição, recuperação e desconto.'}
],function(it,i){swap($('#objPanel'),'<span class="tag a">Objetivo específico '+(i+1)+' de 7</span><p style="font-size:16px;margin:0">'+it.h+' <i class="s" title="Proposta v5, seção 2.2">§2.2</i></p>')});

/* ADEMP */
tabs($('#ademp'),[
 {l:'<b>A</b><span>Aims · objetivos</span>',h:'<h4>Objetivos</h4><p>Estimar, sob mecanismos geradores fixados, a diferença esperada de desempenho entre regimes de estimação da PD de 12 meses, em função de disponibilidade local, heterogeneidade e algoritmo (H1–H4), e medir a propagação à ECL sintética (C1).</p>'},
 {l:'<b>D</b><span>Data-generating mechanisms</span>',h:'<h4>Mecanismos geradores</h4><p>Instituições virtuais IF-A a IF-D e cinco famílias de DGP: L (logístico), N (não linear), C (composição), R (condicional) e T (temporal). Núcleo obrigatório: L, N, C e R.</p>'},
 {l:'<b>E</b><span>Estimands · alvos</span>',h:'<h4>Estimandos</h4><p>Central: diferença esperada de <i>log-loss</i> entre métodos na população de teste do destino. Também: erro frente à PD verdadeira, probabilidade de transferência negativa e desvio da ECL sintética frente à verdadeira.</p>'},
 {l:'<b>M</b><span>Methods · métodos</span>',h:'<h4>Métodos</h4><p>Regimes R0 (referência simples), R1 (local), R2 (agrupado), R3 (transferido) e R4 (transferido com recalibração), com regressão logística regularizada e <i>gradient boosting</i>.</p>'},
 {l:'<b>P</b><span>Performance measures</span>',h:'<h4>Medidas de desempenho</h4><p><i>Log-loss</i> (primária), Brier, intercepto e inclinação de calibração, AUC-ROC, erro frente à PD verdadeira, frequência de transferência negativa e desvio monetário, com erro-padrão de Monte Carlo.</p>'}
],function(it){swap($('#adempPanel'),it.h+'<p class="small muted" style="margin:0">Fonte: proposta v5, seções 3.3 e 6.1, e protocolo experimental v5 (preliminar, ainda não congelado).</p>')},' ');

/* Hipóteses */
tabs($('#hypTabs'),[
 {l:'H1 Disponibilidade',h:'<h4>H1 — Disponibilidade local</h4><p>Onde há compartilhamento informacional útil, a vantagem média do modelo transferido e adaptado sobre o local tende a <b>diminuir</b> com o aumento do número de eventos disponíveis no destino.</p><p class="small muted">Teste: contraste pareado de <i>log-loss</i> em função da disponibilidade. A relação não é imposta como monotônica e pode não se verificar em todos os DGPs.</p>'},
 {l:'H2 Heterogeneidade',h:'<h4>H2 — Heterogeneidade e transferência negativa</h4><p>Com o aumento da diferença condicional entre carteiras, a frequência e/ou a magnitude da transferência negativa tendem a <b>aumentar</b>, sobretudo quando a adaptação não recupera as relações específicas do destino.</p><p class="small muted">Teste: contrastes pareados sob níveis controlados de heterogeneidade de composição e de relação condicional.</p>'},
 {l:'H3 Recalibração',h:'<h4>H3 — Recalibração</h4><p>Quando as carteiras diferem predominantemente em taxa-base, o transferido com recalibração local tende a ter <b>melhor calibração média</b> que o transferido sem adaptação, desde que haja informação local suficiente.</p><p class="small muted">A hipótese não presume correção adequada de diferenças condicionais.</p>'},
 {l:'H4 Algoritmo',h:'<h4>H4 — Especificação do algoritmo</h4><p>A vantagem relativa entre <i>gradient boosting</i> e regressão logística regularizada depende <b>conjuntamente</b> do tamanho amostral e do mecanismo gerador. Prevê-se ausência de superioridade sistemática do algoritmo complexo em DGPs logísticos, com vantagem potencial em DGPs não lineares com informação suficiente.</p><p class="small muted">Teste: interação entre algoritmo, volume local e tipo de DGP.</p>'},
 {l:'C1 Contábil',h:'<h4>C1 — Desdobramento contábil pré-especificado</h4><p>Diferenças de PD entre métodos produzem diferenças no erro da ECL sintética; a magnitude depende da distribuição das exposições, das recuperações e do desconto.</p><p class="small muted">Análise predominantemente quantitativa e descritiva, com intervalos de Monte Carlo e sensibilidade às hipóteses do simulador.</p>'}
],function(it){swap($('#hypPanel'),it.h+'<p class="small" style="margin:0"><i class="s" title="Proposta v5, seção 4">§4</i></p>')});

/* ---------- Curvas auxiliares ---------- */
var sig=function(z){return 1/(1+Math.exp(-z))}, logit=function(p){return Math.log(p/(1-p))};
function pathFn(f,x0,x1,X,Y,n){var d='';n=n||60;for(var i=0;i<=n;i++){var x=x0+(x1-x0)*i/n;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return d}
function miniPlot(o){ /* o: curvas e densidades em eixo x∈[-3,3], y∈[0,1] */
  var W=260,Hh=150,X=function(x){return 22+(x+3)/6*(W-34)},Y=function(y){return 118-y*100};
  var s=S('svg',{viewBox:'0 0 '+W+' '+Hh,'class':'pl'});
  s.appendChild(S('path',{'class':'ax',d:'M22 14V118H'+(W-10)}));
  s.appendChild(S('text',{x:W-12,y:132,'text-anchor':'end'},o.xl||'atributo x'));s.appendChild(S('text',{x:24,y:11},o.yl||'PD'));
  (o.dens||[]).forEach(function(dn){var f=function(x){return .32*Math.exp(-Math.pow(x-dn.m,2)/(2*dn.s*dn.s))/dn.s};s.appendChild(S('path',{'class':dn.c,d:pathFn(f,-3,3,X,Y)+'L'+X(3)+' 118L'+X(-3)+' 118Z'}))});
  (o.curves||[]).forEach(function(c){s.appendChild(S('path',{'class':c.c+' draw',pathLength:1,d:pathFn(c.f,-3,3,X,Y)}))});
  return s;
}
var base=function(x){return sig(-1.4+1.1*x)};
[{t:'Taxa-base',tg:'prior shift',d:'Mesma relação entre atributo e risco, em outro nível. A curva sobe ou desce inteira.',o:{curves:[{c:'lo',f:base},{c:'ld',f:function(x){return sig(-.3+1.1*x)}}]}},
 {t:'Composição',tg:'covariate shift',d:'A mesma curva de risco, mas o destino concentra tomadores em outra região do atributo.',o:{dens:[{c:'fo',m:-.8,s:.8},{c:'fd',m:1,s:.7}],curves:[{c:'ln',f:base}]}},
 {t:'Relação condicional',tg:'concept shift',d:'O mesmo atributo tem efeito diferente sobre o risco no destino. A curva muda de forma.',o:{curves:[{c:'lo',f:base},{c:'ld',f:function(x){return sig(-.9-.5*x+.5*x*x-.6)}}]}}
].forEach(function(it){var b=H('div','box','<span class="tag a">'+it.t+'</span> <span class="small muted mono">'+it.tg+'</span>');b.appendChild(miniPlot(it.o));b.appendChild(H('p','small',it.d));$('#shifts').appendChild(b)});

/* DGP */
var DG=[
 {l:'DGP-L logístico',tg:'núcleo',h:'<h4>Relações aproximadamente logísticas</h4><p>Efeitos aditivos, sem interações fortes. É o cenário de referência em que a regressão logística está próxima da especificação verdadeira.</p>',o:{curves:[{c:'ld',f:base}]}},
 {l:'DGP-N não linear',tg:'núcleo',h:'<h4>Relações não lineares</h4><p>Interações e limiares de risco, em funções contínuas ou por partes, para que nenhum algoritmo corresponda exatamente a todos os mecanismos.</p>',o:{curves:[{c:'ld',f:function(x){return .06+.5*sig(6*(x-.6))+.22*Math.exp(-Math.pow(x+1.6,2)/.3)}}]}},
 {l:'DGP-C composição',tg:'núcleo',h:'<h4>Heterogeneidade de composição</h4><p>Distribuições de atributos diferentes entre origem e destino, com relação condicional de risco compartilhada e suporte comum documentado.</p>',o:{dens:[{c:'fo',m:-.8,s:.8},{c:'fd',m:1,s:.7}],curves:[{c:'ln',f:base}]}},
 {l:'DGP-R condicional',tg:'núcleo',h:'<h4>Heterogeneidade condicional</h4><p>A mesma característica observada exerce efeito diferente sobre o risco no destino. Inclui regiões sem suporte comum e avaliação de transferência negativa.</p>',o:{curves:[{c:'lo',f:base},{c:'ld',f:function(x){return sig(-1.2-.9*x)}}]}},
 {l:'DGP-T temporal',tg:'sensibilidade, se o piloto permitir',h:'<h4>Mudança temporal</h4><p>Alterações de taxa-base, condições macroeconômicas e sensibilidade ao ciclo, com defasagens de maturação e saída da carteira.</p>',o:{xl:'tempo',yl:'taxa-base',curves:[{c:'ld',f:function(x){return .22+.16*Math.sin(1.3*x)+.07*x}}]}}];
tabs($('#dgpTabs'),DG,function(it){var p=$('#dgpPanel');p.classList.remove('panel');void p.offsetWidth;p.innerHTML='';var a=H('div','box');a.appendChild(miniPlot(it.o));a.classList.add('in');var b=H('div',null,'<span class="tag '+(it.tg==='núcleo'?'a':'y')+'">'+it.tg+'</span>'+it.h+'<p class="small muted">Esboço ilustrativo da forma funcional; os parâmetros serão fixados antes do experimento final. <i class="s" title="Proposta v5, seção 6.4">§6.4</i></p>');p.appendChild(a);p.appendChild(b);p.classList.add('panel')});

/* Entidades */
[['Instituição','instituição–mês','Perfil, início, política'],['Tomador','tomador–mês','Características observáveis'],['Contrato','contrato','Modalidade, valor, prazo, taxa, garantias'],['Evolução','contrato–mês','Saldo, pagamentos, atraso, renegociação'],['Ambiente econômico','mês','Variáveis, projeções, choques'],['Eventos e recuperação','contrato–mês','Início do evento, fluxos, baixa'],['Verdade do simulador','contrato–data-base','PD verdadeira e perda esperada verdadeira']].forEach(function(e,i){
  var lock=i===6,b=H('div','box','<span class="tag '+(lock?'a':'')+'">'+e[1]+'</span><h4>'+(lock?'<span style="display:inline-block;width:15px;vertical-align:-2px;color:var(--accent)" class="ic2">'+icon('lock')+'</span> ':'')+e[0]+'</h4><p class="small">'+e[2]+(lock?'. <b>Inacessível aos modelos.</b>':'')+'</p>');
  if(lock){b.style.borderColor='var(--accent)';b.style.background='var(--accent-soft)'}b.setAttribute('data-step','');$('#ents').appendChild(b)});
$$('.ic2 svg').forEach(function(s){s.style.cssText='width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2'});

/* Regimes */
var RG=[
 {l:'R0',n:'Referência simples',on:['nR','nP','eRP'],d:'Taxa agregada comparável ao evento e ao horizonte, ou estimativa suavizada fundamentada nas informações disponíveis na data-base.',z:'Aplicável se houver base documentada; sem ela, registra-se indisponibilidade.',w:'Dá o piso de comparação: um modelo só é útil se superar a referência simples.'},
 {l:'R1',n:'Local',on:['nD','nM','nP','eDM','eMP'],d:'Modelo ajustado apenas com o desenvolvimento do destino.',z:'Pode ser não estimável sem regularização ou prior apropriado.',w:'É o comparador da transferência negativa: transferir só vale se não piorar o local.'},
 {l:'R2',n:'Agrupado',on:['nO','nD','nM','nP','eOM','eDM','eMP'],d:'Modelo único com dados de origem e destino elegíveis.',z:'Executável quando houver eventos na origem.',w:'Representa o compartilhamento mais simples de informação, sem tratar as carteiras como distintas.'},
 {l:'R3',n:'Transferido',on:['nO','nM','nP','eOM','eMP'],d:'Treinado na origem e aplicado no destino sem atualização.',z:'Executável; a calibração local não pode ser comprovada sem rótulos.',w:'Isola o efeito de usar o modelo alheio sem adaptação; continua disponível com zero evento local.'},
 {l:'R4',n:'Transferido + recalibração',on:['nO','nD','nM','nC','nP','eOM','eMC','eDC','eCP'],d:'Modelo da origem atualizado com intercepto e, quando suportado, inclinação estimados no destino, com estabilização.',z:'A adaptação supervisionada pode ser não estimável; retorna a R3 ou a atualização por prior documentado.',w:'Com amostra local pequena, atualizações simples de intercepto e inclinação são preferíveis à reestimação completa <cite data-r="steyerberg2004"></cite>.'}];
tabs($('#regTabs'),RG.map(function(r){r.l=r.l+' '+r.n;return r}),function(r){
  $$('#regSvg .nd,#regSvg .e').forEach(function(e){e.classList.toggle('on',r.on.indexOf(e.id)>=0)});
  swap($('#regPanel'),'<h4>'+r.l+'</h4><p>'+r.d+'</p><p><span class="tag y">Com zero evento local</span><br>'+r.z+'</p><p style="margin:0"><span class="tag a">Por que entra na comparação</span><br>'+r.w.replace(/<cite data-r="(\w+)"><\/cite>/,function(m,k){return '<button class="c x" data-k="'+k+'">'+REFS[k].s+'</button>'})+' <i class="s" title="Proposta v5, seção 6.7">§6.7</i></p>');
});
(usedIn.steyerberg2004=usedIn.steyerberg2004||[]).unshift($('#regSvg').closest('.slide'));

/* Calibração */
(function(){var s=$('#calPlot'),X=function(p){return 40+p*260},Y=function(p){return 270-p*250};
  s.appendChild(S('path',{'class':'ax',d:'M40 20V270H300'}));[.25,.5,.75,1].forEach(function(g){s.appendChild(S('path',{'class':'gr',d:'M40 '+Y(g)+'H300M'+X(g)+' 20V270'}));s.appendChild(S('text',{x:X(g),y:284,'text-anchor':'middle'},fmt(g,2)));s.appendChild(S('text',{x:34,y:Y(g)+4,'text-anchor':'end'},fmt(g,2)))});
  s.appendChild(S('path',{'class':'ln',d:'M40 270L300 20'}));s.appendChild(S('text',{x:170,y:298,'text-anchor':'middle'},'probabilidade prevista'));
  s.appendChild(S('text',{x:44,y:14},'risco efetivo'));
  var c=S('path',{'class':'ld'});s.appendChild(c);
  function up(){var a=+$('#calA').value,b=+$('#calB').value;$('#calAo').textContent=fmt(a,2);$('#calBo').textContent=fmt(b,2);
    c.setAttribute('d',pathFn(function(p){return sig(a+b*logit(p))},.005,.995,X,Y,80));
    var m=[];if(Math.abs(a)<.03&&Math.abs(b-1)<.03)m.push('Calibração perfeita: a curva coincide com a diagonal.');else{if(a>.03)m.push('a > 0: o modelo <b>subestima</b> o risco em média.');if(a<-.03)m.push('a < 0: o modelo <b>superestima</b> o risco em média.');if(b<.97)m.push('b < 1: previsões <b>extremas demais</b> (altas muito altas, baixas muito baixas).');if(b>1.03)m.push('b > 1: previsões <b>tímidas demais</b>, concentradas perto da média.')}
    $('#calMsg').innerHTML=m.join(' ')}
  $('#calA').oninput=$('#calB').oninput=up;up()})();

/* Dilema: pontos */
(function(){var r=rng(7);function dots(g,x,y,w,h,n,p){for(var i=0;i<n;i++){g.appendChild(S('circle',{cx:(x+r()*w).toFixed(1),cy:(y+r()*h).toFixed(1),r:3,fill:r()<p?'var(--text)':(g.id==='dOrig'?'var(--blue)':'var(--accent)'),opacity:.75}))}}
  dots($('#dOrig'),24,54,172,144,150,.1);dots($('#dDest'),344,84,152,84,14,.1)})();

/* Linha do tempo / Gantt */
[[1,2,'Revisão de literatura; recorte de eventos; indicadores SCR.data'],[2,3,'Dicionário inspirado no 3040; DGP piloto; coerência'],[3,4,'Calibração agregada; cenários confirmatórios'],[4,5,'Modelos locais, agrupados, transferidos, recalibrados'],[5,7,'Simulações confirmatórias; precisão de Monte Carlo'],[7,8,'Sensibilidades, zero eventos, custos'],[8,9,'ECL sintética; fronteira; regra de seleção'],[9,10,'Inferência e relatório de limites de validade'],[10,12,'Redação, orientação e revisão final']].forEach(function(g,i){
  var r=H('div','grow','<span>'+g[0]+'–'+g[1]+'</span>');var b=H('div','gbar'+(i%2?' alt':''),'<i>'+g[2]+'</i>');b.style.gridColumn=(g[0]+1)+' / '+(g[1]+2);b.style.transitionDelay=(i*90)+'ms';r.appendChild(b);$('#gantt').appendChild(r)});

/* Três grandezas */
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
(function(){var host=$('#qDots'),cells=[],r=rng(11);for(var i=0;i<100;i++){var c=document.createElement('i');host.appendChild(c);cells.push(c)}
  function draw(){var p=+$('#qP').value/100,k=0;$('#qPo').textContent=fmt(p*100,0)+'%';cells.forEach(function(c){var d=r()<p;k+=d;c.classList.toggle('d',d)});
    $('#qMsg').innerHTML='Taxa observada: <b>'+k+'%</b> · PD verdadeira: <b>'+fmt(p*100,0)+'%</b>'}
  $('#qGo').onclick=draw;$('#qP').oninput=draw;draw()})();

/* Erro-padrão de Monte Carlo */
(function(){var s=$('#mcPlot'),X=function(n){return 46+Math.log(n/10)/Math.log(100)*450},Y=function(v){return 190-v/.32*165};
  s.appendChild(S('path',{'class':'ax',d:'M46 16V190H500'}));[10,30,100,300,1000].forEach(function(n){s.appendChild(S('path',{'class':'gr',d:'M'+X(n)+' 16V190'}));s.appendChild(S('text',{x:X(n),y:204,'text-anchor':'middle'},n))});
  [.1,.2,.3].forEach(function(v){s.appendChild(S('text',{x:40,y:Y(v)+4,'text-anchor':'end'},fmt(v,1)))});
  s.appendChild(S('text',{x:273,y:218,'text-anchor':'middle'},'número de replicações (escala logarítmica)'));
  var d='';for(var i=0;i<=80;i++){var n=10*Math.pow(100,i/80);d+=(i?'L':'M')+X(n).toFixed(1)+' '+Y(1/Math.sqrt(n)).toFixed(1)}
  s.appendChild(S('path',{'class':'ld draw',pathLength:1,d:d}));
  s.appendChild(S('circle',{cx:X(100),cy:Y(.1),r:5,fill:'var(--accent)'}));s.appendChild(S('text',{x:X(100)+8,y:Y(.1)-8},'100 replicações: 0,10 desvio-padrão'))})();

/* ECL */
(function(){var EAD=[900,600,220,160,120,90,60,40],LGD=[.45,.4,.5,.55,.5,.6,.55,.6],PD=[.03,.05,.08,.04,.12,.06,.1,.07],s=$('#ePlot');
  function up(){var e=+$('#eE').value/100,w=$('#eW').value;$('#eEo').textContent='+'+fmt(e*100,1)+' p.p.';
    while(s.firstChild)s.removeChild(s.firstChild);
    var T=0,E=0,tot=0,mx=0,rows=EAD.map(function(ead,i){var hit=w==='all'||(w==='big'&&i<2)||(w==='small'&&i>5),ph=PD[i]+(hit?e:0),t=PD[i]*LGD[i]*ead,h=ph*LGD[i]*ead;T+=t;E+=h;tot+=ead;mx=Math.max(mx,h,t);return{t:t,h:h,hit:hit,ead:ead}});
    var X=function(v){return 96+v/(mx*1.08)*400};
    rows.forEach(function(r,i){var y=10+i*27;s.appendChild(S('text',{x:90,y:y+15,'text-anchor':'end'},'EAD '+r.ead));
      s.appendChild(S('rect',{x:96,y:y,width:Math.max(1,X(r.t)-96),height:9,rx:3,fill:'var(--blue)'}));
      s.appendChild(S('rect',{x:96,y:y+11,width:Math.max(1,X(r.h)-96),height:9,rx:3,fill:'var(--accent)',opacity:r.hit?1:.35}))});
    s.appendChild(S('rect',{x:96,y:228,width:10,height:8,rx:2,fill:'var(--blue)'}));s.appendChild(S('text',{x:110,y:236},'verdadeira'));s.appendChild(S('rect',{x:186,y:228,width:10,height:8,rx:2,fill:'var(--accent)'}));s.appendChild(S('text',{x:200,y:236},'estimada (forte: contrato com erro)'));
    $('#ek1').textContent=fmt(T,1);$('#ek2').textContent=fmt(E,1);$('#ek3').textContent='+'+fmt((E-T)/tot*1e4,1)+' pb'}
  $('#eE').oninput=$('#eW').onchange=up;up()})();

/* ---------- Monte Carlo de brinquedo ---------- */
(function(){
  var EV=[0,5,20,50,200],B0=[1,.6],B1=[-.3,1.2],A0=-3,running=false;
  function randn(r){var u=0,v;while(u===0)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
  function gen(n,mu,a,b,r){var X=new Float64Array(n*2),p=new Float64Array(n),y=new Uint8Array(n),k=0;for(var i=0;i<n;i++){var x1=mu+randn(r),x2=randn(r);X[2*i]=x1;X[2*i+1]=x2;p[i]=sig(a+b[0]*x1+b[1]*x2);y[i]=r()<p[i]?1:0;k+=y[i]}return{X:X,p:p,y:y,n:n,k:k}}
  function solve(A,b){var n=b.length,i,j,k;for(i=0;i<n;i++){var m=i;for(j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[m][i]))m=j;var t=A[i];A[i]=A[m];A[m]=t;var tb=b[i];b[i]=b[m];b[m]=tb;for(j=i+1;j<n;j++){var f=A[j][i]/A[i][i];for(k=i;k<n;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i]}}var x=new Array(n);for(i=n-1;i>=0;i--){var s=b[i];for(j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i]}return x}
  /* regressão logística com penalização quadrática em direção a b0 (Newton) */
  function fit(row,n,y,k,lam,pen,b0){var b=b0.slice(),it,i,j,l;for(it=0;it<30;it++){var g=new Array(k).fill(0),Hm=[];for(j=0;j<k;j++)Hm.push(new Array(k).fill(0));
      for(i=0;i<n;i++){var x=row(i),z=0;for(j=0;j<k;j++)z+=b[j]*x[j];var p=sig(z),w=p*(1-p),e=y[i]-p;for(j=0;j<k;j++){g[j]+=e*x[j];for(l=0;l<k;l++)Hm[j][l]+=w*x[j]*x[l]}}
      for(j=0;j<k;j++){g[j]-=lam*pen[j]*(b[j]-b0[j]);Hm[j][j]+=lam*pen[j]+1e-8}
      var d=solve(Hm,g),mx=0;for(j=0;j<k;j++){var st=Math.max(-4,Math.min(4,d[j]));b[j]+=st;mx=Math.max(mx,Math.abs(st))}if(mx<1e-6)break}return b}
  function fit3(sets){var n=0;sets.forEach(function(s){n+=s.n});var y=new Uint8Array(n),X=new Float64Array(n*2),o=0;sets.forEach(function(s){y.set(s.y,o);X.set(s.X,2*o);o+=s.n});
    return fit(function(i){return [1,X[2*i],X[2*i+1]]},n,y,3,1,[0,1,1],[logit(.07),0,0])}
  function exc(te,pf){var s=0;for(var i=0;i<te.n;i++){var p=te.p[i],q=Math.min(1-1e-9,Math.max(1e-9,pf(i)));s+=p*Math.log(p/q)+(1-p)*Math.log((1-p)/(1-q))}return s/te.n*1000}
  function one(seed,P){var r=rng(seed),bd=[B0[0]+(B1[0]-B0[0])*P.d,B0[1]+(B1[1]-B0[1])*P.d];
    var or=gen(3000,0,A0,B0,r),lo=gen(P.n,P.m,A0+P.a,bd,r),te=gen(2000,P.m,A0+P.a,bd,r),out={k:lo.k};
    var bo=fit3([or]),zo=function(D,i){return bo[0]+bo[1]*D.X[2*i]+bo[2]*D.X[2*i+1]},rate=or.k/or.n;
    out.R0=exc(te,function(){return rate});out.R3=exc(te,function(i){return sig(zo(te,i))});
    var est=lo.k>0&&lo.k<lo.n;out.est=est;
    if(est){var bl=fit3([lo]);out.R1=exc(te,function(i){return sig(bl[0]+bl[1]*te.X[2*i]+bl[2]*te.X[2*i+1])});
      var bc=fit(function(i){return [1,zo(lo,i)]},lo.n,lo.y,2,1,[1,1],[0,1]);out.R4=exc(te,function(i){return sig(bc[0]+bc[1]*zo(te,i))})}
    else{out.R1=NaN;out.R4=out.R3}
    var bp=lo.n?fit3([or,lo]):bo;out.R2=exc(te,function(i){return sig(bp[0]+bp[1]*te.X[2*i]+bp[2]*te.X[2*i+1])});return out}
  function params(){var e=EV[+$('#tE').value],a=+$('#tA').value,m=+$('#tM').value,d=+$('#tD').value,bd=[B0[0]+(B1[0]-B0[0])*d,B0[1]+(B1[1]-B0[1])*d];
    var r=rng(99),s=0,N=6000;for(var i=0;i<N;i++)s+=sig(A0+a+bd[0]*(m+randn(r))+bd[1]*randn(r));var rate=s/N;
    $('#tEo').textContent=e;$('#tAo').textContent=fmt(a,1);$('#tMo').textContent=fmt(m,1);$('#tDo').textContent=fmt(d,2);
    return{e:e,a:a,m:m,d:d,n:e?Math.round(e/rate):0,rate:rate}}
  var strip=$('#tStrip'),bars=$('#tBars'),NM=['R0','R1','R2','R3','R4'],LB={R0:'R0 simples',R1:'R1 local',R2:'R2 agrupado',R3:'R3 transferido',R4:'R4 recalibrado'};
  function clear(s){while(s.firstChild)s.removeChild(s.firstChild)}
  function ms(v){var a=v.filter(function(x){return isFinite(x)}),n=a.length;if(!n)return{m:NaN,se:NaN,n:0};var m=a.reduce(function(p,c){return p+c},0)/n,s=0;a.forEach(function(x){s+=(x-m)*(x-m)});return{m:m,se:n>1?Math.sqrt(s/(n-1)/n):0,n:n}}
  function render(res,P){
    clear(strip);clear(bars);
    var dif=res.filter(function(o){return o.est}).map(function(o){return o.R4-o.R1}),mx=Math.max(1,Math.max.apply(null,dif.map(Math.abs).concat([1])))*1.1,X=function(v){return 260+v/mx*235};
    strip.appendChild(S('text',{x:10,y:14,style:'font-weight:600;fill:var(--text)'},'Diferença pareada R4 − R1, por replicação (excesso de log-loss × 1000)'));
    strip.appendChild(S('path',{'class':'ax',d:'M20 118H500'}));strip.appendChild(S('path',{'class':'ln',d:'M260 26V118'}));
    strip.appendChild(S('text',{x:254,y:134,'text-anchor':'end',style:'fill:var(--green)'},'← transferir ajuda'));strip.appendChild(S('text',{x:266,y:134,style:'fill:var(--accent)'},'transferência negativa →'));
    strip.appendChild(S('text',{x:22,y:146},'−'+fmt(mx,1)));strip.appendChild(S('text',{x:498,y:146,'text-anchor':'end'},'+'+fmt(mx,1)));
    var r=rng(5);dif.forEach(function(v){strip.appendChild(S('circle',{cx:X(v).toFixed(1),cy:(40+r()*68).toFixed(1),r:4.2,fill:v>0?'var(--accent)':'var(--green)',opacity:.72}))});
    if(!dif.length)strip.appendChild(S('text',{x:260,y:76,'text-anchor':'middle'},res.length?'Modelo local não estimável: comparação indisponível':'Clique em Rodar'));
    var st=NM.map(function(k){return ms(res.map(function(o){return o[k]}))}),top=Math.max.apply(null,st.map(function(s){return isFinite(s.m)?s.m+2*s.se:0}).concat([1]))*1.05,BX=function(v){return 120+v/top*380};
    bars.appendChild(S('text',{x:10,y:14,style:'font-weight:600;fill:var(--text)'},'Excesso médio de log-loss sobre a PD verdadeira (× 1000), por regime'));
    NM.forEach(function(k,i){var y=30+i*27,s=st[i];bars.appendChild(S('text',{x:112,y:y+13,'text-anchor':'end'},LB[k]));
      if(!isFinite(s.m)){bars.appendChild(S('text',{x:124,y:y+13,style:'fill:var(--amber)'},res.length?'não estimável':''));return}
      bars.appendChild(S('rect',{x:120,y:y+2,width:Math.max(1,BX(s.m)-120),height:14,rx:4,fill:k==='R1'?'var(--blue)':k==='R0'?'var(--subtle)':'var(--accent)',opacity:.85}));
      bars.appendChild(S('path',{d:'M'+BX(Math.max(0,s.m-1.96*s.se))+' '+(y+9)+'H'+BX(s.m+1.96*s.se),stroke:'var(--text)','stroke-width':2}));
      bars.appendChild(S('text',{x:Math.min(470,BX(s.m+1.96*s.se)+6),y:y+13},fmt(s.m,1)))});
    var n=res.length,es=res.filter(function(o){return o.est});
    $('#tk1').textContent=n?fmt(res.reduce(function(p,o){return p+o.k},0)/n,1):'–';
    $('#tk2').textContent=es.length?fmt(es.filter(function(o){return o.R3>o.R1}).length/es.length*100,0)+'%':'n/d';
    $('#tk3').textContent=es.length?fmt(es.filter(function(o){return o.R4>o.R1}).length/es.length*100,0)+'%':'n/d';
    $('#tk4').textContent=n?fmt((n-es.length)/n*100,0)+'%':'–';
  }
  function run(){if(running)return;running=true;var P=params(),R=+$('#tR').value,res=[],i=0,btn=$('#tRun');btn.disabled=true;
    (function step(){var t=performance.now();while(i<R&&performance.now()-t<24){res.push(one(1000+i*7919,P));i++}render(res,P);if(i<R)requestAnimationFrame(step);else{running=false;btn.disabled=false}})()}
  $('#tRun').onclick=run;['tE','tA','tM','tD'].forEach(function(id){$('#'+id).oninput=params});params();render([],null);
  var auto=false;$('#tRun').closest('.slide').addEventListener('shown',function(){if(!auto){auto=true;run()}});
})();

/* ---------- Grafo ---------- */
var selectNode=function(){};
(function(){
  var svg=$('#graph'),W=1000,Hh=680,nodes=[],links=[],byId={},adj={},refs=[];
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var yrBig=S('text',{'class':'yrbig',x:W-58,y:90}),yrSub=S('text',{'class':'yrsub',x:W-62,y:112}),yrNew=S('text',{'class':'yrnew',x:W-62,y:132});
  var vp=S('g',{}),ax=S('g',{'class':'ax'}),lg=S('g',{}),ng=S('g',{});
  [yrBig,yrSub,yrNew,vp].forEach(function(e){svg.appendChild(e)});[ax,lg,ng].forEach(function(e){vp.appendChild(e)});
  function yearOf(s){var m=/(\d{4})/.exec(s);return m?+m[1]:null}
  var tk=Object.keys(THEMES);
  tk.forEach(function(k,i){var a=i/tk.length*2*Math.PI,n={id:'t:'+k,hub:1,lab:THEMES[k],lane:i,x:W/2-60+Math.cos(a)*W*.31,y:Hh/2+Math.sin(a)*Hh*.36};nodes.push(n);byId[n.id]=n});
  var rr=rng(3);
  Object.keys(REFS).forEach(function(k){var r=REFS[k],h=byId['t:'+r.th[0]],n={id:k,lab:r.s,t:r.t,year:yearOf(r.s),home:h,x:h.x+(rr()-.5)*120,y:h.y+(rr()-.5)*120};nodes.push(n);refs.push(n);byId[k]=n;r.th.forEach(function(t){links.push({a:k,b:'t:'+t})})});
  nodes.forEach(function(n){n.vx=n.vy=0;n.deg=0;n.on=true;adj[n.id]=[n.id]});
  links.forEach(function(l){l.s=byId[l.a];l.t=byId[l.b];l.s.deg++;l.t.deg++;adj[l.a].push(l.b);adj[l.b].push(l.a);l.el=S('line',{});lg.appendChild(l.el)});

  /* anos e faixas */
  var YRS=[],byYear={},hasSD=false;
  refs.forEach(function(n){if(n.year==null){hasSD=true;return}if(YRS.indexOf(n.year)<0)YRS.push(n.year);byYear[n.year]=(byYear[n.year]||0)+1});
  YRS.sort(function(a,b){return a-b});
  var YMIN=YRS[0],YMAX=YRS[YRS.length-1],ALL=YMAX+1,cut=ALL,mode='tema';
  if(hasSD)byYear[ALL]=1;
  var SLOTS=YRS.concat(hasSD?['s.d.']:[]),X0=255;
  function xSlot(i){var X1=W-26;return X0+i*(X1-X0)/Math.max(1,SLOTS.length-1)}
  function xOfYear(y){return xSlot(y==null?SLOTS.length-1:YRS.indexOf(y))}
  function laneY(i){return 46+i*(Hh-104)/(tk.length-1)}
  var curL=S('line',{'class':'cursor',y1:18});
  function drawAx(){while(ax.firstChild)ax.removeChild(ax.firstChild);
    tk.forEach(function(k,i){ax.appendChild(S('line',{x1:0,x2:W,y1:laneY(i),y2:laneY(i)}))});
    SLOTS.forEach(function(y,i){var x=xSlot(i);ax.appendChild(S('line',{'class':'g',x1:x,x2:x,y1:26,y2:Hh-34}));ax.appendChild(S('text',{x:x,y:Hh-16},y))});
    curL.setAttribute('y2',Hh-30);ax.appendChild(curL)}
  drawAx();
  /* o quadro de desenho acompanha a proporção da área visível */
  function fitView(){var r=svg.getBoundingClientRect();if(r.width<50||r.height<50)return;var w=Math.round(Math.max(560,Math.min(1000,r.width))),h=Math.round(Math.max(460,Math.min(1400,w*r.height/r.width)));if(Math.abs(h-Hh)<4&&Math.abs(w-W)<4)return;
    var fx=w/W,dy=(h-Hh)/2;W=w;Hh=h;svg.setAttribute('viewBox','0 0 '+W+' '+Hh);nodes.forEach(function(n){n.x*=fx;n.y+=dy;if(n.on)place(n)});
    [[yrBig,58],[yrSub,62],[yrNew,62]].forEach(function(t){t[0].setAttribute('x',W-t[1])});drawAx();if(typeof updCursor==='function')updCursor();kick(.5)}

  /* nós */
  var drag=null,moved=false,alpha=1,raf=0;
  nodes.forEach(function(n){var g=S('g',{'class':'nd '+(n.hub?'hub':n.t),tabindex:0,role:'button','aria-label':n.lab+(n.hub?', tema':n.year?', '+n.year:', sem data')});n.r=n.hub?9+Math.min(8,n.deg):6.5;
    g.appendChild(S('circle',{'class':'halo',r:n.r}));g.appendChild(S('circle',{r:n.r}));g.appendChild(S('text',{x:n.r+4,y:4},n.lab));n.el=g;ng.appendChild(g);
    g.addEventListener('click',function(){if(!moved)select(n.id)});
    g.addEventListener('dblclick',function(e){e.preventDefault();select(n.id);focusIds(adj[n.id])});
    g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();select(n.id)}});
    g.addEventListener('pointerenter',function(){hover(n.id)});g.addEventListener('pointerleave',function(){hover(null)});
    g.addEventListener('pointerdown',function(e){drag=n;moved=false;g.setPointerCapture(e.pointerId);e.preventDefault();e.stopPropagation()});
    g.addEventListener('pointermove',function(e){if(drag!==n)return;var p=pt(e);if(!moved&&Math.abs(p.x-n.x)+Math.abs(p.y-n.y)<2)return;moved=true;n.x=p.x;n.y=p.y;n.vx=n.vy=0;kick(.5)});
    g.addEventListener('pointerup',function(){drag=null})});

  /* simulação */
  function tick(){var i,j,a,b,dx,dy,d,f,L=mode==='ano',on=nodes.filter(function(n){return n.on});
    for(i=0;i<on.length;i++){a=on[i];
      for(j=i+1;j<on.length;j++){b=on[j];dx=a.x-b.x;dy=a.y-b.y;
        if(L){if(a.hub||b.hub)continue;if(Math.abs(dx)<12&&Math.abs(dy)<16){f=(dy>=0?1:-1)*(16-Math.abs(dy))*.22;a.vy+=f;b.vy-=f}continue}
        d=dx*dx+dy*dy+.01;f=Math.min(6,(a.hub&&b.hub?26000:(a.hub||b.hub?7000:4200))/d*alpha);d=Math.sqrt(d);dx/=d;dy/=d;a.vx+=dx*f;a.vy+=dy*f;b.vx-=dx*f;b.vy-=dy*f}
      if(L){if(a.hub){a.vx+=(22-a.x)*.2;a.vy+=(laneY(a.lane)-a.y)*.2}else{a.vx+=(xOfYear(a.year)-a.x)*.1;a.vy+=(laneY(a.home.lane)-a.y)*.06}}
      else{a.vx+=(W/2-60-a.x)*.004*alpha;a.vy+=(Hh/2-a.y)*.007*alpha}}
    if(!L)links.forEach(function(l){if(!l.s.on||!l.t.on)return;dx=l.t.x-l.s.x;dy=l.t.y-l.s.y;d=Math.sqrt(dx*dx+dy*dy)||1;f=(d-105)*.05*alpha;dx/=d;dy/=d;l.s.vx+=dx*f;l.s.vy+=dy*f;l.t.vx-=dx*f*.4;l.t.vy-=dy*f*.4});
    on.forEach(function(n){if(n!==drag){n.vx=Math.max(-18,Math.min(18,n.vx*.78));n.vy=Math.max(-18,Math.min(18,n.vy*.78));n.x+=n.vx;n.y+=n.vy}var mx=L?W-12:W-(n.hub?175:120);n.x=Math.max(14,Math.min(mx,n.x));n.y=Math.max(L?18:52,Math.min(Hh-36,n.y));place(n)});
    links.forEach(function(l){if(!l.s.on||!l.t.on)return;l.el.setAttribute('x1',l.s.x.toFixed(1));l.el.setAttribute('y1',l.s.y.toFixed(1));l.el.setAttribute('x2',l.t.x.toFixed(1));l.el.setAttribute('y2',l.t.y.toFixed(1))});
    alpha*=.985;raf=alpha>.02?requestAnimationFrame(tick):0}
  function place(n){n.el.setAttribute('transform','translate('+n.x.toFixed(1)+','+n.y.toFixed(1)+')')}
  function kick(a){alpha=Math.max(alpha,a);if(!raf)raf=requestAnimationFrame(tick)}
  for(var w=0;w<260;w++){alpha=Math.max(.15,1-w/260);tickSilent()}function tickSilent(){var r=raf;raf=1;tick();cancelAnimationFrame(raf);raf=r}
  alpha=.3;kick(.3);
  if('ResizeObserver' in window)new ResizeObserver(function(){fitView()}).observe(svg);else window.addEventListener('resize',fitView);

  /* zoom e deslocamento */
  var Z={k:1,x:0,y:0},za=0;
  function svgPt(e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
  function pt(e){var p=svgPt(e);return {x:(p.x-Z.x)/Z.k,y:(p.y-Z.y)/Z.k}}
  function applyZ(){vp.setAttribute('transform','translate('+Z.x.toFixed(2)+','+Z.y.toFixed(2)+') scale('+Z.k.toFixed(4)+')')}
  function clampK(k){return Math.max(.5,Math.min(4,k))}
  function zoomAt(f,cx,cy){cancelAnimationFrame(za);var k=clampK(Z.k*f);Z.x=cx-(cx-Z.x)*k/Z.k;Z.y=cy-(cy-Z.y)*k/Z.k;Z.k=k;applyZ()}
  function animZ(T){cancelAnimationFrame(za);var F={k:Z.k,x:Z.x,y:Z.y},t0=performance.now(),dur=reduce?1:480;
    za=requestAnimationFrame(function f(t){var u=Math.max(0,Math.min(1,(t-t0)/dur));u=1-Math.pow(1-u,3);Z.k=F.k+(T.k-F.k)*u;Z.x=F.x+(T.x-F.x)*u;Z.y=F.y+(T.y-F.y)*u;applyZ();if(u<1)za=requestAnimationFrame(f)})}
  function zoomBy(f){var k=clampK(Z.k*f);animZ({k:k,x:W/2-(W/2-Z.x)*k/Z.k,y:Hh/2-(Hh/2-Z.y)*k/Z.k})}
  function focusIds(ids){var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;ids.forEach(function(id){var n=byId[id];if(!n||!n.on)return;x0=Math.min(x0,n.x-12);x1=Math.max(x1,n.x+(n.hub?160:115));y0=Math.min(y0,n.y-16);y1=Math.max(y1,n.y+16)});if(x1<x0)return;
    var k=clampK(Math.min(W/(x1-x0+90),Hh/(y1-y0+90),2.4));animZ({k:k,x:W/2-(x0+x1)/2*k,y:Hh/2-(y0+y1)/2*k})}
  function reveal(n){var sx=n.x*Z.k+Z.x,sy=n.y*Z.k+Z.y;if(sx<40||sx>W-140||sy<40||sy>Hh-40)animZ({k:Z.k,x:W/2-60-n.x*Z.k,y:Hh/2-n.y*Z.k})}
  function fitAll(){animZ({k:1,x:0,y:0})}
  $('#gZin').onclick=function(){zoomBy(1.35)};$('#gZout').onclick=function(){zoomBy(1/1.35)};$('#gFit').onclick=fitAll;
  var hint=$('#gHint'),ht=0;
  svg.addEventListener('wheel',function(e){if(!document.body.classList.contains('present')&&!e.ctrlKey&&!e.metaKey){hint.classList.add('on');clearTimeout(ht);ht=setTimeout(function(){hint.classList.remove('on')},1500);return}
    e.preventDefault();var p=svgPt(e);zoomAt(Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0016)),p.x,p.y)},{passive:false});
  var P={},panDist=0;
  svg.addEventListener('pointerdown',function(e){if(e.target.closest('.nd'))return;P[e.pointerId]=svgPt(e);panDist=0;svg.setPointerCapture(e.pointerId);svg.classList.add('panning')});
  svg.addEventListener('pointermove',function(e){var q=P[e.pointerId];if(!q)return;var p=svgPt(e),ids=Object.keys(P);
    if(ids.length===1){cancelAnimationFrame(za);Z.x+=p.x-q.x;Z.y+=p.y-q.y;applyZ()}
    else if(ids.length===2){var o=P[ids[0]==String(e.pointerId)?ids[1]:ids[0]],d0=Math.hypot(q.x-o.x,q.y-o.y),d1=Math.hypot(p.x-o.x,p.y-o.y);if(d0>4)zoomAt(d1/d0,(p.x+o.x)/2,(p.y+o.y)/2)}
    panDist+=Math.abs(p.x-q.x)+Math.abs(p.y-q.y);P[e.pointerId]=p});
  function up(e){delete P[e.pointerId];if(!Object.keys(P).length)svg.classList.remove('panning')}
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  svg.addEventListener('click',function(e){if(!e.target.closest('.nd')&&panDist<5)hi(null)});

  /* destaque */
  function clearHov(){svg.classList.remove('hov');$$('.nb',svg).forEach(function(e){e.classList.remove('nb')})}
  function hover(id){if(drag||svg.classList.contains('dim'))return;clearHov();if(!id)return;var ids=adj[id];svg.classList.add('hov');
    nodes.forEach(function(n){if(ids.indexOf(n.id)>=0)n.el.classList.add('nb')});links.forEach(function(l){if(l.a===id||l.b===id)l.el.classList.add('nb')})}
  function hi(ids){clearHov();svg.classList.toggle('dim',!!ids);nodes.forEach(function(n){n.el.classList.toggle('hi',!!ids&&ids.indexOf(n.id)>=0)});links.forEach(function(l){l.el.classList.toggle('hi',!!ids&&ids.indexOf(l.a)>=0&&ids.indexOf(l.b)>=0)})}
  function select(id){var n=byId[id];if(!n)return;if(!n.on){setPlay(false);setCut(ALL)}var ids=adj[id].slice();hi(ids);reveal(n);
    var d=$('#gDet');if(n.hub){var ks=ids.slice(1).sort(function(a,b){return (byId[a].year||9999)-(byId[b].year||9999)});d.innerHTML='<span class="tag">Tema</span><h4 style="margin:4px 0 10px;font:600 17px var(--sans)">'+n.lab+'</h4><p class="small muted">'+ks.length+' referências ligadas, da mais antiga à mais recente:</p>'+ks.map(function(k){return '<p style="margin:6px 0"><button class="tab" data-node="'+k+'">'+REFS[k].s+'</button></p>'}).join('')}
    else d.innerHTML=refHtml(id)+'<p class="small muted">'+(n.year?'Publicada em '+n.year:'Sem data')+' · Temas: '+REFS[id].th.map(function(t){return THEMES[t]}).join(' · ')+'</p>'+usedHtml(id)}
  selectNode=select;
  $('#gDet').addEventListener('click',function(e){var b=e.target.closest('[data-node]');if(b)select(b.dataset.node)});
  $('#gq').addEventListener('input',function(){var q=this.value.trim().toLowerCase();if(!q){hi(null);return}var ids=nodes.filter(function(n){var r=REFS[n.id];return (n.lab+' '+(r?r.a:'')).toLowerCase().indexOf(q)>=0}).map(function(n){return n.id});if(ids.some(function(id){return !byId[id].on})){setPlay(false);setCut(ALL)}hi(ids.length?ids:['—'])});

  /* arranjo */
  $$('#gSeg button').forEach(function(b){b.onclick=function(){mode=b.dataset.m;$$('#gSeg button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});svg.classList.toggle('lanes',mode==='ano');updCursor();fitAll();alpha=0;kick(1)}});

  /* linha do tempo */
  var slider=$('#gYr'),out=$('#gYo'),dots=$('#gDots'),playBtn=$('#gPlay'),playing=false,timer=0;
  slider.min=YMIN-1;slider.max=ALL;slider.step=1;slider.value=ALL;
  function fr(y){return (y-(YMIN-1))/(ALL-(YMIN-1))}
  function lft(y){return 'calc(8px + (100% - 16px) * '+fr(y).toFixed(4)+')'}
  var stack={};refs.slice().sort(function(a,b){return (a.year||ALL)-(b.year||ALL)}).forEach(function(n){var y=n.year||ALL,i=H('i',n.t);stack[y]=(stack[y]||0)+1;i.style.left=lft(y);i.style.bottom=((stack[y]-1)*8)+'px';i.title=n.lab+(n.year?'':' (sem data)');i.onclick=function(){select(n.id)};n.dot=i;dots.appendChild(i)});
  [1950,1975,2000].forEach(function(y){if(y>=YMIN-1&&y<ALL){var s=H('span',null,y);s.style.left=lft(y);$('#gScale').appendChild(s)}});if(hasSD){var s=H('span',null,'s.d.');s.style.left=lft(ALL);$('#gScale').appendChild(s)}
  function updCursor(){var show=mode==='ano'&&cut<ALL;curL.style.display=show?'':'none';if(!show)return;var i=-1;YRS.forEach(function(y,j){if(y<=cut)i=j});var x=i<0?X0-16:xSlot(i)+(cut>YRS[i]&&i<YRS.length-1?Math.min(12,(xSlot(1)-xSlot(0))/2):0);curL.setAttribute('x1',x);curL.setAttribute('x2',x)}
  function setCut(y){cut=Math.max(YMIN-1,Math.min(ALL,y));slider.value=cut;var born=[],nm=[];
    refs.forEach(function(n){var on=cut>=ALL||(n.year!=null&&n.year<=cut);if(on&&!n.on){born.push(n);if(n.year===cut||(cut>=ALL&&n.year==null))nm.push(n.lab)}n.on=on});
    nodes.forEach(function(n){if(!n.hub)return;var on=adj[n.id].some(function(id){return id!==n.id&&byId[id].on});if(on&&!n.on)born.push(n);n.on=on});
    var fly=playing&&born.length<=4;
    born.forEach(function(n){if(!n.hub&&fly){n.x=n.home.x+(rr()-.5)*30;n.y=n.home.y+(rr()-.5)*30;n.vx=n.vy=0}place(n);var el=n.el;el.classList.remove('born');void el.getBBox();el.classList.add('born');setTimeout(function(){el.classList.remove('born')},1200)});
    nodes.forEach(function(n){n.el.classList.toggle('off',!n.on);if(n.dot)n.dot.classList.toggle('off',!n.on)});
    links.forEach(function(l){var on=l.s.on&&l.t.on;l.el.classList.toggle('off',!on);if(on){l.el.setAttribute('x1',l.s.x);l.el.setAttribute('y1',l.s.y);l.el.setAttribute('x2',l.t.x);l.el.setAttribute('y2',l.t.y)}});
    var c=refs.filter(function(n){return n.on}).length,lbl=cut>=ALL?'Todas':cut<YMIN?'—':String(cut);
    out.textContent=lbl;slider.setAttribute('aria-valuetext',cut>=ALL?'todas as referências':'até '+lbl+', '+c+' referências');
    yrBig.textContent=cut>=ALL?'':String(cut);
    yrSub.textContent=cut>=ALL?'':c+' de '+refs.length+' referências';
    yrNew.textContent=nm.length?'+ '+nm.join(' · '):'';if(cut>=ALL){var t=yrNew.textContent;setTimeout(function(){if(yrNew.textContent===t)yrNew.textContent=''},2600)}
    updCursor();kick(born.length?.7:.3)}
  var PLAY='<svg viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg>Linha do tempo',PAUSE='<svg viewBox="0 0 24 24"><path d="M7 4h3v16H7zM14 4h3v16h-3z"/></svg>Pausar';
  function setPlay(p){playing=p;playBtn.setAttribute('aria-pressed',p);playBtn.innerHTML=p?PAUSE:PLAY;if(!p)clearTimeout(timer)}
  function step(){if(!playing)return;setCut(cut+1);if(cut>=ALL){setPlay(false);return}timer=setTimeout(step,byYear[cut]?1250:70)}
  playBtn.onclick=function(){if(playing){setPlay(false);return}hi(null);$('#gq').value='';if(cut>=ALL)setCut(YMIN-1);setPlay(true);timer=setTimeout(step,500)};
  slider.addEventListener('input',function(){setPlay(false);setCut(+this.value)});
  setPlay(false);updCursor();
  var auto=false;svg.closest('.slide').addEventListener('shown',function(){if(auto||reduce)return;auto=true;setTimeout(function(){if(!playing&&cut>=ALL&&!svg.classList.contains('dim'))playBtn.click()},700)});

  var apa=$('#apa');Object.keys(REFS).sort(function(a,b){return REFS[a].a.localeCompare(REFS[b].a,'pt')}).forEach(function(k){var r=REFS[k];apa.appendChild(H('li',null,r.a+' <a href="'+r.u+'" target="_blank" rel="noopener">'+(r.u.indexOf('doi.org')>0?r.u:'link')+'</a>'+(r.t==='ex'?' <span class="tag b" style="text-indent:0">apoio adicional</span>':'')))});
  $('#gList').onclick=function(){var l=apa.hidden;apa.hidden=!l;$('#gWrap').hidden=l;this.textContent=l?'Ver grafo':'Ver lista APA';if(!l)setPlay(false);fitSlide()};
})();

/* ---------- Modo apresentação ---------- */
var pi=0,body=document.body;
function steps(s){return $$('[data-step]',s)}
function fitSlide(){if(!body.classList.contains('present'))return;var s=slides[pi];s.style.setProperty('--sc',1);if(s.classList.contains('wide'))return;var w=s.offsetWidth,h=s.offsetHeight;s.style.setProperty('--sc',Math.min((innerWidth-40)/w,(innerHeight-84)/h,1.6).toFixed(4))}
function pShow(i,all){
  pi=Math.max(0,Math.min(slides.length-1,i));
  slides.forEach(function(s,j){s.classList.toggle('cur',j===pi)});
  var s=slides[pi],v=views.indexOf(s.closest('.view'));cur=v;
  steps(s).forEach(function(e){e.classList.toggle('on',!!all)});
  s.classList.add('in');s.dispatchEvent(new Event('shown'));
  $('#plab').textContent=(s.dataset.n?s.dataset.n+' · ':'')+(s.dataset.t||'');
  $('#pcnt').textContent=(pi+1)+' / '+slides.length;$('#pprog').style.width=((pi+1)/slides.length*100)+'%';
  fitSlide();pop.classList.remove('on');
}
function pNext(){var st=steps(slides[pi]).filter(function(e){return !e.classList.contains('on')});if(st.length){st[0].classList.add('on');return}if(pi<slides.length-1)pShow(pi+1)}
function pPrev(){if(pi>0)pShow(pi-1,true)}
function startPresent(){var first=cur?slides.indexOf($('.slide',views[cur])):0;body.classList.add('present');pShow(first)}
function stopPresent(){body.classList.remove('present');slides.forEach(function(s){s.classList.remove('cur');s.style.removeProperty('--sc')});if(document.fullscreenElement)document.exitFullscreen();show(cur);var s=slides[pi];if(cur&&s)setTimeout(function(){s.scrollIntoView({block:'start'})},50)}
function full(){if(document.fullscreenElement)document.exitFullscreen();else if(root.requestFullscreen)root.requestFullscreen().catch(function(){})}
$('#presentBtn').onclick=startPresent;$('#pNext').onclick=pNext;$('#pPrev').onclick=pPrev;$('#pExit').onclick=stopPresent;$('#pFull').onclick=full;
window.addEventListener('resize',fitSlide);
document.addEventListener('keydown',function(e){
  if(toc.classList.contains('on')){tocKey(e);return}
  if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&e.key!=='Escape')return;
  var p=body.classList.contains('present');
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='s'||e.key==='S'){e.preventDefault();openToc();return}
  if(e.key==='t'||e.key==='T'){toggleTheme();return}
  if(!p){if(e.key==='p'||e.key==='P')startPresent();else if(e.key==='Escape')pop.classList.remove('on');return}
  if(e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&!e.target.closest('button'))){e.preventDefault();pNext()}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();pPrev()}
  else if(e.key==='Home')pShow(0);else if(e.key==='End')pShow(slides.length-1,true);
  else if(e.key==='f'||e.key==='F')full();else if(e.key==='Escape'){if(pop.classList.contains('on'))pop.classList.remove('on');else stopPresent()}
});
var tx=null;document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
document.addEventListener('touchend',function(e){if(tx==null||!body.classList.contains('present'))return;var d=e.changedTouches[0].clientX-tx;tx=null;if(e.target.closest('input,select,#graph,#toc'))return;if(d<-60)pNext();else if(d>60)pPrev()},{passive:true});

route();
})();
