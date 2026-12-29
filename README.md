# Transferência de aprendizado e perda esperada de crédito

Pesquisa de mestrado em Controladoria e Contabilidade da UFRGS. Quando uma instituição começa a conceder crédito, em que condições a experiência de outra carteira ajuda a estimar a inadimplência? A pesquisa também investiga se uma previsão mais precisa por contrato reduz o erro da perda estimada em reais.

**Para começar** · [Proposta vigente v7.6.2](docs/proposta/v7.6.2/proposta.pdf) · [Versão para orientação](docs/proposta/v7.6.2/proposta-para-orientacao.pdf) · [Apresentação interativa (v7.6)](https://arthur0311.github.io/dissertacao-ecl-ml/) · [Relatório de investigação](docs/investigacao/v7.6/relatorio.pdf)

## Etapas da pesquisa

| Etapa | Onde começar |
| --- | --- |
| [01 · Pesquisa bibliográfica](01-pesquisa-bibliografica/) | [Buscas na Web of Science](01-pesquisa-bibliografica/protocolo/registro-buscas.md), [triagem](01-pesquisa-bibliografica/processed/triagem_estudos.xlsx) e [matriz de extração](01-pesquisa-bibliografica/analysis/matriz-extracao.xlsx) |
| [02 · Elaboração da proposta](02-elaboracao-proposta/) | Questão de pesquisa, referências, notas normativas, pareceres e versões anteriores |
| [03 · Dados e calibração](03-dados-e-calibracao/) | Fontes, dicionário de dados e limites do uso de estatísticas agregadas |
| [04 · Experimentos](04-experimentos/) | Protocolos, configurações, código Python e testes do protótipo |
| [05 · Qualificação](05-qualificacao/) | [Projeto em LaTeX](05-qualificacao/main.tex) e seções para a banca |
| [06 · Dissertação](06-dissertacao/) | [Texto final em elaboração](06-dissertacao/main.tex), capítulos, tabelas e figuras |

Os números orientam a leitura. A revisão da literatura e a análise dos dados podem levar a mudanças na proposta. O [histórico](99-historico/) registra decisões anteriores. Para interpretar os pilotos, consulte o relatório publicado. Os protocolos v3 a v5 documentam fases anteriores da pesquisa.

## Como trabalhar no repositório

Guarde os arquivos de trabalho na etapa correspondente. O [modelo LaTeX](latex/) atende aos dois textos acadêmicos. A pasta [docs](docs/) mantém os endereços de publicação do GitHub Pages. Para atualizar o site, consulte o [guia de edição](docs/apresentacao/GUIA-EDICAO.md).

Com Python 3.11 ou posterior, crie e ative um ambiente virtual e execute na raiz do repositório

```sh
python -m pip install -e ".[dev]"
python -m pytest
python docs/apresentacao/build.py
```

Dados de instituições, exportações bibliográficas com resumos e resultados intermediários permanecem locais. Antes de publicar, confira os arquivos selecionados com `git status`.

Código sob [MIT](LICENSE). Textos e apresentação sob [CC BY 4.0](docs/LICENSE-CC-BY-4.0.md). Dados de terceiros têm condições próprias de uso. Consulte os [metadados de citação](CITATION.cff) e o [registro de alterações](CHANGELOG.md).
