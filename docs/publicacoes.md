# Integração de publicações

Cada projeto `analise-<tema>` é independente e deve documentar origem, licença, data de referência, procedimentos e limitações. Não incluir dados pessoais ou bases cuja redistribuição não seja autorizada.

## Categorias editoriais

- **Pop** (`pop`): cultura pop e entretenimento.
- **Dados e IA** (`dados-e-ia`): ciência de dados, inteligência artificial e tecnologia.

O catálogo é centralizado em `src/data/catalogo.js`. O filtro Todos exibe ambas as categorias. Exemplos fictícios ficam no laboratório, não no catálogo editorial.

## Fluxo inicial

1. Desenvolver e validar a análise no repositório específico.
2. Exportar os resultados agregados necessários à visualização em JSON ou CSV.
3. Revisar licenças, qualidade, metodologia e acessibilidade.
4. Integrar a publicação ao catálogo e criar a página em `src/pages/analises/<slug>.astro`.
5. Colocar os resultados estáticos em `public/dados/<slug>/`, quando necessário.
6. Registrar na publicação o link do repositório, a versão ou commit de origem e a data de atualização.

A integração é inicialmente manual. Automação e esquema de exportação formal serão definidos após a primeira análise real. Não há dependência de bancos de dados online.
