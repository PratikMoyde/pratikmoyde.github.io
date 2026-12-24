import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { uiCopy } from '../../data/nav'
import { getFeaturedProjectBySlug } from '../../data/projects'
import {
  absoluteUrl,
  personJsonLd,
  projectSeoTitle,
  resolvedSiteUrl,
  siteCopy,
  siteDescription,
  siteName,
  siteTitle,
} from '../../data/site'
import { isPublicProjectText } from '../../lib/projectView'

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let node = document.head.querySelector(selector)
  if (!(node instanceof HTMLMetaElement) && !(node instanceof HTMLLinkElement)) {
    node = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    document.head.appendChild(node)
  }
  for (const [key, value] of Object.entries(attributes)) {
    node.setAttribute(key, value)
  }
}

function upsertJsonLd(data: unknown) {
  const id = 'person-jsonld'
  const existing = document.getElementById(id)
  const node =
    existing instanceof HTMLScriptElement ? existing : document.createElement('script')
  if (!(existing instanceof HTMLScriptElement)) {
    node.id = id
    node.type = 'application/ld+json'
    document.head.appendChild(node)
  }
  node.textContent = JSON.stringify(data)
}

export function DocumentHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const origin = resolvedSiteUrl()
    const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/)
    const project = projectMatch ? getFeaturedProjectBySlug(projectMatch[1]) : undefined
    const isNotFound = pathname !== '/' && !project
    const title = project
      ? (projectSeoTitle(project.slug) ?? siteTitle())
      : isNotFound
        ? `${uiCopy.notFoundTitle} · ${siteName()}`
        : siteTitle()
    const description =
      project && isPublicProjectText(project.overview) ? project.overview : siteDescription()
    const canonical = absoluteUrl(project ? `/projects/${project.slug}` : isNotFound ? pathname : '/', origin)
    const image = absoluteUrl(siteCopy.ogImagePath, origin)

    document.title = title
    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('link[rel="canonical"]', { rel: 'canonical', href: canonical })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: siteCopy.ogImageAlt })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })
    upsertJsonLd(personJsonLd(origin))
  }, [pathname])

  return null
}
