import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from './App'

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

    const portrait = screen.getByRole('img', { name: 'Retrato de [Seu nome]' })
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
    expect(screen.getByRole('button', { name: /enviar mensagem/i })).toBeInTheDocument()
  })

  it('redireciona rotas desconhecidas para a aba Sobre', () => {
    renderAt('/nao-existe')
    expect(screen.getByRole('heading', { level: 1, name: /sobre\s*mim/i })).toBeInTheDocument()
  })
})

describe('projetos', () => {
  it('mostra imagem, descrição e artefatos em cada projeto', () => {
    renderAt('/projetos')

    const expected = [
      { name: '[Nome do projeto 1]', description: 'Plataforma para [público] encontrar e acompanhar' },
      { name: '[Nome do projeto 2]', description: 'App de [domínio] com foco em [objetivo].' },
      { name: '[Nome do projeto 3]', description: 'Identidade para [evento ou marca]' },
    ]

    for (const item of expected) {
      const title = screen.getByRole('heading', { level: 2, name: item.name })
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

    expect(within(projectList()).getAllByRole('heading', { level: 2 })).toHaveLength(3)

    await user.click(screen.getByRole('button', { name: 'Mobile' }))
    expect(within(projectList()).getAllByRole('heading', { level: 2 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2, name: '[Nome do projeto 2]' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: '[Nome do projeto 1]' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Todos' }))
    expect(within(projectList()).getAllByRole('heading', { level: 2 })).toHaveLength(3)
  })
})

describe('contato', () => {
  it('valida os campos obrigatórios e o formato do e-mail', async () => {
    const user = userEvent.setup()
    renderAt('/contato')

    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))

    expect(screen.getByText('Informe seu nome.')).toBeInTheDocument()
    expect(screen.getByText('Informe seu e-mail.')).toBeInTheDocument()
    expect(screen.getByText('Informe o assunto.')).toBeInTheDocument()
    expect(screen.getByText('Escreva uma mensagem.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    await user.type(screen.getByLabelText(/e-mail/i), 'email-invalido')
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    expect(screen.getByText('Informe um e-mail válido.')).toBeInTheDocument()
  })

  it('confirma o envio e limpa o formulário quando os dados são válidos', async () => {
    const user = userEvent.setup()
    renderAt('/contato')

    await user.type(screen.getByLabelText(/^nome$/i), 'Ana Lima')
    await user.type(screen.getByLabelText(/e-mail/i), 'ana@example.com')
    await user.type(screen.getByLabelText(/assunto/i), 'Novo projeto')
    await user.type(screen.getByLabelText(/mensagem/i), 'Gostaria de conversar sobre um site.')
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))

    expect(screen.getByRole('status')).toHaveTextContent('Mensagem enviada. Obrigado, Ana Lima!')
    expect(screen.getByLabelText(/^nome$/i)).toHaveValue('')
    expect(screen.getByLabelText(/e-mail/i)).toHaveValue('')
    expect(screen.queryByText('Informe seu nome.')).not.toBeInTheDocument()
  })
})
