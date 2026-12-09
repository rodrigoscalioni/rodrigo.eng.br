# As cores da vitória em Magic — v1.0.0

Base curada: `src/data/magic/campeoes.json`. Corte: 08/12/2026. Uma observação por torneio; 15 finais construídas de 16 Pro Tours/Mundiais (2023–2026). Marvel Super Heroes 2026 excluído porque as finais foram Draft. Fonte: https://magic.gg/events/event-archive e referências por linha.

## Reprodução

Na raiz do repositório: `python3 docs/analises/magic-cores/analisar.py`.

Classificação por paleta estratégica do arquétipo; não é auditoria de todas as cartas, custos, splashes e sideboards. Domain Ramp (2024): cinco cores, incluindo kicker vermelho; Domain Overlords (2025): WUBG, conforme https://magic.gg/news/pro-tour-aetherdrift-standard-metagame-breakdown; Tameshi Belcher: WU (ativação branca de Tameshi); Izzet Creativity: UR por estratégia, não pelas criaturas-alvo de combo. Dados factuais transcritos de cobertura pública, sem decklists completas ou imagens. Código MIT, conteúdo autoral direitos reservados.

Presença: contagem de títulos contendo a cor; crédito: cada evento distribui 1/k para cada uma de suas k cores. Frações exatas no script. Testes: unicidade, domínio, presença, total de créditos, fontes e número de decks multicoloridos. Limitações: amostra pequena, sem controle de exposição ou taxa de vitória por cor, sem auditoria independente de todas as classificações. IA assistiu coleta, análise, código, visualização e redação. Arquivos técnicos temporariamente no repositório principal por indisponibilidade de ação de criação de repositório independente; migrar para analise-magic-cores-campeas quando disponível.
