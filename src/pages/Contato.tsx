import { useState, type ChangeEvent, type FormEvent } from 'react'

type FieldName = 'nome' | 'email' | 'assunto' | 'mensagem'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, string>>

const emptyForm: FormValues = { nome: '', email: '', assunto: '', mensagem: '' }

const channels = [
  { icon: '@', label: 'E-mail', value: '[seu@email.com]' },
  { icon: 'in', label: 'LinkedIn', value: '[linkedin.com/in/seu-perfil]' },
  { icon: 'gh', label: 'GitHub', value: '[github.com/seu-usuario]' },
]

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.nome.trim()) errors.nome = 'Informe seu nome.'
  if (!values.email.trim()) errors.email = 'Informe seu e-mail.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Informe um e-mail válido.'
  if (!values.assunto.trim()) errors.assunto = 'Informe o assunto.'
  if (!values.mensagem.trim()) errors.mensagem = 'Escreva uma mensagem.'

  return errors
}

export function Contato() {
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sentMessage, setSentMessage] = useState('')

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setSentMessage('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSentMessage(`Mensagem enviada. Obrigado, ${values.nome.trim()}!`)
      setValues(emptyForm)
    }
  }

  return (
    <div className="page page-contato">
      <p className="eyebrow">03 — Contato</p>
      <h1 className="h1">Vamos <span className="accent-text">conversar?</span></h1>
      <p className="lead">Tem uma ideia, uma vaga ou uma pergunta? Deixe uma mensagem ou me encontre em um dos canais abaixo.</p>

      <div className="contact-grid">
        <section>
          <h2 className="h2">Canais</h2>
          <ul className="contact-list">
            {channels.map((channel) => (
              <li className="contact-row" key={channel.label}>
                <span className="contact-icon" aria-hidden="true">{channel.icon}</span>
                <div>
                  <b>{channel.label}</b>
                  <span>{channel.value}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="small">Resposta em até [prazo] dias úteis.</p>
        </section>

        <section>
          <h2 className="h2">Ou escreva aqui</h2>
          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="nome">Nome</label>
              <input id="nome" name="nome" type="text" value={values.nome} onChange={handleChange}
                placeholder="Seu nome" aria-invalid={Boolean(errors.nome)} aria-describedby={errors.nome ? 'nome-error' : undefined} />
              {errors.nome && <span className="field-error" id="nome-error">{errors.nome}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">E-mail</label>
              <input id="email" name="email" type="email" value={values.email} onChange={handleChange}
                placeholder="voce@empresa.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
              {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
            </div>
            <div className="field">
              <label htmlFor="assunto">Assunto</label>
              <input id="assunto" name="assunto" type="text" value={values.assunto} onChange={handleChange}
                placeholder="Sobre o que vamos falar?" aria-invalid={Boolean(errors.assunto)} aria-describedby={errors.assunto ? 'assunto-error' : undefined} />
              {errors.assunto && <span className="field-error" id="assunto-error">{errors.assunto}</span>}
            </div>
            <div className="field">
              <label htmlFor="mensagem">Mensagem</label>
              <textarea id="mensagem" name="mensagem" value={values.mensagem} onChange={handleChange}
                placeholder="Conte um pouco sobre o projeto..." aria-invalid={Boolean(errors.mensagem)} aria-describedby={errors.mensagem ? 'mensagem-error' : undefined} />
              {errors.mensagem && <span className="field-error" id="mensagem-error">{errors.mensagem}</span>}
            </div>
            <button className="btn btn-primary" type="submit">Enviar mensagem</button>
            <p className="small form-note">Ao enviar, você concorda em ser contatado por e-mail.</p>
            {sentMessage && <p className="form-success" role="status">{sentMessage}</p>}
          </form>
        </section>
      </div>
    </div>
  )
}
