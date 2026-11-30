import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Button } from '../atoms/Button'
import { SectionHeading } from '../atoms/SectionHeading'
import { FormField } from '../molecules/FormField'

type FieldName = 'nome' | 'email' | 'assunto' | 'mensagem'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, string>>

const emptyForm: FormValues = { nome: '', email: '', assunto: '', mensagem: '' }

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.nome.trim()) errors.nome = 'Informe seu nome.'
  if (!values.email.trim()) errors.email = 'Informe seu e-mail.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Informe um e-mail válido.'
  if (!values.assunto.trim()) errors.assunto = 'Informe o assunto.'
  if (!values.mensagem.trim()) errors.mensagem = 'Escreva uma mensagem.'

  return errors
}

export function ContactForm() {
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
    <section>
      <SectionHeading>Ou escreva aqui</SectionHeading>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField id="nome" label="Nome" name="nome" type="text" placeholder="Seu nome"
          value={values.nome} onChange={handleChange} error={errors.nome} />
        <FormField id="email" label="E-mail" name="email" type="email" placeholder="voce@empresa.com"
          value={values.email} onChange={handleChange} error={errors.email} />
        <FormField id="assunto" label="Assunto" name="assunto" type="text" placeholder="Sobre o que vamos falar?"
          value={values.assunto} onChange={handleChange} error={errors.assunto} />
        <FormField id="mensagem" label="Mensagem" name="mensagem" placeholder="Conte um pouco sobre o projeto..."
          value={values.mensagem} onChange={handleChange} error={errors.mensagem} multiline />
        <Button type="submit">Enviar mensagem</Button>
        <p className="small form-note">Ao enviar, você concorda em ser contatado por e-mail.</p>
        {sentMessage && <p className="form-success" role="status">{sentMessage}</p>}
      </form>
    </section>
  )
}
