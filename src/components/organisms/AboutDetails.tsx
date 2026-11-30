import { SectionHeading } from '../atoms/SectionHeading'
import { SectionLabel } from '../atoms/SectionLabel'
import { SkillList } from '../molecules/SkillList'

const skills = ['React', 'Angular', 'Python', 'Node.js','Java', 'Typescript', 'Docker','Metodologias Ágeis']

export function AboutDetails() {
  return (
    <section className="columns">
      <div className="stack">
        <SectionHeading>Minha trajetória</SectionHeading>
        <p className="lead">
          Comecei concluindo um técnico em Mecânica e há 3 anos trabalho com desenvolvimento de software. Hoje atuo no Frontend e Backend, cuidando do produto do primeiro rascunho até a entrega.
        </p>
        <p className="lead">Fora do trabalho, me interesso pela cultura maker e por como as pessoas usam ferramentas no dia a dia.</p>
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
