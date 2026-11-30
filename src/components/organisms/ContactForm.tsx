import { useState, type ChangeEvent } from 'react'
import { SectionHeading } from '../atoms/SectionHeading'
import { FormField } from '../molecules/FormField'
import { MailtoLink } from '../molecules/MailtoLink'

type FieldName = 'nome' | 'email' | 'assunto' | 'mensagem'
type FormValues = Record<FieldName, string>

const emptyForm: FormValues = { nome: '', email: '', assunto: '', mensagem: '' }
const destination = 'thiagokaspersouza@gmail.com'

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyForm)

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const subject = values.assunto.trim() || '[Assunto]'
  const body = [
    values.nome.trim() ? `Nome: ${values.nome.trim()}` : '',
    values.mensagem.trim(),
  ].filter(Boolean).join('\n\n')

  return (
    <section>
      <SectionHeading>Ou escreva aqui</SectionHeading>
      <div className="form">
        <FormField id="nome" label="Nome" name="nome" type="text" placeholder="Seu nome"
          value={values.nome} onChange={handleChange} />
        <FormField id="email" label="E-mail" name="email" type="email" placeholder="voce@empresa.com"
          value={values.email} onChange={handleChange} />
        <FormField id="assunto" label="Assunto" name="assunto" type="text" placeholder="Sobre o que vamos falar?"
          value={values.assunto} onChange={handleChange} />
        <FormField id="mensagem" label="Mensagem" name="mensagem" placeholder="Conte um pouco sobre o projeto..."
          value={values.mensagem} onChange={handleChange} multiline />
        <MailtoLink email={destination} subject={subject} body={body}>Enviar mensagem</MailtoLink>
        <p className="small form-note">Abrirá seu aplicativo de e-mail com a mensagem preenchida.</p>
      </div>
    </section>
  )
}
