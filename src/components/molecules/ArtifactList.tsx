import { Chip } from '../atoms/Chip'
import { ChipList } from './ChipList'

type Props = {
  projectName: string
  artifacts: string[]
}

export function ArtifactList({ projectName, artifacts }: Props) {
  return (
    <ChipList label={`Artefatos de ${projectName}`}>
      {artifacts.map((artifact) => <Chip as="li" variant="file" key={artifact}>{artifact}</Chip>)}
    </ChipList>
  )
}
