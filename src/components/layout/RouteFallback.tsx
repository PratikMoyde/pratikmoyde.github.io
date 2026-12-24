import { uiCopy } from '../../data/nav'

export function RouteFallback() {
  return (
    <div
      className="mx-auto min-h-[calc(100dvh-var(--nav-height))] w-full max-w-5xl px-[var(--space-page)] py-16"
      role="status"
    >
      <p className="m-0 text-muted">{uiCopy.routeLoading}</p>
    </div>
  )
}
