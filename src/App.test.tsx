import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AppRoutes } from './App'

vi.mock('./lib/api', () => {
  const projects = [
    { id: 'plataforma-cursos', name: '[Nome do projeto 1]', category: 'Web', tag: 'Produto digital · Web', description: 'Plataforma para [público] encontrar e acompanhar [tipo de conteúdo]. Foquei em [problema resolvido] e em uma navegação que funciona sem explicação.', artifacts: ['Protótipo', 'Design system', 'Prints'], year: '[ano]', role: '[função]' },
    { id: 'app-rotinas', name: '[Nome do projeto 2]', category: 'Mobile', tag: 'Aplicativo · Mobile', description: 'App de [domínio] com foco em [objetivo]. O desafio era reduzir [número] etapas em um fluxo de uso que as pessoas repetem todos os dias.', artifacts: ['Fluxos', 'Telas', 'Especificação'], year: '[ano]', role: '[função]' },
    { id: 'identidade-evento', name: '[Nome do projeto 3]', category: 'Identidade', tag: 'Identidade visual', description: 'Identidade para [evento ou marca], com sistema de cores, tipografia e aplicações impressas e digitais pensadas para [contexto].', artifacts: ['Logotipo', 'Guia visual', 'Aplicações'], year: '[ano]', role: '[função]' },
  ]
  return {
    fetchCategories: vi.fn().mockResolvedValue([
      { id: 'web', name: 'Web', slug: 'web', order: 0, active: true },
      { id: 'mobile', name: 'Mobile', slug: 'mobile', order: 1, active: true },
      { id: 'identidade', name: 'Identidade', slug: 'identidade', order: 2, active: true },
    ]),
    fetchProjects: vi.fn().mockResolvedValue(
      projects.map((project, index) => ({
        id: project.id,
        slug: project.id,
        name: project.name,
        category: { id: project.category.toLowerCase(), name: project.category, slug: project.category.toLowerCase() },
        tag: project.tag,
        description: project.description,
        artifacts: project.artifacts.map((a) => ({ name: a, url: '' })),
        year: project.year,
        role: project.role,
        coverUrl: null,
        repositoryUrl: null,
        order: index,
        published: true,
      })),
    ),
  }
})

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

function projectList() {
  return screen.getByRole('list', { name: 'Lista de projetos' })
}

describe('navegação', () => {
  it('abre a aba Sobre por padrão', () => {
    renderAt('/')

    expect(screen.getByRole('heading', { level: 1, name: /sobre\s*mim/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ver projetos/i })).toHaveAttribute('href', '/projetos')
    expect(screen.getByRole('link', { name: /enviar mensagem/i })).toHaveAttribute('href', '/contato')
  })

  it('exibe o retrato real no hero, sem placeholder', () => {
    const { container } = renderAt('/')

    const portrait = screen.getByRole('img', { name: /retrato de/i })
    expect(portrait.tagName).toBe('IMG')
    expect(portrait).toHaveClass('portrait-image')
    expect(container.querySelector('.photo-placeholder')).toBeNull()
  })

  it('navega entre as três abas', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(screen.getByRole('link', { name: 'Projetos' }))
    expect(screen.getByRole('heading', { level: 1, name: /meus\s*projetos/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Contato' }))
    expect(screen.getByRole('heading', { level: 1, name: /vamos\s*conversar/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /enviar mensagem/i })).toBeInTheDocument()
  })

  it('redireciona rotas desconhecidas para a aba Sobre', () => {
    renderAt('/nao-existe')
    expect(screen.getByRole('heading', { level: 1, name: /sobre\s*mim/i })).toBeInTheDocument()
  })
})

describe('projetos', () => {
  it('mostra imagem, descrição e artefatos em cada projeto', async () => {
    renderAt('/projetos')

    const expected = [
      { name: '[Nome do projeto 1]', description: 'Plataforma para [público] encontrar e acompanhar' },
      { name: '[Nome do projeto 2]', description: 'App de [domínio] com foco em [objetivo].' },
      { name: '[Nome do projeto 3]', description: 'Identidade para [evento ou marca]' },
    ]

    for (const item of expected) {
      const title = await screen.findByRole('heading', { level: 2, name: item.name })
      const card = title.closest('.card')

      expect(card).not.toBeNull()
      const scope = within(card as HTMLElement)
      expect(scope.getByRole('img', { name: `Imagem do projeto ${item.name}` })).toBeInTheDocument()
      expect(card).toHaveTextContent(item.description)

      const artifacts = scope.getByRole('list', { name: `Artefatos de ${item.name}` })
      expect(within(artifacts).getAllByRole('listitem')).toHaveLength(3)
    }
  })

  it('filtra os projetos pela categoria selecionada', async () => {
    const user = userEvent.setup()
    renderAt('/projetos')

    await screen.findByRole('heading', { level: 2, name: '[Nome do projeto 1]' })
    expect(within(projectList()).getAllByRole('heading', { level: 2 })).toHaveLength(3)

    await user.click(screen.getByRole('button', { name: 'Mobile' }))
    expect(await within(projectList()).findAllByRole('heading', { level: 2 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2, name: '[Nome do projeto 2]' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: '[Nome do projeto 1]' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Todos' }))
    expect(await within(projectList()).findAllByRole('heading', { level: 2 })).toHaveLength(3)
  })
})

describe('contato', () => {
  it('oferece um link mailto com assunto padrão', () => {
    renderAt('/contato')

    const link = screen.getByRole('link', { name: /enviar mensagem/i })
    expect(link).toHaveAttribute('href', expect.stringContaining('mailto:'))

    const url = new URL(link.getAttribute('href') ?? '')
    expect(url.searchParams.get('subject')).toBe('[Assunto]')
  })

  it('preenche o mailto com assunto e corpo digitados', async () => {
    const user = userEvent.setup()
    renderAt('/contato')

    await user.type(screen.getByLabelText(/^nome$/i), 'Ana Lima')
    await user.type(screen.getByLabelText(/assunto/i), 'Novo projeto')
    await user.type(screen.getByLabelText(/mensagem/i), 'Gostaria de conversar sobre um site.')

    const url = new URL(screen.getByRole('link', { name: /enviar mensagem/i }).getAttribute('href') ?? '')
    expect(url.searchParams.get('subject')).toBe('Novo projeto')
    expect(url.searchParams.get('body')).toContain('Nome: Ana Lima')
    expect(url.searchParams.get('body')).toContain('Gostaria de conversar sobre um site.')
  })
})
