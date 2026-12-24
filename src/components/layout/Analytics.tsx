import { useEffect } from 'react'

export function Analytics() {
  const domain = import.meta.env.VITE_ANALYTICS_DOMAIN?.trim()

  useEffect(() => {
    if (!domain) return

    const existing = document.querySelector('script[data-plausible="true"]')
    if (existing) return

    const script = document.createElement('script')
    script.defer = true
    script.dataset.domain = domain
    script.dataset.plausible = 'true'
    script.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [domain])

  return null
}
