import portrait from '../assets/portrait.jpg'
import { Accent } from '../components/atoms/Accent'
import { ButtonLink } from '../components/molecules/ButtonLink'
import { AboutDetails } from '../components/organisms/AboutDetails'
import { HeroSection } from '../components/organisms/HeroSection'
import { StatsSection } from '../components/organisms/StatsSection'
import { PageFrame } from '../components/templates/PageFrame'

const stats = [
  { value: '03', label: 'Anos de experiência' },
  { value: '+10', label: 'Projetos em que contribuiu' },
  { value: '06', label: 'Clientes / times' },
]

export function SobrePage() {
  return (
    <PageFrame className="page-sobre">
      <HeroSection
        eyebrow="01 — Apresentação"
        title={<>Sobre{' '}<br /><Accent>mim.</Accent></>}
        description="Eu transformo ideias em interfaces intuitivas e funcionais. Trabalho com desenvolvimento de software em produtos de tecnologia e gosto de resolver problemas com poucas peças bem encaixadas."
        actions={
          <>
            <ButtonLink to="/projetos">Ver projetos →</ButtonLink>
            <ButtonLink to="/contato" variant="ghost">Enviar mensagem</ButtonLink>
          </>
        }
        imageSrc={portrait}
        imageAlt="Retrato de Thiago"
      />
      <AboutDetails />
      <StatsSection items={stats} />
    </PageFrame>
  )
}
