# Biblioteca visual

A identidade azul-marinho e as regras de tipografia são centralizadas em `src/styles/global.css`. Os componentes são renderizados pelo Astro, sem biblioteca gráfica externa nesta primeira versão.

## Catálogo

| Componente | Uso |
|---|---|
| PainelIndicadores e Indicador | Indicadores principais, com rótulo, valor formatado e contexto |
| GraficoBarras | Comparação de valores finitos não negativos, com origem zero |
| GraficoLinha | Série ordenada de períodos igualmente espaçados, com valores finitos e tabela |
| TabelaAnalitica | Ranking com valores exatos, barras proporcionais e ordenação por cabeçalho |
| GraficoRepertorio: rosca | Participação de categorias no total, com percentuais calculados |
| GraficoRepertorio: treemap | Composição hierárquica, com áreas proporcionais (layout por fatias) |
| GraficoRepertorio: histograma | Frequências em intervalos de mesma largura, ordenados e calculados previamente |
| GraficoRepertorio: boxplot | Quartis interpolados, mediana, bigodes de Tukey e valores atípicos calculados a partir de amostras |
| GraficoRepertorio: dispersao | Pares de coordenadas numéricas, sem inferência causal |
| GraficoRepertorio: heatmap | Matriz não negativa com escala sequencial e valores explícitos |
| GraficoRepertorio: sankey | Fluxos proporcionais positivos entre duas etapas |
| GraficoRepertorio: cascata | Saldo inicial, variações positivas e negativas, saldo final calculado |
| Nota | Contexto, limitações e avisos |
| Fontes | Referências e links para a origem dos dados |
| PiramideEtaria | Demonstração específica, com dados fictícios e seleção de ano |

A biblioteca agrupa 13 exemplos em oito categorias analíticas. A página termina com a pirâmide etária interativa, sem referências externas ilustrativas; os componentes Nota e Fontes permanecem disponíveis para publicações reais. O índice usa links de âncora, e cada seção oferece retorno ao índice. Os gráficos são exibidos em duas colunas quando há espaço e em uma coluna em telas menores. Os novos SVGs compartilham um componente com propriedades específicas por tipo; os dados completos podem ser consultados em tabelas expansíveis. Para novos conjuntos, revisar quantidade e extensão de rótulos, domínio, unidades e legibilidade no celular antes de publicar.

## Exemplo

```astro
---
import GraficoBarras from '../components/visual/GraficoBarras.astro';
const itens = [{rotulo:'A',valor:10},{rotulo:'B',valor:20}];
---
<GraficoBarras titulo="Comparação ilustrativa" itens={itens} fonte="Dados simulados" />
```

A página `/laboratorio/componentes/` demonstra a biblioteca; é marcada como noindex e não integra o catálogo de publicações reais.

## Princípios

- Declarar a unidade e a fonte de cada visualização.
- Usar dados agregados e validados pelo repositório de origem.
- Manter as tabelas ou rótulos legíveis sem depender apenas de cor.
- Utilizar escalas e intervalos coerentes com a pergunta.
- Não apresentar dados simulados como evidência.
- Adotar ECharts ou D3 quando uma necessidade real justificar a dependência.
