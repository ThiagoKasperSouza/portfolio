type Props = {
  icon: string
  label: string
  value: string
}

export function ContactChannel({ icon, label, value }: Props) {
  return (
    <li className="contact-row">
      <span className="contact-icon" aria-hidden="true">{icon}</span>
      <div>
        <b>{label}</b>
        <span>{value}</span>
      </div>
    </li>
  )
}
