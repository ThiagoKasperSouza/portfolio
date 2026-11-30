import { SectionHeading } from '../atoms/SectionHeading'
import { ContactChannel } from '../molecules/ContactChannel'

const channels = [
  { icon: '@', label: 'E-mail', value: 'thiagokaspersouza@gmail.com' },
  { icon: 'in', label: 'LinkedIn', value: 'https://www.linkedin.com/in/thiago-kasper-de-souza-91318b433' },
  { icon: 'gh', label: 'GitHub', value: 'https://github.com/ThiagoKasperSouza' },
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
