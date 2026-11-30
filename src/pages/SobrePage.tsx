import portrait from '../assets/portrait.jpg'
import { Accent } from '../components/atoms/Accent'
import { ButtonLink } from '../components/molecules/ButtonLink'
import { AboutDetails } from '../components/organisms/AboutDetails'
import { HeroSection } from '../components/organisms/HeroSection'
import { StatsSection } from '../components/organisms/StatsSection'
import { PageFrame } from '../components/templates/PageFrame'

const stats = [
  { value: '[00]', label: 'Anos de experiência' },
  { value: '[00]', label: 'Projetos entregues' },
  { value: '[00]', label: 'Clientes / times' },
]

export function SobrePage() {
  return (
    <PageFrame className="page-sobre">
      <HeroSection
        eyebrow="01 — Apresentação"
        title={<>Sobre{' '}<br /><Accent>mim.</Accent></>}
        description="Eu transformo ideias em interfaces claras e funcionais. Trabalho com [principal tecnologia] em produtos de [tipo de produto] e gosto de resolver problemas com poucas peças bem encaixadas."
        actions={
          <>
            <ButtonLink to="/projetos">Ver projetos →</ButtonLink>
            <ButtonLink to="/contato" variant="ghost">Enviar mensagem</ButtonLink>
          </>
        }
        imageSrc={portrait}
        imageAlt="Retrato de [Seu nome]"
      />
      <AboutDetails />
      <StatsSection items={stats} />
    </PageFrame>
  )
}
