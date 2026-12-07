# rodrigo.eng.br

Laboratório pessoal de dados. Análises independentes, narrativas e visualizações interativas a partir de dados públicos.

**O mundo, em dados.**

## Desenvolvimento local

Requisitos da versão candidata: Node.js 24+ e npm. Astro 7.4.14 fixado para tratar alertas da auditoria; atualização em validação.

```bash
npm install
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

Versão 0.4: biblioteca visual inicial e página de laboratório, sobre a migração do protótipo 0.2 para Astro. As visualizações demográficas são fictícias e identificadas como demonstrações; as outras ideias ainda não são publicações. A hospedagem, DNS e HTTPS serão configurados depois da validação. O primeiro build bem-sucedido deverá ser seguido da inclusão do package-lock.json para instalações reproduzíveis.

## Biblioteca visual

Consulte [o catálogo de componentes](docs/componentes.md) e, no ambiente local, acesse `/laboratorio/componentes/` para visualizar os exemplos simulados.

## Publicação

Consulte [o guia de deploy](docs/deploy.md).

## Licenciamento

O código-fonte é licenciado sob MIT (ver LICENSE). Textos, artigos, infográficos autorais e identidade visual não são abrangidos pela autorização MIT, salvo indicação expressa em contrário. Dados e materiais de terceiros seguem as respectivas licenças originais.
