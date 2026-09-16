'use client'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

const TIARIS_URL = 'https://tiaris.ai/'

export default function TiarisLink({
  placement,
  className,
  children
}: {
  placement: string
  className?: string
  children: React.ReactNode
}) {
  const href = `${TIARIS_URL}?utm_source=ntwo&utm_medium=website&utm_campaign=tiaris-launch&utm_content=${placement}`

  const handleClick = () => {
    window.gtag?.('event', 'tiaris_click', { placement })
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}
