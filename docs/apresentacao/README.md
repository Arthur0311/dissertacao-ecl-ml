# Apresentação da proposta v5

A apresentação corrente é [../index.html](../index.html). Expõe a [proposta v5](../proposta/proposta-dissertacao-v5-2026-11-14.md), sem resultados. Tem 12 seções e 51 blocos, contando a capa e as aberturas de seção.

## Como usar

- **Modo documento.** A página inicial lista as seções em cartões. Cada seção abre como página de leitura, com navegação para a anterior e a próxima.
- **Modo apresentação.** Botão Apresentar ou tecla `P`. Setas, espaço ou toque lateral avançam; os itens de cada slide entram um a um. `F` alterna tela cheia, `T` alterna o tema, `Esc` sai.
- **Sumário.** Botão Sumário na barra superior, ícone de lista na barra da apresentação (ou clique no nome do bloco atual) e tecla `S`. Lista as 12 seções e os 51 blocos, marca onde a pessoa está, filtra por texto e leva direto ao bloco escolhido, nos dois modos. Setas percorrem a lista, `Enter` vai e `Esc` fecha.
- **Citações.** Cada chave de citação abre a referência completa e leva ao grafo. As marcas `§` indicam a seção da proposta v5 que sustenta a afirmação.
- **Grafo de referências.** Último bloco. Nós arrastáveis, busca, detalhe com a lista de blocos em que cada obra é citada e alternância para a lista em APA. Navegação: arrastar o fundo move o grafo, `Ctrl` + roda (ou pinça) amplia, os botões `+`, `−` e enquadrar ficam no canto, passar o mouse realça a vizinhança e o duplo clique aproxima o nó e seus vizinhos. Dois arranjos: **Por tema** (forças) e **Por ano** (uma faixa por tema, uma coluna por ano). **Linha do tempo:** o botão anima o grafo na ordem de publicação, ano a ano, com o ano corrente ao fundo e as obras que entram; o controle deslizante mostra o grafo até qualquer ano. A animação roda sozinha na primeira vez que o bloco aparece, exceto com movimento reduzido no sistema. O ano vem da chave da citação; obras sem data entram por último.

## Regras de conteúdo

1. Toda afirmação traz uma citação ou a seção da proposta v5 de onde vem.
2. Toda escolha metodológica tem um quadro "Por que", com a justificativa e a fonte. O quadro-resumo está na seção 12.
3. As referências com borda tracejada são **apoio metodológico acrescentado na apresentação**. Não constam na lista da proposta v5 e devem ser confirmadas na mini revisão antes de entrarem no texto da dissertação. Os metadados das que têm DOI foram conferidos no Crossref em 15/11/2026.
4. Os componentes interativos são ilustrações matemáticas ou aritméticas, identificadas como tais. O "laboratório de brinquedo" executa um Monte Carlo no navegador com DGP logístico e parâmetros arbitrários; não é o simulador da dissertação e não antecipa resultados.

## Fonte e construção

O conteúdo fica fora do código, em arquivos editáveis:

- `conteudo/NN-nome.md`: o texto de cada seção, em Markdown. As seções ainda não migradas estão em `conteudo/NN-nome.html`.
- `../../referencias.bib`: as obras citadas, na raiz do repositório.
- `modelo/`: o design (`pagina.html`, `estilo.css`, `app.js`).

A sintaxe está no [guia de edição](GUIA-EDICAO.md) e o plano da migração em [plano-sistema-edicao.md](plano-sistema-edicao.md).

Na raiz do repositório:

```powershell
python docs/apresentacao/build.py
```

O build gera `docs/index.html` e `apresentacao-fragmento-artefato.html` (o mesmo conteúdo sem o esqueleto do documento, para publicar como artefato). Os dois são saídas: editar a fonte e reconstruir. O `build.sh` antigo ainda monta só a partir do fragmento e deve ser trocado por uma chamada ao `build.py`.

## Versões anteriores

As apresentações da v3 e da v4 estão no histórico do Git (ver [acervo histórico](../historico/README.md)). A [apresentação da v2](../historico/2026-11-06-v2/docs/index.html) foi preservada em cópia integral. Todas contêm formulações superadas.
