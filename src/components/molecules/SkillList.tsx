import { Chip } from '../atoms/Chip'
import { ChipList } from './ChipList'

export function SkillList({ skills }: { skills: string[] }) {
  return (
    <ChipList label="Ferramentas e habilidades">
      {skills.map((skill) => <Chip as="li" key={skill}>{skill}</Chip>)}
    </ChipList>
  )
}
