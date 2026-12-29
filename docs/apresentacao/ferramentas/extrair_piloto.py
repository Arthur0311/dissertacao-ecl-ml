"""Extrai apenas medidas de avaliação por bloco simulado, sem registros individuais."""
import csv
import json
from pathlib import Path

base = Path(__file__).resolve().parents[1]
arquivo = base.parents[1] / "04-experimentos/execucoes/piloto-v73/resultados/avaliacao/replicacoes.csv"
blocos = {}
with arquivo.open(encoding="utf-8-sig", newline="") as entrada:
    for r in csv.DictReader(entrada):
        if r["n"] == "0" or r["regime"] in {"RB", "R5"}:
            continue
        chave = "/".join(r[k] for k in ("family", "scenario", "n"))
        rep = int(r["rep"])
        b = blocos.setdefault(chave, {}).setdefault(rep, {"eventos": int(r["events"])})
        assert b["eventos"] == int(r["events"])
        nome = r["regime"] if r["regime"] == "R0" else r["algorithm"][0] + r["regime"]
        assert nome not in b
        b[nome] = round(float(r["excesso"]) * 1000, 10) if r["available"] == "True" else None

assert len(blocos) == 32
destino = base / "piloto.json"
with destino.open("w", encoding="utf8", newline="\n") as saida:
    print("{", file=saida)
    for j, (chave, reps) in enumerate(sorted(blocos.items())):
        assert set(reps) == set(range(16))
        assert all(len(b) == 10 for b in reps.values())
        print(f'  "{chave}": [', file=saida)
        for n in range(16):
            print("    " + json.dumps(reps[n], allow_nan=False) + ("," if n < 15 else ""), file=saida)
        print("  ]" + ("," if j < 31 else ""), file=saida)
    print("}", file=saida)
