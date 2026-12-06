# Biblioteca visual

A identidade azul-marinho e as regras de tipografia são centralizadas em `src/styles/global.css`. Os componentes são renderizados pelo Astro, sem biblioteca gráfica externa nesta primeira versão.

## Catálogo

| Componente | Uso |
|---|---|
| PainelIndicadores e Indicador | Indicadores principais, com rótulo, valor formatado e contexto |
| GraficoBarras | Comparação de valores finitos não negativos, com origem zero |
| GraficoLinha | Série ordenada de períodos igualmente espaçados, com valores finitos e tabela |
| Nota | Contexto, limitações e avisos |
| Fontes | Referências e links para a origem dos dados |
| PiramideEtaria | Demonstração específica, com dados fictícios e seleção de ano |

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
