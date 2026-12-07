# rodrigo.eng.br

Laboratório pessoal de dados. Análises independentes, narrativas e visualizações interativas a partir de dados públicos.

**O mundo, em dados.**

## Desenvolvimento local

Requisitos: Node.js 24+ e npm. Astro 7.4.14.

```bash
npm ci
npm run dev
```

Para gerar e visualizar a versão estática:

```bash
npm run build
npm run preview
```

## Arquitetura multirrepositório

Este repositório contém exclusivamente a plataforma de publicação: páginas, identidade visual, catálogo e componentes. Cada investigação terá um repositório próprio, com prefixo `analise-`, responsável pela coleta, tratamento, análise, testes e metodologia. Apenas os resultados necessários à experiência web serão integrados aqui.

Consulte [o padrão de integração](docs/publicacoes.md).

## Estrutura

- `src/layouts/`: estrutura HTML compartilhada.
- `src/components/`: componentes reutilizáveis.
- `src/pages/`: páginas e rotas.
- `src/data/`: catálogo e dados demonstrativos.
- `src/styles/`: identidade visual.
- `public/`: recursos públicos estáticos.

## Estado atual

Versão candidata 0.5.0: primeira publicação da categoria Pop, integração Astro e agregados estáticos versionados. Demonstrações demográficas continuam identificadas como dados fictícios. O domínio e a hospedagem já existem; a nova versão permanece em revisão no PR #1 até aprovação e merge.

## Biblioteca visual

Consulte [o catálogo de componentes](docs/componentes.md) e, no ambiente local, acesse `/laboratorio/componentes/` para visualizar os exemplos simulados.

## Publicação

Consulte [o guia de deploy](docs/deploy.md).

## Licenciamento

O código-fonte é licenciado sob MIT (ver LICENSE). Textos, artigos, infográficos autorais e identidade visual não são abrangidos pela autorização MIT, salvo indicação expressa em contrário. Dados e materiais de terceiros seguem as respectivas licenças originais.
