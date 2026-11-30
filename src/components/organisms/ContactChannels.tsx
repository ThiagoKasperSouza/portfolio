import { SectionHeading } from '../atoms/SectionHeading'
import { ContactChannel } from '../molecules/ContactChannel'

const channels = [
  { icon: '@', label: 'E-mail', value: '[seu@email.com]' },
  { icon: 'in', label: 'LinkedIn', value: '[linkedin.com/in/seu-perfil]' },
  { icon: 'gh', label: 'GitHub', value: '[github.com/seu-usuario]' },
]

export function ContactChannels() {
  return (
    <section>
      <SectionHeading>Canais</SectionHeading>
      <ul className="contact-list">
        {channels.map((channel) => <ContactChannel key={channel.label} {...channel} />)}
      </ul>
      <p className="small">Resposta em até [prazo] dias úteis.</p>
    </section>
  )
}
