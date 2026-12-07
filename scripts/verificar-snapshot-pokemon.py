"""Verifica o manifesto dos agregados versionados sem acessar a rede."""
import hashlib
import json
from pathlib import Path
m=json.loads(Path("src/data/pokemon/manifesto.json").read_text())
for a in m["arquivos"]:
    b=Path(a["arquivo"]).read_bytes()
    assert len(b)==a["bytes"] and hashlib.sha256(b).hexdigest()==a["sha256"], a["arquivo"]
print("Snapshot Pokémon: hashes e tamanhos conferidos.")
