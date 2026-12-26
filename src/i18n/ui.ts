export const langs = ['en', 'pt'] as const;
export type Lang = (typeof langs)[number];

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'pt' : 'en');

export const ui = {
  en: {
    htmlLang: 'en',
    locale: 'en_US',
    siteTitle: 'Augusto Mattei Grohmann · Data Scientist',
    siteDescription:
      'Portfolio of Augusto Mattei Grohmann, data scientist with a B.Sc. in Computer Science from UFRGS. AI projects and games.',
    skip: 'Skip to content',
    navLabel: 'Main',
    nav: { ai: 'AI projects', research: 'Research', games: 'Games', others: 'Others' },
    switchLabel: 'Ver em português',
    switchShort: 'PT',
    menu: 'Menu',
    hero: {
      role: 'Data Scientist · Machine Learning',
      tagline:
        'I build interesting stuff using machine learning. Here are my projects, my research and the games I made.',
      ctaProjects: 'See projects',
    },
    sections: {
      ai: 'AI projects',
      aiIntro: 'Machine learning projects in natural language processing, computer vision, speech and more.',
      research: 'Research',
      researchIntro: 'My academic work, starting with my bachelor\'s thesis.',
      games: 'Games',
      gamesIntro: "Games I've made.",
      others: 'Other projects',
      othersIntro: "Other things I've worked on, outside AI and games.",
    },
    card: { more: 'Read more', code: 'Code', soon: 'Coming soon', tags: 'Tags' },
    project: {
      back: 'All projects',
      details: 'Project details',
      year: 'Year',
      context: 'Context',
      team: 'Team',
      stack: 'Stack',
      repo: 'View code on GitHub',
      demo: 'Try it',
      next: 'Next project',
      prev: 'Previous project',
      enlarge: 'Open the image full size',
      close: 'Close',
      pauseVideo: 'Click to pause',
      playVideo: 'Click to resume',
      paused: 'Paused',
    },
    footer: {
      built: 'Built with Astro and hosted on GitHub Pages.',
      top: 'Back to top',
    },
    notFound: {
      title: 'Lost at sea',
      text: 'This page does not exist.',
      home: 'Go home',
    },
  },
  pt: {
    htmlLang: 'pt-BR',
    locale: 'pt_BR',
    siteTitle: 'Augusto Mattei Grohmann · Cientista de Dados',
    siteDescription:
      'Portfólio de Augusto Mattei Grohmann, cientista de dados formado em Ciência da Computação pela UFRGS. Projetos de IA e jogos.',
    skip: 'Pular para o conteúdo',
    navLabel: 'Principal',
    nav: { ai: 'Projetos de IA', research: 'Pesquisa', games: 'Jogos', others: 'Outros' },
    switchLabel: 'View in English',
    switchShort: 'EN',
    menu: 'Menu',
    hero: {
      role: 'Cientista de Dados · Machine Learning',
      tagline:
        'Crio coisas interessantes com machine learning. Aqui estão meus projetos, minha pesquisa e os jogos que fiz.',
      ctaProjects: 'Ver projetos',
    },
    sections: {
      ai: 'Projetos de IA',
      aiIntro: 'Projetos de machine learning em processamento de linguagem natural, visão computacional, fala e mais.',
      research: 'Pesquisa',
      researchIntro: 'Meu trabalho acadêmico, começando pelo TCC.',
      games: 'Jogos',
      gamesIntro: 'Jogos que fiz.',
      others: 'Outros projetos',
      othersIntro: 'Outras coisas em que trabalhei, fora de IA e jogos.',
    },
    card: { more: 'Ler mais', code: 'Código', soon: 'Em breve', tags: 'Etiquetas' },
    project: {
      back: 'Todos os projetos',
      details: 'Detalhes do projeto',
      year: 'Ano',
      context: 'Contexto',
      team: 'Equipe',
      stack: 'Tecnologias',
      repo: 'Ver código no GitHub',
      demo: 'Experimentar',
      next: 'Próximo projeto',
      prev: 'Projeto anterior',
      enlarge: 'Ver a imagem em tamanho original',
      close: 'Fechar',
      pauseVideo: 'Clique para pausar',
      playVideo: 'Clique para retomar',
      paused: 'Pausado',
    },
    footer: {
      built: 'Feito com Astro e hospedado no GitHub Pages.',
      top: 'Voltar ao topo',
    },
    notFound: {
      title: 'Perdido no mar',
      text: 'Esta página não existe.',
      home: 'Ir para o início',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];
