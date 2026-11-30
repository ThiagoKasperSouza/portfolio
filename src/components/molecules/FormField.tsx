import type { ChangeEventHandler } from 'react'
import { FieldError } from '../atoms/FieldError'
import { FieldLabel } from '../atoms/FieldLabel'
import { TextArea } from '../atoms/TextArea'
import { TextInput } from '../atoms/TextInput'

type Props = {
  id: string
  label: string
  name: string
  value: string
  placeholder: string
  onChange: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  error?: string
  multiline?: boolean
  type?: string
}

export function FormField({ id, label, name, value, placeholder, onChange, error, multiline, type }: Props) {
  const errorId = `${id}-error`
  const shared = {
    id,
    name,
    value,
    placeholder,
    onChange,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className="field">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {multiline ? <TextArea {...shared} /> : <TextInput {...shared} type={type} />}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  )
}
