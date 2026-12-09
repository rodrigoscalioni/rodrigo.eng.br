"""Recalcula os indicadores de cores a partir da base curada. Python 3, sem dependências."""
import json
from collections import Counter
from fractions import Fraction
from pathlib import Path

base = Path(__file__).resolve().parents[3] / "src/data/magic/campeoes.json"
dados = json.loads(base.read_text(encoding="utf-8"))
cores = "WUBRG"
assert len(dados) == 15
assert len({(d["ano"], d["evento"]) for d in dados}) == len(dados)
assert all(d["cores"] and set(d["cores"]) <= set(cores) and len(set(d["cores"])) == len(d["cores"]) for d in dados)
assert all(d["fonte"].startswith("https://magic.gg/") for d in dados)
presenca = Counter(c for d in dados for c in d["cores"])
credito = {c: sum((Fraction(1, len(d["cores"])) for d in dados if c in d["cores"]), Fraction()) for c in cores}
assert sum(credito.values()) == len(dados)
assert presenca == Counter({"U":10,"R":8,"B":8,"W":6,"G":4})
assert sum(len(d["cores"]) > 1 for d in dados) == 14
for c in sorted(cores, key=lambda c: -presenca[c]):
    print(c, presenca[c], float(credito[c]), f"{100*presenca[c]/len(dados):.1f}%")
print("Combinações:", Counter(d["cores"] for d in dados))
print("Validação concluída.")
