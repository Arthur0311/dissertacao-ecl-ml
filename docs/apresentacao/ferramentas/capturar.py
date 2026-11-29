"""Captura cada bloco da apresentação e compara com uma linha de base.

Uso (com o .venv do projeto, que tem o Playwright):
  python docs/apresentacao/ferramentas/capturar.py PAGINA.html PASTA_SAIDA
  python docs/apresentacao/ferramentas/capturar.py --comparar PASTA_A PASTA_B

Gera, com movimento reduzido e tema claro:
  apr-NN.png  cada bloco no modo apresentação, com todos os passos visíveis (1440x860)
  doc-NN.png  cada seção no modo documento, página inteira (1280 de largura)
"""
import sys
from pathlib import Path


def estavel(pg, caminho: Path, **kw) -> None:
    """Fotografa até duas capturas seguidas saírem iguais (animações e simulações paradas)."""
    antes = None
    for _ in range(40):
        img = pg.screenshot(**kw)
        if img == antes:
            break
        antes = img
        pg.wait_for_timeout(350)
    caminho.write_bytes(img)


def capturar(pagina: Path, saida: Path) -> None:
    from playwright.sync_api import sync_playwright
    saida.mkdir(parents=True, exist_ok=True)
    url = pagina.resolve().as_uri()
    with sync_playwright() as p:
        try:
            nav = p.chromium.launch()
        except Exception:  # sem o Chromium do Playwright: usa o Edge ou o Chrome do sistema
            try:
                nav = p.chromium.launch(channel="msedge")
            except Exception:
                nav = p.chromium.launch(channel="chrome")
        ctx = nav.new_context(viewport={"width": 1440, "height": 860}, reduced_motion="reduce", device_scale_factor=1)
        ctx.add_init_script("try{localStorage.setItem('pd-v5-theme','light')}catch(e){}")
        pg = ctx.new_page()
        pg.goto(url)
        pg.wait_for_load_state("networkidle")
        pg.evaluate("document.fonts.ready")
        n = pg.evaluate("document.querySelectorAll('.slide').length")
        pg.keyboard.press("p")
        pg.keyboard.press("Home")
        for i in range(n):
            pg.evaluate("document.querySelectorAll('.slide.cur [data-step]').forEach(e=>e.classList.add('on'))")
            estavel(pg, saida / f"apr-{i:02d}.png")
            pg.click("#pNext")
        pg.keyboard.press("Escape")
        secoes = pg.evaluate("document.querySelectorAll('.view').length")
        pg.set_viewport_size({"width": 1280, "height": 900})
        for s in range(secoes):
            pg.evaluate(f"location.hash='#/s/{s}'")
            pg.wait_for_timeout(300)
            pg.evaluate("document.querySelectorAll('.slide').forEach(e=>e.classList.add('in'))")
            estavel(pg, saida / f"doc-{s:02d}.png", full_page=True)
        nav.close()
    print(f"{n} blocos e {secoes} seções em {saida}")


def comparar(a: Path, b: Path) -> int:
    from PIL import Image, ImageChops
    difs = 0
    for fa in sorted(a.glob("*.png")):
        fb = b / fa.name
        if not fb.exists():
            print(f"falta {fa.name}")
            difs += 1
            continue
        ia, ib = Image.open(fa).convert("RGB"), Image.open(fb).convert("RGB")
        if ia.size != ib.size:
            print(f"{fa.name}: tamanho {ia.size} -> {ib.size}")
            difs += 1
            continue
        dif = ImageChops.difference(ia, ib).convert("L").point(lambda v: 255 if v > 64 else 0)
        n = dif.histogram()[255]
        if n > 40:  # ruído de suavização de fonte e de simulação fica abaixo disso
            print(f"{fa.name}: {n} pixels diferentes em {dif.getbbox()}")
            difs += 1
    print("iguais" if not difs else f"{difs} diferenças")
    return difs


if __name__ == "__main__":
    if sys.argv[1] == "--comparar":
        sys.exit(1 if comparar(Path(sys.argv[2]), Path(sys.argv[3])) else 0)
    capturar(Path(sys.argv[1]), Path(sys.argv[2]))
