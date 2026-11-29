"""Compara o que os componentes desenham em duas versões da página.

Clica em cada aba e guarda o painel; guarda também a capa, as grades preenchidas pelo código
e o cronograma. Uso (com o .venv do projeto):
  python docs/apresentacao/ferramentas/comparar_componentes.py ANTES.html DEPOIS.html
"""
import re
import sys
from pathlib import Path

ABAS = [("#objTabs", "#objPanel"), ("#ademp", "#adempPanel"), ("#hypTabs", "#hypPanel"),
        ("#dgpTabs", "#dgpPanel"), ("#regTabs", "#regPanel")]
FIXOS = ["#home", "#shifts", "#ents", "#gantt", "#regSvg"]


def ler(pg, url):
    pg.goto(url)
    pg.wait_for_load_state("load")
    out = {}
    for sel in FIXOS:
        out[sel] = pg.eval_on_selector(sel, "e=>e.innerHTML")
    for abas, painel in ABAS:
        n = pg.eval_on_selector_all(abas + " button", "b=>b.length")
        out[abas] = pg.eval_on_selector_all(abas + " button", "b=>b.map(x=>x.innerHTML)")
        for i in range(n):
            pg.eval_on_selector_all(abas + " button", f"b=>b[{i}].click()")
            out[f"{painel}[{i}]"] = pg.eval_on_selector(painel, "e=>e.innerHTML")
            if abas == "#regTabs":
                out[f"#regSvg[{i}]"] = pg.eval_on_selector_all("#regSvg .on", "e=>e.map(x=>x.id).join(',')")
    return out


def norm(v):
    return re.sub(r"\s+", " ", str(v)).replace("> <", "><").strip()


def main(a, b):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        try:
            nav = p.chromium.launch()
        except Exception:
            nav = p.chromium.launch(channel="msedge")
        pg = nav.new_page(reduced_motion="reduce")
        A, B = ler(pg, Path(a).resolve().as_uri()), ler(pg, Path(b).resolve().as_uri())
        nav.close()
    difs = 0
    for k in A:
        if norm(A[k]) != norm(B.get(k)):
            difs += 1
            x, y = norm(A[k]), norm(B.get(k))
            i = next((j for j in range(min(len(x), len(y))) if x[j] != y[j]), min(len(x), len(y)))
            print(f"{k} difere:\n  antes:  …{x[max(0, i-80):i+120]}\n  depois: …{y[max(0, i-80):i+120]}")
    print(f"{len(A)} trechos comparados; " + ("todos iguais" if not difs else f"{difs} diferentes"))
    return difs


if __name__ == "__main__":
    sys.exit(1 if main(sys.argv[1], sys.argv[2]) else 0)
