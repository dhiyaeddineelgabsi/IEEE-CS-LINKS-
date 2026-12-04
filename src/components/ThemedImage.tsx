interface ThemedImageProps {
  light: string
  dark: string
  alt: string
  className?: string
}

/** Shows the dark-background (white) variant of a logo when the dark theme is active. */
export default function ThemedImage({ light, dark, alt, className }: ThemedImageProps) {
  return (
    <>
      <img src={light} alt={alt} className={`dark:hidden ${className ?? ''}`} />
      <img src={dark} alt={alt} aria-hidden={undefined} className={`hidden dark:block ${className ?? ''}`} />
    </>
  )
}
