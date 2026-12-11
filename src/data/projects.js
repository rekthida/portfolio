const githubSearch = (name) =>
  `https://github.com/search?q=${encodeURIComponent(name)}&type=repositories`

export const projects = [
  {
    number: '01',
    name: 'JobFinder',
    type: 'Job search platform',
    description:
      'A focused job discovery experience designed to make browsing roles and finding the right opportunity feel simple.',
    technologies: ['Vue.js', 'Laravel', 'MySQL'],
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85',
    theme: 'rose',
    github: githubSearch('JobFinder'),
    demo: '',
  },
  {
    number: '02',
    name: 'PHUM PHKA',
    type: 'Flower e-commerce',
    description:
      'An online flower shop concept pairing a calm, botanical storefront with a straightforward product-browsing flow.',
    technologies: ['Vue.js', 'Tailwind CSS', 'PHP'],
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85',
    theme: 'blush',
    github: githubSearch('PHUM PHKA'),
    demo: '',
  },
  {
    number: '03',
    name: 'Plantopia',
    type: 'Plant management',
    description:
      'A friendly plant-care dashboard concept for keeping a growing collection organized and everyday care top of mind.',
    technologies: ['JavaScript', 'REST API', 'MySQL'],
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=85',
    theme: 'green',
    github: githubSearch('Plantopia'),
    demo: '',
  },
  {
    number: '04',
    name: 'LigArt',
    type: 'Fiction reading platform',
    description:
      'A reading platform concept that brings stories, reading lists, and a comfortable digital reading space together.',
    technologies: ['Vue.js', 'Laravel', 'PostgreSQL'],
    image:
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1000&q=85',
    theme: 'plum',
    github: githubSearch('LigArt'),
    demo: '',
  },
  {
    number: '05',
    name: 'Portfolio Website',
    type: 'Personal website',
    description:
      'A responsive home for selected projects, technical interests, and the next step in a growing developer journey.',
    technologies: ['Vue.js', 'Tailwind CSS', 'Vite'],
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=85',
    theme: 'cherry',
    github: githubSearch('Rek Thida portfolio'),
    demo: '',
  },
]
