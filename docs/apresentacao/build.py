"""Monta a apresentação a partir do conteúdo editável.

Fontes:
  conteudo/NN-*.md     seções em Markdown (ver GUIA-EDICAO.md); NN dá a ordem
  conteudo/NN-*.html   seções ainda em HTML (aceitas durante a migração)
  ../proposta/v7.6/referencias.bib  bibliografia da proposta
  temas.json, piloto.json  temas das citações e dados dos gráficos
  modelo/              página, estilo e comportamento (o design)

Saídas:
  apresentacao-fragmento-artefato.html  fragmento (para publicar como artefato)
  ../index.html                         página completa (GitHub Pages)

Uso, na raiz do repositório:  python docs/apresentacao/build.py
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

PASTA = Path(__file__).resolve().parent
BIB = PASTA.parent / "proposta/v7.6/referencias.bib"


class ErroConteudo(Exception):
    """Erro de conteúdo com o arquivo e a linha."""


# ---------------------------------------------------------------- BibTeX

def ler_bib(texto: str) -> list[dict]:
    """Lê entradas @tipo{chave, campo = {valor}, ...}. Mantém a ordem do arquivo."""
    entradas, i = [], 0
    while True:
        m = re.compile(r"@(\w+)\s*\{\s*([^,\s]+)\s*,").search(texto, i)
        if not m:
            return entradas
        e = {"_tipo": m.group(1).lower(), "_chave": m.group(2), "_linha": texto.count("\n", 0, m.start()) + 1}
        i = m.end()
        while True:
            cm = re.compile(r"\s*(\w+)\s*=\s*").match(texto, i)
            if not cm:
                fim = texto.index("}", i)
                i = fim + 1
                break
            i = cm.end()
            if texto[i] == "{":
                prof, j = 0, i
                while True:
                    if texto[j] == "{":
                        prof += 1
                    elif texto[j] == "}":
                        prof -= 1
                        if prof == 0:
                            break
                    j += 1
                valor = texto[i + 1:j]
                i = j + 1
            else:
                vm = re.compile(r'"([^"]*)"|(\w+)').match(texto, i)
                valor = vm.group(1) if vm.group(1) is not None else vm.group(2)
                i = vm.end()
            e[cm.group(1).lower()] = re.sub(r"\s+", " ", valor).strip()
            sm = re.compile(r"\s*,?").match(texto, i)
            i = sm.end()
            if re.compile(r"\s*\}").match(texto, i):
                i = texto.index("}", i) + 1
                break
        entradas.append(e)


def _autores(campo: str) -> list[str]:
    return [a.strip() for a in re.split(r"\s+and\s+(?![^{}]*})", campo) if a.strip()]


def _sem_chaves(s: str) -> str:
    return s.replace("{", "").replace("}", "")


def _sobrenome(autor: str) -> str:
    if autor.startswith("{"):
        return _sem_chaves(autor)
    return autor.split(",")[0].strip()


def _italico(s: str) -> str:
    return re.sub(r"\*(.+?)\*", r"<i>\1</i>", s)


def rotulo(e: dict) -> str:
    if "rotulo" in e:
        return e["rotulo"]
    au = _autores(e.get("author", ""))
    base = e.get("shortauthor") or (
        _sobrenome(au[0]) if len(au) == 1 else
        f"{_sobrenome(au[0])} & {_sobrenome(au[1])}" if len(au) == 2 else
        f"{_sobrenome(au[0])} et al.")
    return f"{base}, {e.get('year', 's.d.')}"


def _autor_apa(nome: str) -> str:
    if "," not in nome:
        return _sem_chaves(nome)
    sobrenome, prenomes = nome.split(",", 1)
    iniciais = " ".join("-".join(p[0] + "." for p in n.split("-") if p) for n in prenomes.split())
    return f"{sobrenome}, {iniciais}"


def apa(e: dict) -> str:
    """Referência em APA 7 (HTML). Cobre artigo e trabalho em anais; o resto usa o campo apa."""
    if "apa" in e:
        return _italico(e["apa"])
    au = [_autor_apa(a) for a in _autores(e.get("author", ""))]
    nomes = au[0] if len(au) == 1 else ", ".join(au[:-1]) + ", & " + au[-1]
    ano = e.get("year", "s.d.")
    titulo = _sem_chaves(e["title"])
    fim_t = "" if titulo[-1] in "?!." else "."
    pag = e.get("pages", "").replace("--", "–")
    if e["_tipo"] == "misc":
        extra = e.get("howpublished", e.get("note", ""))
        return f"{nomes} ({ano}). <i>{titulo}</i>{fim_t}" + (f" {extra}." if extra else "")
    if e["_tipo"] == "techreport":
        return f"{nomes} ({ano}). <i>{titulo}</i> (nº {e['number']}). {e['institution']}."
    if e["_tipo"] == "article":
        if not e.get("volume"):
            return f"{nomes} ({ano}). {titulo}{fim_t} <i>{e['journal']}</i>. {e.get('note', 'Publicação online')}."
        vol = f"<i>{e['journal']}, {e['volume']}</i>"
        if "number" in e:
            vol += f"({e['number']})"
        loc = f"Article {e['eid']}" if "eid" in e else pag
        return f"{nomes} ({ano}). {titulo}{fim_t} {vol}, {loc}."
    if e["_tipo"] == "inproceedings":
        return f"{nomes} ({ano}). {titulo}{fim_t} In <i>{e['booktitle']}</i> (pp. {pag}). {e['publisher']}."
    raise ErroConteudo(f"referencias.bib:{e['_linha']}: tipo @{e['_tipo']} sem campo apa")


ORIGEM = {"literatura": "lit", "norma": "nm", "preprint": "ex"}
ROTULOS = {
    "scr": "BCB · SCR.data", "scrmet": "BCB · Metodologia", "sgs": "BCB · SGS",
    "sidra": "IBGE · SIDRA", "doc3040": "BCB · Doc. 3040", "cmn2021": "CMN, 2021",
    "cpc2019": "CPC, 2019", "bcb2023": "BCB, 2023", "ifrs9": "IASB, 2014",
}


def refs_js(entradas: list[dict]) -> dict:
    out = {}
    # mesmo autor e ano em mais de uma obra: 2026a, 2026b, na ordem do arquivo
    grupos: dict[str, list[dict]] = {}
    for e in entradas:
        if "rotulo" not in e and "year" in e:
            grupos.setdefault(rotulo(e), []).append(e)
    for g in grupos.values():
        if len(g) > 1:
            for letra, e in zip("abcdefghij", g):
                e["rotulo"] = rotulo(e) + letra
    for e in entradas:
        k = e["_chave"]
        if "origem" not in e or e["origem"] not in ORIGEM:
            raise ErroConteudo(f"referencias.bib:{e['_linha']}: {k} sem origem válida (literatura, norma ou preprint)")
        if "temas" not in e:
            raise ErroConteudo(f"referencias.bib:{e['_linha']}: {k} sem temas")
        url = "https://doi.org/" + e["doi"] if "doi" in e else e.get("url")
        if not url:
            raise ErroConteudo(f"referencias.bib:{e['_linha']}: {k} sem doi nem url")
        out[k] = {"s": rotulo(e), "t": ORIGEM[e["origem"]],
                  "th": [t.strip() for t in e["temas"].split(",")], "a": apa(e), "u": url,
                  "year": int(e["year"]) if e.get("year") else None}
    return out


# ---------------------------------------------------------------- Markdown

def _titulo_secoes(nums: list[str]) -> str:
    if len(nums) == 1:
        return f"Proposta v7.6, seção {nums[0]}"
    return "Proposta v7.6, seções " + ", ".join(nums[:-1]) + " e " + nums[-1]


def inline(t: str) -> str:
    """Marcações dentro de uma linha. HTML embutido passa intacto."""
    # citações [@a; @b]
    t = re.sub(r"\[@([\w:-]+(?:\s*;\s*@[\w:-]+)*)\]",
               lambda m: '<cite data-r="' + " ".join(re.findall(r"[\w:-]+", m.group(1))) + '"></cite>', t)
    # marcas da proposta: [§1.1](título próprio) ou [§1.4, §3.1]
    def marca(m):
        texto, titulo = m.group(1), m.group(2)
        if titulo is None:
            titulo = _titulo_secoes(re.findall(r"§\s*([\w.]+)", texto))
        return f'<i class="s" title="{html.escape(titulo, quote=True)}">{texto}</i>'
    t = re.sub(r"\[(§[^\]]*)\](?:\(([^)]*)\))?", marca, t)
    # selos [selo a: texto]
    t = re.sub(r"\[selo\s+(\w)\s*:\s*([^\]]+)\]", r'<span class="tag \1">\2</span>', t)
    # destaque ==texto== ou ==texto=={.o}
    t = re.sub(r"==([^=]+?)==\{\.(\w+)\}", r'<mark class="\2">\1</mark>', t)
    t = re.sub(r"==([^=]+?)==", r"<mark>\1</mark>", t)
    # negrito e itálico
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", t)
    return t


ATTR = re.compile(r"\s*\{([^{}]*)\}\s*$")


def atributos(s: str) -> tuple[str, list[str], dict, bool]:
    """Separa '{+ .classe chave="v"}' do fim de uma linha."""
    classes, extras, passo = [], {}, False
    m = ATTR.search(s)
    if m and re.fullmatch(r'(\s*(\+|\.[\w-]+|#[\w-]+|[\w-]+="[^"]*"))*\s*', m.group(1)):
        for tok in re.findall(r'\+|\.[\w-]+|#[\w-]+|[\w-]+="[^"]*"', m.group(1)):
            if tok == "+":
                passo = True
            elif tok.startswith("."):
                classes.append(tok[1:])
            elif tok.startswith("#"):
                extras["id"] = tok[1:]
            else:
                k, v = tok.split("=", 1)
                extras[k] = v.strip('"')
        s = s[:m.start()]
    return s, classes, extras, passo


def abre(tag: str, classes: list[str], extras: dict, passo: bool) -> str:
    a = f"<{tag}"
    if classes:
        a += f' class="{" ".join(classes)}"'
    if passo:
        a += " data-step"
    for k, v in extras.items():
        a += f' {k}="{html.escape(v, quote=True)}"'
    return a + ">"


CONTEINERES = {"caixa": "box", "porque": "why", "limite": "limit", "grupo": None,
               "colunas": "g{n}", "nota": "small muted", "tabela": "tw", "conferir": "chk"}

BLOCO_HTML = re.compile(r"^\s*(<!--|</?(div|svg|table|section|article|ul|ol|p|blockquote|figure|details|h\d|canvas|"
                        r"label|output|select|button|input|nav|hr|img|pre|dl|form|aside)\b)", re.I)


# ---------------------------------------------------------------- YAML dos componentes

def _escalar(v: str):
    v = v.strip()
    if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'":
        return v[1:-1]
    if v.startswith("[") and v.endswith("]"):
        dentro = v[1:-1].strip()
        return [_escalar(x) for x in dentro.split(",")] if dentro else []
    if re.fullmatch(r"-?\d+", v):
        return int(v)
    if re.fullmatch(r"-?\d+\.\d+", v):
        return float(v)
    if v in ("sim", "true"):
        return True
    if v in ("não", "nao", "false"):
        return False
    return v


def ler_yaml(linhas: list[tuple[int, str]], erro):
    """Subconjunto de YAML: listas com '-', campos 'chave: valor', textos em várias linhas com 'chave: |',
    listas curtas '[a, b]', números e sim/não. Comentários só em linha própria, começando com '#'."""
    ls = [(n, l.rstrip()) for n, l in linhas]
    pos = 0

    def vazia(l):
        return not l.strip() or l.strip().startswith("#")

    def ind(l):
        return len(l) - len(l.lstrip(" "))

    def pula():
        nonlocal pos
        while pos < len(ls) and vazia(ls[pos][1]):
            pos += 1

    def valor(i):
        pula()
        if pos >= len(ls):
            return None
        n, l = ls[pos]
        if l.strip().startswith("-"):
            return lista(ind(l))
        return mapa(ind(l))

    def lista(i):
        nonlocal pos
        out = []
        while True:
            pula()
            if pos >= len(ls):
                return out
            n, l = ls[pos]
            if ind(l) < i or (ind(l) == i and not l.strip().startswith("-")):
                return out  # fim da lista; o campo seguinte pertence ao nível de cima
            if ind(l) > i:
                erro(n, "linha fora do alinhamento da lista")
            resto = l.strip()[1:].strip()
            if not resto:
                pos += 1
                out.append(valor(i + 1))
            elif re.match(r"^[\w-]+\s*:(\s|$)", resto):
                ls[pos] = (n, " " * (i + 2) + resto)
                out.append(mapa(i + 2))
            else:
                out.append(_escalar(resto))
                pos += 1

    def mapa(i):
        nonlocal pos
        out = {}
        while True:
            pula()
            if pos >= len(ls):
                return out
            n, l = ls[pos]
            if ind(l) < i:
                return out
            if ind(l) > i:
                erro(n, "linha fora do alinhamento dos campos")
            m = re.match(r"^([\w-]+)\s*:\s*(.*)$", l.strip())
            if not m:
                erro(n, "esperava 'campo: valor'")
            k, v = m.groups()
            if k in out:
                erro(n, f"campo '{k}' repetido")
            pos += 1
            if v in ("|", ">"):
                bloco = []
                while pos < len(ls) and (not ls[pos][1].strip() or ind(ls[pos][1]) > i):
                    bloco.append(ls[pos][1])
                    pos += 1
                cheias = [x for x in bloco if x.strip()]
                corte = min((ind(x) for x in cheias), default=0)
                out[k] = "\n".join(x[corte:] for x in bloco).strip("\n")
            elif v:
                out[k] = _escalar(v)
            else:
                pula()
                if pos < len(ls) and (ind(ls[pos][1]) > i or (ind(ls[pos][1]) == i and ls[pos][1].strip().startswith("-"))):
                    out[k] = valor(i)
                else:
                    out[k] = None
    pula()
    if pos >= len(ls):
        return {}
    r = valor(0)
    pula()
    if pos < len(ls):
        erro(ls[pos][0], "linha fora do alinhamento")
    return r


# ---------------------------------------------------------------- componentes
# Cada componente: o Markdown traz textos e dados; modelo/componentes/NOME.html traz a marcação;
# modelo/app.js lê os dados em DADOS.NOME e desenha.

def _exige(conv, n, d: dict, campos: list[str], onde: str):
    if not isinstance(d, dict):
        conv.erro(n, f"{onde}: esperava campos 'chave: valor'")
    for c in campos:
        if d.get(c) in (None, ""):
            conv.erro(n, f"{onde}: falta o campo '{c}'")


def _itens(conv, n, d: dict, campos: list[str], nome: str, qtd: int | None = None) -> list[dict]:
    itens = d.get("itens")
    if not isinstance(itens, list) or not itens:
        conv.erro(n, f"componente {nome}: falta a lista de itens")
    if qtd is not None and len(itens) != qtd:
        conv.erro(n, f"componente {nome}: são {qtd} itens, porque o desenho de cada um está no código; vieram {len(itens)}")
    for k, it in enumerate(itens, 1):
        _exige(conv, n, it, campos, f"componente {nome}, item {k}")
    return itens


def _in(s) -> str:
    return inline(re.sub(r"\s+", " ", str(s).strip()))


def _comp_objetivos(conv, n, d):
    its = _itens(conv, n, d, ["rotulo", "texto"], "objetivos")
    return {"itens": [{"l": _in(i["rotulo"]), "h": _in(i["texto"])} for i in its], "marca": _in(d.get("marca", ""))}


def _comp_ademp(conv, n, d):
    its = _itens(conv, n, d, ["letra", "nome", "titulo", "texto"], "ademp")
    return {"itens": [{"l": f"<b>{_in(i['letra'])}</b><span>{_in(i['nome'])}</span>",
                       "h": f"<h4>{_in(i['titulo'])}</h4>" + conv.texto(n, i["texto"])} for i in its],
            "fonte": _in(d.get("fonte", ""))}


def _comp_hipoteses(conv, n, d):
    its = _itens(conv, n, d, ["rotulo", "titulo", "texto"], "hipoteses")
    return {"itens": [{"l": _in(i["rotulo"]), "h": f"<h4>{_in(i['titulo'])}</h4>" + conv.texto(n, i["texto"])} for i in its],
            "marca": _in(d.get("marca", ""))}


def _comp_heterogeneidades(conv, n, d):
    its = _itens(conv, n, d, ["titulo", "termo", "texto"], "heterogeneidades", 3)
    return {"itens": [{"t": _in(i["titulo"]), "tg": _in(i["termo"]), "d": _in(i["texto"])} for i in its]}


def _comp_dgp(conv, n, d):
    its = _itens(conv, n, d, ["rotulo", "papel", "titulo", "texto"], "dgp", 5)
    return {"itens": [{"l": _in(i["rotulo"]), "tg": _in(i["papel"]),
                       "h": f"<h4>{_in(i['titulo'])}</h4>" + conv.texto(n, i["texto"])} for i in its]}


def _comp_entidades(conv, n, d):
    its = _itens(conv, n, d, ["nome", "grao", "descricao"], "entidades")
    return {"itens": [[_in(i["nome"]), _in(i["grao"]), _in(i["descricao"]), bool(i.get("trancada"))] for i in its]}


def _comp_regimes(conv, n, d):
    its = _itens(conv, n, d, ["codigo", "nome", "descricao", "zero_evento", "por_que"], "regimes")
    for i in its:
        if str(i["codigo"]) not in ("R0", "RB", "RB2", "R1", "R2", "R3", "R4", "R5"):
            conv.erro(n, f"componente regimes: código '{i['codigo']}' sem desenho no diagrama")
    return {"itens": [{"l": str(i["codigo"]), "n": _in(i["nome"]), "d": _in(i["descricao"]), "z": _in(i["zero_evento"]),
                       "w": _in(i["por_que"])} for i in its], "marca": _in(d.get("marca", ""))}


def _comp_cronograma(conv, n, d):
    its = _itens(conv, n, d, ["de", "ate", "tarefa"], "cronograma")
    for i in its:
        if not (isinstance(i["de"], int) and isinstance(i["ate"], int) and 1 <= i["de"] <= i["ate"] <= 12):
            conv.erro(n, f"componente cronograma: '{i['tarefa']}' precisa de meses de 1 a 12, com de ≤ ate")
    return {"itens": [[i["de"], i["ate"], _in(i["tarefa"])] for i in its]}


COMPONENTES = {"objetivos": _comp_objetivos, "ademp": _comp_ademp, "hipoteses": _comp_hipoteses,
               "heterogeneidades": _comp_heterogeneidades, "dgp": _comp_dgp, "entidades": _comp_entidades,
               "regimes": _comp_regimes, "cronograma": _comp_cronograma}


class Conversor:
    def __init__(self, arquivo: str, dados: dict | None = None):
        self.arq = arquivo
        self.dados = {} if dados is None else dados

    def texto(self, n: int, s: str) -> str:
        """Texto de um campo de componente, em Markdown com parágrafos."""
        return self.blocos([(n, l) for l in str(s).split("\n")])

    def componente(self, n: int, nome: str, corpo: list[tuple[int, str]]) -> str:
        if nome not in COMPONENTES:
            self.erro(n, f"componente desconhecido '{nome}' (use: {', '.join(COMPONENTES)})")
        if nome in self.dados:
            self.erro(n, f"componente '{nome}' usado duas vezes")
        d = ler_yaml(corpo, self.erro)
        if isinstance(d, list):
            d = {"itens": d}
        self.dados[nome] = COMPONENTES[nome](self, n, d)
        return (PASTA / "modelo" / "componentes" / f"{nome}.html").read_text(encoding="utf-8").strip("\n")

    def erro(self, n: int, msg: str):
        raise ErroConteudo(f"{self.arq}:{n}: {msg}")

    # blocos de um trecho (lista de (nº da linha, texto))
    def blocos(self, linhas: list[tuple[int, str]], ctx: str = "") -> str:
        out, i = [], 0
        primeiro = True
        while i < len(linhas):
            n, l = linhas[i]
            s = l.strip()
            if not s:
                i += 1
                continue
            if s.startswith("```"):
                m = re.fullmatch(r"```\s*componente\s+([\w-]+)\s*", s)
                if not m:
                    self.erro(n, "bloco ``` sem 'componente NOME'")
                j = i + 1
                while j < len(linhas) and linhas[j][1].strip() != "```":
                    j += 1
                if j == len(linhas):
                    self.erro(n, "bloco ```componente sem o ``` de fechamento")
                out.append(self.componente(n, m.group(1), linhas[i + 1:j]))
                i = j + 1
                primeiro = False
                continue
            if s.startswith(":::"):
                prof, j = 1, i + 1
                while j < len(linhas):
                    t = linhas[j][1].strip()
                    if t == ":::":
                        prof -= 1
                        if prof == 0:
                            break
                    elif t.startswith(":::") and len(t) > 3:
                        prof += 1
                    j += 1
                if j == len(linhas):
                    self.erro(n, "contêiner ':::' sem fechamento")
                out.append(self.conteiner(n, s[3:].strip(), linhas[i + 1:j]))
                i = j + 1
            elif BLOCO_HTML.match(l):
                j = i
                while j < len(linhas) and linhas[j][1].strip():
                    j += 1
                out.append("\n".join(x for _, x in linhas[i:j]))
                i = j
            elif s.startswith("####"):
                out.append(f"<h4>{inline(s[4:].strip())}</h4>")
                i += 1
            elif s.startswith(">"):
                j, partes = i, []
                while j < len(linhas) and linhas[j][1].strip().startswith(">"):
                    partes.append(linhas[j][1].strip()[1:].strip())
                    j += 1
                txt, cl, ex, ps = atributos(" ".join(partes))
                out.append(abre("blockquote", cl, ex, ps) + inline(txt) + "</blockquote>")
                i = j
            elif s.startswith("|"):
                j = i
                while j < len(linhas) and linhas[j][1].strip().startswith("|"):
                    j += 1
                out.append(self.tabela(n, [x for _, x in linhas[i:j]]))
                i = j
            elif re.match(r"^([-*]|\d+\.)\s", s):
                ordenada = bool(re.match(r"^\d+\.", s))
                j, itens = i, []
                while j < len(linhas) and linhas[j][1].strip():
                    t = linhas[j][1].strip()
                    if re.match(r"^([-*]|\d+\.)\s", t):
                        itens.append(re.sub(r"^([-*]|\d+\.)\s+", "", t))
                    else:
                        itens[-1] += " " + t
                    j += 1
                tag = "ol" if ordenada else "ul"
                lis = ""
                for x in itens:
                    x, _, _, ps = atributos(x)  # item que entra com um clique: - texto {+}
                    lis += ("<li data-step>" if ps else "<li>") + inline(x) + "</li>"
                out.append(f"<{tag}>{lis}</{tag}>")
                i = j
            elif re.fullmatch(r"\[selo\s+\w\s*:[^\]]+\]", s) or (ctx == "porque" and primeiro and re.fullmatch(r"\*\*[^*]+\*\*", s)):
                # linha de selo, ou título do quadro "Por que": fica fora do parágrafo
                out.append(inline(s) if s.startswith("[") else f'<b class="t">{inline(s[2:-2])}</b>')
                i += 1
            else:
                j, partes = i, []
                while j < len(linhas) and linhas[j][1].strip() and not re.match(r"^(:::|```|####|>|\||[-*]\s|\d+\.\s)", linhas[j][1].strip()):
                    partes.append(linhas[j][1].strip())
                    j += 1
                txt, cl, ex, ps = atributos(" ".join(partes))
                if ctx == "porque" and primeiro and re.fullmatch(r"\*\*[^*]+\*\*", txt):
                    out.append(f'<b class="t">{inline(txt[2:-2])}</b>')
                elif re.fullmatch(r"\[selo\s+\w\s*:[^\]]+\]", txt) and not (cl or ex or ps):
                    out.append(inline(txt))
                else:
                    out.append(abre("p", cl, ex, ps) + inline(txt) + "</p>")
                i = j
            primeiro = False
        return "".join(out)

    def conteiner(self, n: int, cab: str, corpo: list[tuple[int, str]]) -> str:
        cab, cl, ex, ps = atributos(cab)
        partes = cab.split()
        if not partes:
            self.erro(n, "contêiner sem nome")
        nome, args = partes[0], partes[1:]
        if args and args[-1] == "+":
            ps, args = True, args[:-1]
        if nome not in CONTEINERES:
            self.erro(n, f"contêiner desconhecido '{nome}' (use: {', '.join(CONTEINERES)})")
        base = CONTEINERES[nome]
        if nome == "colunas":
            if not args or args[0] not in "234":
                self.erro(n, "colunas pede 2, 3 ou 4")
            base = f"g{args[0]}"
        if nome == "tabela":  # a tabela já sai com o invólucro .tw; atributos vão para o <table>
            return self.blocos(corpo, nome).replace("<table>", abre("table", cl, ex, False), 1)
        if nome == "conferir":  # lista com caixas de marcar
            h = self.blocos(corpo, nome)
            if not h.startswith("<ul>"):
                self.erro(n, "conferir espera uma lista com '-'")
            return h.replace("<ul>", abre("ul", ["chk"] + cl, ex, ps), 1)
        classes = ([base] if base else []) + cl
        return abre("div", classes, ex, ps) + self.blocos(corpo, nome) + "</div>"

    def tabela(self, n: int, linhas: list[str]) -> str:
        def celulas(l):
            l = l.strip().strip("|")
            return [c.strip() for c in l.split("|")]
        if len(linhas) < 2 or not re.fullmatch(r"\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?", linhas[1].strip()):
            self.erro(n, "tabela sem a linha de separação |---|")
        cab = celulas(linhas[0])
        h = "<thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in cab) + "</tr></thead>"
        corpo = ""
        for l in linhas[2:]:
            passo = bool(re.search(r"\|\s*\{\+\}\s*$", l))  # linha que entra com um clique: | ... | {+}
            if passo:
                l = re.sub(r"\{\+\}\s*$", "", l)
            corpo += ("<tr data-step>" if passo else "<tr>") + "".join(f"<td>{inline(c)}</td>" for c in celulas(l)) + "</tr>"
        return f'<div class="tw"><table>{h}<tbody>{corpo}</tbody></table></div>'


def frente(texto: str, arq: str) -> tuple[dict, list[tuple[int, str]]]:
    linhas = texto.split("\n")
    if linhas[0].strip() != "---":
        raise ErroConteudo(f"{arq}:1: o arquivo deve começar com o cabeçalho --- (titulo, descricao, icone)")
    fim = linhas.index("---", 1)
    meta = {}
    for k, l in enumerate(linhas[1:fim], 2):
        if l.strip():
            if ":" not in l:
                raise ErroConteudo(f"{arq}:{k}: linha do cabeçalho sem 'campo: valor'")
            c, v = l.split(":", 1)
            meta[c.strip()] = v.strip()
    if meta.get("tipo") != "capa":
        for c in ("titulo", "descricao", "icone"):
            if c not in meta:
                raise ErroConteudo(f"{arq}:1: cabeçalho sem '{c}'")
    return meta, [(k, l) for k, l in enumerate(linhas[fim + 1:], fim + 2)]


def capa_md(linhas: list[tuple[int, str]], arq: str) -> str:
    """A capa: campos em YAML depois do cabeçalho, preenchendo modelo/componentes/capa.html."""
    conv = Conversor(arq)
    d = ler_yaml(linhas, conv.erro)
    n = linhas[0][0] if linhas else 1
    _exige(conv, n, d, ["selo", "titulo", "subtitulo", "botao_explorar", "botao_completo", "orbita_interna",
                        "orbita_externa", "numeros", "aviso", "rodape_esquerda", "rodape_direita"], "capa")
    quentes = d.get("destaques") or []

    def orbita(itens, a0, raio):
        if not isinstance(itens, list) or not itens:
            conv.erro(n, "capa: as órbitas são listas, como [PD 12m, Calibração, ECL]")
        passo = 360 / len(itens)
        return "".join(f'<div class="sat{" hot" if str(t) in quentes else ""}" style="--a:{a0 + k * passo:g}deg;--d:{raio}cqw">'
                       f"<span>{_in(t)}</span></div>" for k, t in enumerate(itens))
    nums = d["numeros"]
    if not isinstance(nums, list):
        conv.erro(n, "capa: 'numeros' é uma lista de itens com valor e texto")
    for k, it in enumerate(nums, 1):
        _exige(conv, n, it, ["valor", "texto"], f"capa, número {k}")
    campos = {
        "selo": _in(d["selo"]),
        "titulo": re.sub(r"<i>(.*?)</i>", r'<em class="a">\1</em>', _in(d["titulo"])),
        "subtitulo": _in(d["subtitulo"]), "botao_explorar": _in(d["botao_explorar"]),
        "botao_completo": _in(d["botao_completo"]),
        "orbita_interna": orbita(d["orbita_interna"], 10, 25), "orbita_externa": orbita(d["orbita_externa"], 40, 44),
        "numeros": "".join(f'\n      <div class="stat"><b>{_in(it["valor"])}</b><span>{_in(it["texto"])}</span></div>' for it in nums) + "\n    ",
        "aviso": _in(d["aviso"]), "rodape_esquerda": _in(d["rodape_esquerda"]), "rodape_direita": _in(d["rodape_direita"]),
    }
    modelo = (PASTA / "modelo" / "componentes" / "capa.html").read_text(encoding="utf-8")
    for k, v in campos.items():
        modelo = modelo.replace("{{" + k + "}}", v)
    return "<!-- ================= VISÃO GERAL ================= -->\n" + modelo + "\n"


def secao_md(texto: str, arq: str, numero: int, dados: dict | None = None) -> str:
    meta, linhas = frente(texto, arq)
    if meta.get("tipo") == "capa":
        return capa_md(linhas, arq)
    conv = Conversor(arq, dados)
    # blocos: cada '## ' abre um slide
    slides, atual = [], None
    for n, l in linhas:
        if l.startswith("## "):
            atual = [n, l[3:].strip(), []]
            slides.append(atual)
        elif atual is None:
            if l.strip():
                raise ErroConteudo(f"{arq}:{n}: texto antes do primeiro bloco '## '")
        else:
            atual[2].append((n, l))
    if not slides:
        raise ErroConteudo(f"{arq}: nenhum bloco '## '")
    vistos = set()
    corpo = []
    essenciais = 0
    for n, nome, ls in slides:
        nome = re.sub(r"\{\s*largo\s*", "{.largo ", nome).replace("{.largo }", "{.largo}")
        nome, cl, ex, ps = atributos(nome)
        essenciais += int("essencial" in cl)
        if nome in vistos:
            raise ErroConteudo(f"{arq}:{n}: bloco '{nome}' repetido")
        vistos.add(nome)
        classes = ["slide"] + (["wide"] if "largo" in cl else []) + [c for c in cl if c != "largo"]
        ex = {"data-t": nome, **ex}
        tit = nome
        resto = ls
        prim = next(((k, x) for k, x in enumerate(ls) if x[1].strip()), None)
        if prim and prim[1][1].startswith("### "):
            tit = prim[1][1][4:].strip()
            resto = ls[prim[0] + 1:]
        corpo.append("  " + abre("article", classes, ex, False) + f"\n    <h3>{inline(tit)}</h3>\n    "
                     + conv.blocos(resto) + "\n  </article>\n")
    if not essenciais:
        raise ErroConteudo(f"{arq}: falta um bloco comum aos dois percursos com {{.essencial}}")
    a = (f'<!-- ================= {numero} ================= -->\n'
         f'<section class="view" data-title="{html.escape(meta["titulo"], quote=True)}" '
         f'data-desc="{html.escape(meta["descricao"], quote=True)}" data-ic="{meta["icone"]}">\n')
    return a + "\n".join(corpo) + "</section>\n\n"


# ---------------------------------------------------------------- montagem

def montar() -> tuple[str, list[str]]:
    avisos = []
    entradas = ler_bib(BIB.read_text(encoding="utf-8"))
    temas = json.loads((PASTA / "temas.json").read_text(encoding="utf-8"))
    usadas = []
    for e in entradas:
        chave = e["_chave"]
        if chave not in temas:
            continue
        e["temas"] = ", ".join(temas[chave])
        e["origem"] = ("preprint" if e.get("howpublished") else
                       "norma" if e["_tipo"] == "misc" else "literatura")
        if chave in ROTULOS:
            e["rotulo"] = ROTULOS[chave]
        usadas.append(e)
    refs = refs_js(usadas)
    if set(temas) != set(refs):
        raise ErroConteudo(f"Obras sem entrada na bibliografia: {sorted(set(temas) - set(refs))}")
    secoes, dados = [], {}
    arquivos = sorted(p for p in (PASTA / "conteudo").iterdir() if re.match(r"\d\d-.*\.(md|html)$", p.name))
    numeros = [p.name[:2] for p in arquivos]
    if len(set(numeros)) != len(numeros):
        raise ErroConteudo("conteudo/: dois arquivos com o mesmo número")
    for p in arquivos:
        rel = f"conteudo/{p.name}"
        txt = p.read_text(encoding="utf-8")
        secoes.append(secao_md(txt, rel, int(p.name[:2]), dados) if p.suffix == ".md" else txt)
    corpo = "".join(secoes)
    faltam = [c for c in COMPONENTES if c not in dados]
    if faltam:
        raise ErroConteudo("componentes que o código espera e não estão no conteúdo: " + ", ".join(faltam))
    piloto = json.loads((PASTA / "piloto.json").read_text(encoding="utf-8"))
    if len(piloto) != 32 or any(len(blocos) != 16 for blocos in piloto.values()):
        raise ErroConteudo("piloto.json: esperadas 32 combinações com 16 blocos cada")
    dados["piloto"] = piloto
    dados_js = json.dumps(dados, ensure_ascii=False)
    citadas = set()
    for m in re.finditer(r'data-r=\\?"([^"\\]*)\\?"', corpo + dados_js):
        for k in m.group(1).split():
            if k not in refs:
                raise ErroConteudo(f"citação [@{k}] sem entrada em referencias.bib")
            citadas.add(k)
    for k in refs:
        if k not in citadas:
            avisos.append(f"aviso: {k} está no referencias.bib mas não é citada")
    m = PASTA / "modelo"
    app = ((m / "app.js").read_text(encoding="utf-8").replace("{{refs}}", json.dumps(refs, ensure_ascii=False))
           .replace("{{dados}}", dados_js.replace("</", "<\\/")))
    pagina = (m / "pagina.html").read_text(encoding="utf-8")
    pagina = (pagina.replace("{{estilo}}", (m / "estilo.css").read_text(encoding="utf-8"))
                    .replace("{{secoes}}", corpo).replace("{{app}}", app))
    return pagina, avisos


def documento(fragmento: str) -> str:
    fim = fragmento.index("</style>") + len("</style>")
    return ('<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            + fragmento[:fim] + "\n</head>\n<body>" + fragmento[fim:] + "\n</body>\n</html>\n")


def build(saida: Path | None = None) -> Path:
    fragmento, avisos = montar()
    for a in avisos:
        print(a)
    (PASTA / "apresentacao-fragmento-artefato.html").write_text(fragmento, encoding="utf-8", newline="\n")
    saida = saida or PASTA.parent / "index.html"
    saida.write_text(documento(fragmento), encoding="utf-8", newline="\n")
    return saida


if __name__ == "__main__":
    try:
        print(f"built {build(Path(sys.argv[1]) if len(sys.argv) > 1 else None)}")
    except ErroConteudo as e:
        print(f"erro: {e}", file=sys.stderr)
        sys.exit(1)
