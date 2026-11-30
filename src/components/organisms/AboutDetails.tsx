import { SectionHeading } from '../atoms/SectionHeading'
import { SectionLabel } from '../atoms/SectionLabel'
import { SkillList } from '../molecules/SkillList'

const skills = ['[Tecnologia 1]', '[Tecnologia 2]', '[Tecnologia 3]', '[Tecnologia 4]', '[Ferramenta de design]', '[Metodologia]']

export function AboutDetails() {
  return (
    <section className="columns">
      <div className="stack">
        <SectionHeading>Minha trajetória</SectionHeading>
        <p className="lead">
          Comecei em [contexto inicial] e há [número] anos trabalho com [área]. Hoje atuo entre [disciplina A] e [disciplina B], cuidando do produto do primeiro rascunho até a entrega.
        </p>
        <p className="lead">Fora do trabalho, me interesso por [hobby ou tema] e por como as pessoas usam ferramentas no dia a dia.</p>
      </div>
      <div className="stack">
        <SectionLabel>Ferramentas e habilidades</SectionLabel>
        <SkillList skills={skills} />
        <SectionLabel>O que eu faço</SectionLabel>
        <p className="small"><strong>Produto digital</strong> — definição de escopo, interface e entrega.</p>
        <p className="small"><strong>Sistemas visuais</strong> — componentes, padrões e documentação.</p>
        <p className="small"><strong>Prototipação</strong> — fluxos navegáveis para validar ideias.</p>
      </div>
    </section>
  )
}
