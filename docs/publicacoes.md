# Integração de publicações

Cada projeto `analise-<tema>` é independente e deve documentar origem, licença, data de referência, procedimentos e limitações. Não incluir dados pessoais ou bases cuja redistribuição não seja autorizada.

## Categorias editoriais

- **Pop** (`pop`): cultura pop e entretenimento.
- **Dados e IA** (`dados-e-ia`): ciência de dados, inteligência artificial e tecnologia.
- **Sociedade** (`sociedade`): mobilidade, demografia, infraestrutura e transformações sociais. A investigação sobre a rede aérea brasileira pertence a esta categoria.

O catálogo é centralizado em `src/data/catalogo.js`. O filtro Todos exibe todas as categorias. Exemplos fictícios ficam no laboratório, não no catálogo editorial.

## Desenvolvimento assistido por IA

A IA é uma parceira de desenvolvimento, não uma fonte de evidência nem a responsável editorial. O autor direciona as perguntas, questiona hipóteses e resultados, toma decisões metodológicas e aprova o conteúdo publicado.

Em cada publicação, incluir na metodologia uma nota de transparência específica:

- **Papel da IA:** indicar as etapas em que foi efetivamente utilizada (por exemplo, código, engenharia de dados, exploração, visualização ou redação).
- **Papel do autor:** indicar as decisões, revisões e aprovações humanas efetivamente realizadas.
- **Validação:** distinguir testes automatizados, conferências de fontes, amostragens e revisões humanas; registrar evidências reproduzíveis e limitações. Não declarar verificações que não ocorreram.
- **Rastreabilidade:** preservar referências primárias, código, versões, data de corte e relatórios de qualidade. Respostas da IA não substituem fontes confiáveis.
- **Privacidade e licenças:** evitar exposição de informações sensíveis e respeitar as condições de uso de dados e materiais de terceiros.

A nota deve ser proporcional ao estudo, sem selos promocionais ou alegações genéricas de precisão. Em caso de incerteza, explicitar o que não foi validado.

## Fluxo inicial

1. Desenvolver e validar a análise no repositório específico.
2. Exportar os resultados agregados necessários à visualização em JSON ou CSV.
3. Revisar licenças, qualidade, metodologia, acessibilidade e a nota de transparência sobre o uso de IA.
4. Integrar a publicação ao catálogo e criar a página em `src/pages/analises/<slug>.astro`.
5. Colocar os resultados estáticos em `public/dados/<slug>/`, quando necessário.
6. Registrar na publicação o link do repositório, a versão ou commit de origem e a data de atualização.

A integração é inicialmente manual. Automação e esquema de exportação formal serão definidos após a primeira análise real. Não há dependência de bancos de dados online.
