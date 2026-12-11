// Categorias editoriais vigentes. O filtro Todos não é uma categoria.
export const categorias = [
  { id: 'pop', label: 'Pop', descricao: 'Cultura pop, entretenimento e universos que despertam curiosidade.' },
  { id: 'dados-e-ia', label: 'Dados e IA', descricao: 'Ciência de dados, inteligência artificial e tecnologia.' },
  { id: 'sociedade', label: 'Sociedade', descricao: 'Mobilidade, demografia e transformações sociais que moldam o cotidiano.' },
];

// Incluir apenas investigações aprovadas para divulgação no catálogo.
export const ideias = [
  { tema: 'pop', titulo: 'Todos os Pokémon são iguais, mas alguns são mais iguais que outros.', resumo: 'Uma investigação sobre a desigualdade na representação das 1.025 espécies de Pokémon ao longo da história do TCG.', href: './analises/pokemon-desigualdade/' },
  { tema: 'pop', titulo: 'As cores da vitória em Magic', resumo: 'Quais cores conquistaram os maiores torneios de Magic: The Gathering entre 2023 e 2026? Uma análise de títulos e combinações de cores.', href: './analises/magic-cores-campeas/' },
  { tema: 'sociedade', titulo: 'O Brasil está a quantas conexões de distância?', resumo: 'Uma investigação sobre a arquitetura da malha aérea brasileira, suas comunidades e a continuidade das ligações entre 2015 e 2025.', href: './analises/rede-aerea-brasileira/' },
];
