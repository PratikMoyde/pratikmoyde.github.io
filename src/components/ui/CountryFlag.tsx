import { useEffect, useState } from 'react'
import { loadFlag, type FlagIcon } from '../../lib/flags'

type CountryFlagProps = {
  iso: string
}

export function CountryFlag({ iso }: CountryFlagProps) {
  const [Flag, setFlag] = useState<FlagIcon | null>(null)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    let cancelled = false

    void loadFlag(iso).then((next) => {
      if (cancelled) return
      if (next) setFlag(() => next)
      else setMissing(true)
    })

    return () => {
      cancelled = true
    }
  }, [iso])

  if (Flag) {
    return <Flag aria-hidden="true" className="phone-flag" focusable="false" />
  }

  return (
    <span className="phone-flag-fallback" aria-hidden="true">
      {missing ? iso : ''}
    </span>
  )
}
