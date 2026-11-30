type Props = {
  src: string
  alt: string
  className?: string
}

export function PortraitImage({ src, alt, className = '' }: Props) {
  return (
    <img
      className={`portrait-image${className ? ` ${className}` : ''}`}
      src={src}
      alt={alt}
    />
  )
}
