import { Link } from 'react-router-dom'

const skills = ['[Tecnologia 1]', '[Tecnologia 2]', '[Tecnologia 3]', '[Tecnologia 4]', '[Ferramenta de design]', '[Metodologia]']

export function Sobre() {
  return (
    <div className="page page-sobre">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">01 — Apresentação</p>
          <h1 className="h1">Sobre{' '}<br /><span className="accent-text">mim.</span></h1>
          <p className="lead">
            Eu transformo ideias em interfaces claras e funcionais. Trabalho com [principal tecnologia] em produtos de [tipo de produto] e gosto de resolver problemas com poucas peças bem encaixadas.
          </p>
          <div className="actions">
            <Link className="btn btn-primary" to="/projetos">Ver projetos →</Link>
            <Link className="btn btn-ghost" to="/contato">Enviar mensagem</Link>
          </div>
        </div>
        <div className="photo-placeholder" role="img" aria-label="Espaço reservado para foto">
          <span>Foto / retrato</span>
        </div>
      </section>

      <section className="columns">
        <div className="stack">
          <h2 className="h2">Minha trajetória</h2>
          <p className="lead">
            Comecei em [contexto inicial] e há [número] anos trabalho com [área]. Hoje atuo entre [disciplina A] e [disciplina B], cuidando do produto do primeiro rascunho até a entrega.
          </p>
          <p className="lead">Fora do trabalho, me interesso por [hobby ou tema] e por como as pessoas usam ferramentas no dia a dia.</p>
        </div>
        <div className="stack">
          <p className="section-label">Ferramentas e habilidades</p>
          <ul className="chips" aria-label="Ferramentas e habilidades">
            {skills.map((skill) => <li className="chip" key={skill}>{skill}</li>)}
          </ul>
          <p className="section-label">O que eu faço</p>
          <p className="small"><strong>Produto digital</strong> — definição de escopo, interface e entrega.</p>
          <p className="small"><strong>Sistemas visuais</strong> — componentes, padrões e documentação.</p>
          <p className="small"><strong>Prototipação</strong> — fluxos navegáveis para validar ideias.</p>
        </div>
      </section>

      <section className="stats" aria-label="Números">
        <div className="stat"><b>[00]</b><span>Anos de experiência</span></div>
        <div className="stat"><b>[00]</b><span>Projetos entregues</span></div>
        <div className="stat"><b>[00]</b><span>Clientes / times</span></div>
      </section>
    </div>
  )
}
