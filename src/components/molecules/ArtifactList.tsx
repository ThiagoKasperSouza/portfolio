import { Chip } from '../atoms/Chip'
import { ChipList } from './ChipList'

type Artifact = { name: string; url?: string }

type Props = {
  projectName: string
  artifacts: Array<string | Artifact>
}

export function ArtifactList({ projectName, artifacts }: Props) {
  return (
    <ChipList label={`Artefatos de ${projectName}`}>
      {artifacts.map((artifact, index) => {
        const name = typeof artifact === 'string' ? artifact : artifact.name
        const url = typeof artifact === 'string' ? '' : artifact.url
        return (
          <Chip as="li" variant="file" key={`${name}-${index}`}>
            {url ? <a href={url} target="_blank" rel="noreferrer">{name}</a> : name}
          </Chip>
        )
      })}
    </ChipList>
  )
}
