import { Code2, Database, PanelsTopLeft, Wrench } from '@lucide/vue'

export const skillGroups = [
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'React', 'Tailwind CSS'],
    icon: PanelsTopLeft,
  },
  {
    category: 'Backend',
    skills: ['PHP', 'Laravel', 'REST API'],
    icon: Code2,
  },
  {
    category: 'Database',
    skills: ['MySQL', 'PostgreSQL'],
    icon: Database,
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
    icon: Wrench,
  },
]
