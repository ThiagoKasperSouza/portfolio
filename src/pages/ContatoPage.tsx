import { Accent } from '../components/atoms/Accent'
import { ContactChannels } from '../components/organisms/ContactChannels'
import { ContactForm } from '../components/organisms/ContactForm'
import { ContactIntro } from '../components/organisms/ContactIntro'
import { PageFrame } from '../components/templates/PageFrame'

export function ContatoPage() {
  return (
    <PageFrame className="page-contato">
      <ContactIntro
        eyebrow="03 — Contato"
        title={<>Vamos <Accent>conversar?</Accent></>}
        description="Tem uma ideia, uma vaga ou uma pergunta? Deixe uma mensagem ou me encontre em um dos canais abaixo."
      />
      <div className="contact-grid">
        <ContactChannels />
        <ContactForm />
      </div>
    </PageFrame>
  )
}
