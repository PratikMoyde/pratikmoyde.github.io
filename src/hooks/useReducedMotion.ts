import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** Wrapper around the shared reduced-motion hook. */
export function useReducedMotion(): boolean {
  return usePrefersReducedMotion()
}
