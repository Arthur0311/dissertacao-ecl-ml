# Apresentação da proposta de dissertação v7.6

A [página](../index.html) apresenta a [proposta](../proposta/v7.6/proposta.pdf) para discussão com a orientação. O [relatório](../investigacao/v7.6/relatorio.pdf) documenta os ensaios exploratórios. A [versão vigente v7.6.2](../proposta/v7.6.2/proposta.pdf) também está disponível na capa e na seção 11. As remissões às seções da proposta nesta apresentação continuam vinculadas à v7.6.

## Como usar

O botão **Conhecer a proposta** abre a primeira seção. Os exemplos, métodos e resultados formam uma sequência única. Os detalhes de cálculo podem ser abertos no próprio texto. A [demonstração do piloto](../index.html#/secao/8) permite comparar os cenários com os demais controles fixos.

- **Modo documento.** A página inicial lista as seções em cartões. Cada seção abre como página de leitura, com navegação para a anterior e a próxima.
- **Modo apresentação.** Botão Apresentar ou tecla `P`. Setas, espaço ou toque lateral avançam; os itens de cada slide entram um a um. `F` alterna tela cheia, `T` alterna o tema, `Esc` sai.
- **Sumário.** Botão Sumário na barra superior, ícone de lista na barra da apresentação (ou clique no nome do bloco atual) e tecla `S`. Lista as 12 seções e seus blocos, marca onde a pessoa está, filtra por texto e leva direto ao bloco escolhido, nos dois modos. Setas percorrem a lista, `Enter` vai e `Esc` fecha.
- **Citações.** Cada chave de citação abre a referência completa e leva ao grafo. As marcas `§` indicam a seção da proposta v7.6 que sustenta a afirmação.
- **Grafo de referências.** Último bloco. Nós arrastáveis, busca, detalhe com a lista de blocos em que cada obra é citada e alternância para a lista em APA. Navegação: arrastar o fundo move o grafo, `Ctrl` + roda (ou pinça) amplia, os botões `+`, `−` e enquadrar ficam no canto, passar o mouse realça a vizinhança e o duplo clique aproxima o nó e seus vizinhos. Dois arranjos: **Por tema** (forças) e **Por ano** (uma faixa por tema, uma coluna por ano). **Linha do tempo:** o botão anima o grafo na ordem de publicação, ano a ano, com o ano corrente ao fundo e as obras que entram; o controle deslizante mostra o grafo até qualquer ano. A animação roda sozinha na primeira vez que o bloco aparece, exceto com movimento reduzido no sistema. As obras sem data entram por último.

## Resultados do piloto

A seção 8 usa dados da avaliação do segundo piloto, sem registros individuais. O painel resume 128 blocos em quatro tamanhos positivos de histórico, com as mesmas carteiras para ambos os algoritmos. Os filtros geram 64 recortes. O histórico vazio fica fora do painel porque o ajuste local é inviável.

A média de eventos usa as 16 tentativas de cada condição. Para as barras e os pontos, entram apenas os blocos em que o ajuste local e a recalibração produziram previsões. As barras mostram cinco estratégias em comum. Os pontos mostram R4 menos R1. Para cada método, a perda da previsão com risco conhecido foi subtraída da perda esperada. Essa parcela comum se cancela na diferença.

## Edição e publicação

- `conteudo/` contém a capa e uma seção por arquivo Markdown.
- `modelo/` reúne a página, o estilo e as interações.
- `temas.json` associa os 44 identificadores de obras às áreas do grafo. A bibliografia vem de `../proposta/v7.6/referencias.bib`.
- `piloto.json` contém os excessos de perda em milésimos, com valores ausentes para ajustes inviáveis. A letra inicial das chaves lR e bR identifica a logística e o boosting. R0 é a referência comum.
- O [guia de edição](GUIA-EDICAO.md) detalha a sintaxe dos componentes.

Para reconstruir a página na raiz do repositório, execute `python docs/apresentacao/build.py`. A construção usa a biblioteca padrão do Python. Ela gera `docs/index.html` e `docs/apresentacao/apresentacao-fragmento-artefato.html`. Os dados ficam incorporados no HTML. Para abrir os links localmente, mantenha os PDFs nos caminhos relativos da pasta `docs`.

A atualização dos dados é uma etapa separada. Com o arquivo `04-experimentos/execucoes/piloto-v73/resultados/avaliacao/replicacoes.csv` do pacote de reprodução na raiz, execute `python docs/apresentacao/ferramentas/extrair_piloto.py` e reconstrua o HTML. Os demais ensaios e o protocolo de confirmação estão descritos no relatório.

## Versões anteriores

As apresentações da v3, da v4 e da v5 estão no histórico do Git (ver [acervo histórico](../../99-historico/README.md)). A [apresentação da v2](../../99-historico/2026-11-06-v2/docs/index.html) foi preservada em cópia integral. Todas contêm formulações superadas.
