"""Importa apenas agregados necessários, verificando a Gold contra a execução fixada."""
import hashlib
import json
import sys
from pathlib import Path

ORIGEM = "25287ba3cebf20cbcb0d8d059afd2c927134a3ca"
HASHES = {
    "representacao.json": "e0b765fedc0c819f5bac602d7cf18d9ba64420f9726aa399c4c85d0c1e331289",
    "temporal_exploratorio.json": "91df854a9d0da8ccf53000b129bed08cadf4861a21fd06d30753d60cd2ccd4dd",
}
def sha(b):
    return hashlib.sha256(b).hexdigest()
def campos(d, nomes):
    return {k: d[k] for k in nomes.split()}
def gravar(p, d):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(d,ensure_ascii=False,separators=(",",":"),allow_nan=False)+"\n",encoding="utf-8")
    return {"arquivo":str(p),"sha256":sha(p.read_bytes()),"bytes":p.stat().st_size}
def main():
    pasta=Path(sys.argv[1])
    m=json.loads((pasta/"manifesto.json").read_text())
    if m["status"]!="gold_validada_estruturalmente":
        raise ValueError("Gold não validada")
    dados={}
    for a in m["arquivos"]:
        b=(pasta/a["arquivo"]).read_bytes()
        if sha(b)!=a["sha256"] or len(b)!=a["bytes"]:
            raise ValueError("Manifesto divergente")
        if a["arquivo"] in HASHES:
            if sha(b)!=HASHES[a["arquivo"]]:
                raise ValueError("Hash difere da execução fixada")
            dados[a["arquivo"]]=json.loads(b)
    d=dados["representacao.json"]
    t=dados["temporal_exploratorio.json"]
    assert len(d["especies"])==1025
    assert sum(x["representacoes"] for x in d["especies"])==18113
    a=campos(d,"versao data_corte fontes contagens resumo geracoes lorenz")
    a["especies"]=[campos(x,"id_pokedex nome geracao representacoes ranking iri irg participacao") for x in d["especies"]]
    b=campos(t,"versao data_corte status avisos historico_por_especie_data_proxy")
    b["especies"]=[campos(x,"id_pokedex anos_exposicao iria_coorte iria_sem_antecipacao iria_sem_colecoes_promocionais") for x in t["especies"]]
    def janelas(j):
        return {k:campos(j[k],"incidencias gini geracoes") for k in ("2025","2025_sem_unova")}
    rt=t["resumo"]
    b["resumo"]=campos(rt,"geracoes_ajuste pikachu_2026_por_colecao")
    b["resumo"]["janelas"]=janelas(rt["janelas"])
    b["resumo"]["sensibilidade_sem_colecoes_promocionais"]={"janelas":janelas(rt["sensibilidade_sem_colecoes_promocionais"]["janelas"])}
    saidas=[gravar(Path("src/data/pokemon/representacao.json"),a),gravar(Path("public/dados/pokemon-desigualdade/temporal.json"),b)]
    gravar(Path("src/data/pokemon/manifesto.json"),{"origem":ORIGEM,"execucao":47739362179,"gold":HASHES,"arquivos":saidas})
if __name__=="__main__":
    main()
