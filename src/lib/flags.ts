import type { ComponentType, SVGAttributes } from 'react'

export type FlagIcon = ComponentType<SVGAttributes<SVGSVGElement>>

type FlagModule = Record<string, FlagIcon>

let flagsPromise: Promise<FlagModule> | undefined
const flagCache = new Map<string, FlagIcon | null>()

function loadFlagModule(): Promise<FlagModule> {
  if (!flagsPromise) {
    flagsPromise = import('country-flag-icons/react/3x2').then((module) => {
      const flags: FlagModule = {}
      for (const [key, value] of Object.entries(module)) {
        if (typeof value === 'function') flags[key] = value as FlagIcon
      }
      return flags
    })
  }
  return flagsPromise
}

export async function loadFlag(iso: string): Promise<FlagIcon | null> {
  const cached = flagCache.get(iso)
  if (cached !== undefined) return cached

  const flags = await loadFlagModule()
  const Flag = flags[iso] ?? null
  flagCache.set(iso, Flag)
  return Flag
}
