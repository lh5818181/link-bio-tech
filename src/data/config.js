// =============================================
// CONFIGURAÇÃO DO PERFIL E LINKS
// =============================================

export const CONFIG = {
  name: 'Luis Henrique',
  shortName: 'LH',
  title: 'Desenvolvedor em formação',
  bio: 'ADS · React · TypeScript — serviços, projetos e lives em um só lugar.',
  location: 'Recife · PE',
  email: 'lh5818181@gmail.com',
  phone: '+55 81 9 9942-9143',
  avatar: 'https://raw.githubusercontent.com/lh5818181/repo-remoto/refs/heads/main/1770173474132.png',
}

export const LINKS = {
  services: [
    {
      label: 'Assistente Virtual',
      username: 'rotinas administrativas · a partir de R$ 40 · VintePila',
      href: 'https://www.vintepila.com.br/freelancer/luis-j2qk/',
      icon: '◎',
      color: 'primary',
    },
    {
      label: 'Cadastro de Produtos e Pedidos',
      username: 'planilha pronta pra importar · a partir de R$ 50 · VintePila',
      href: 'https://www.vintepila.com.br/freelancer/luis-j2qk/',
      icon: '▦',
      color: 'secondary',
    },
    {
      label: 'Landing Pages',
      username: 'ver demonstração ao vivo',
      href: 'https://template-lp-two.vercel.app/',
      icon: '⬡',
      color: 'accent',
    },
    {
      label: 'Portfólio Dev',
      username: 'Cyberfolio · projetos React e TypeScript',
      href: 'https://cyberfolio-five.vercel.app/',
      icon: '◉',
      color: 'primary',
    },
  ],
  social: [
    {
      label: 'GitHub',
      username: '@lh5818181',         
      href: 'https://github.com/lh5818181',
      icon: '⌥',
      color: 'primary',
    },
    {
      label: 'LinkedIn',
      username: 'Luis Henrique',
      href: 'https://www.linkedin.com/in/luis-henrique-fullstack/',
      icon: '◈',
      color: 'secondary',
    },
    {
      label: 'Portfólio',
      username: 'cyberfolio',       
      href: 'https://cyberfolio-five.vercel.app/',
      icon: '◉',
      color: 'primary',
    },
    {
      label: 'Twitch',
      username: 'grifol7 · lives de jogos',
      href: 'https://www.twitch.tv/grifol7',
      icon: '▶',
      color: 'accent',
    },
    {
      label: 'YouTube',
      username: 'Grifo L7 · cortes das lives',
      href: 'https://www.youtube.com/@GrifoL7-d8n',
      icon: '▷',
      color: 'secondary',
    },
  ],
  contact: [
    {
      label: 'WhatsApp',
      username: '+55 81 9 9942-9143',
      href: 'https://wa.me/5581999429143',
      icon: '◎',
      color: 'primary',
    },
    {
      label: 'E-mail',
      username: 'lh5818181@gmail.com',
      href: 'mailto:lh5818181@gmail.com',
      icon: '◻',
      color: 'secondary',
    },
  ],
}

export const TECH_STACK = [
  {
    category: 'Main',
    items: ['React', 'TypeScript', 'JavaScript'],
  },
  {
    category: 'Style',
    items: ['CSS Modules', 'Tailwind', 'Sass'],
  },
  {
    category: 'Tools',
    items: ['Vite', 'Jest', 'Storybook', 'Git'],
  },
  {
    category: 'Back-end em estudo',
    items: ['Java', 'Spring Boot (noções básicas)', 'REST API'],
  },
]

export const FEATURED_PROJECT = {
  title: 'Visualizador APOD',
  description:
    'Integração das APIs NASA APOD + Spotify. Interface imersiva com animações Framer Motion e otimização com debounce.',
  tags: ['React 19', 'TypeScript', 'Axios', 'Framer Motion', 'Vite'],
  href: 'https://github.com/lh5818181/Apod-visualizer-project',
  hrefLabel: 'ver no github',
}
