export type Category = 'Web' | 'Mobile' | 'Identidade'
export type Filter = 'Todos' | Category

export type Project = {
  id: string
  name: string
  category: Category
  tag: string
  description: string
  artifacts: Array<{ name: string; url: string }>
  repositoryUrl?: string | null
  year: string
  role: string
}

export const filters: Filter[] = ['Todos', 'Web', 'Mobile', 'Identidade']

export const projects: Project[] = [
  {
    id: 'plataforma-cursos',
    name: '[Nome do projeto 1]',
    category: 'Web',
    tag: 'Produto digital · Web',
    description:
      'Plataforma para [público] encontrar e acompanhar [tipo de conteúdo]. Foquei em [problema resolvido] e em uma navegação que funciona sem explicação.',
    artifacts: [{ name: 'Protótipo', url: '' }, { name: 'Design system', url: '' }, { name: 'Prints', url: '' }],
    year: '[ano]',
    role: '[função]',
  },
  {
    id: 'app-rotinas',
    name: '[Nome do projeto 2]',
    category: 'Mobile',
    tag: 'Aplicativo · Mobile',
    description:
      'App de [domínio] com foco em [objetivo]. O desafio era reduzir [número] etapas em um fluxo de uso que as pessoas repetem todos os dias.',
    artifacts: [{ name: 'Fluxos', url: '' }, { name: 'Telas', url: '' }, { name: 'Especificação', url: '' }],
    year: '[ano]',
    role: '[função]',
  },
  {
    id: 'identidade-evento',
    name: '[Nome do projeto 3]',
    category: 'Identidade',
    tag: 'Identidade visual',
    description:
      'Identidade para [evento ou marca], com sistema de cores, tipografia e aplicações impressas e digitais pensadas para [contexto].',
    artifacts: [{ name: 'Logotipo', url: '' }, { name: 'Guia visual', url: '' }, { name: 'Aplicações', url: '' }],
    year: '[ano]',
    role: '[função]',
  },
]
