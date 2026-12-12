import { services, modes } from '~~/app/data/services'
import { news } from '~~/app/data/news'
import { courses } from '~~/app/data/courses'
import { guides } from '~~/app/data/guides'

// Built from the same data as the pages, so a new service or post is listed
// automatically. The internal page (/intranet) is intentionally left out.
const staticPaths = [
  '/', '/portafolio-de-servicios', '/cursos-y-formaciones', '/clientes', '/actualidad', '/guias',
  '/empresa', '/empresa/equipo', '/empresa/sistema-de-gestion-integrado', '/contratistas', '/contacto', '/pqrs',
  '/accesibilidad', '/politica-de-cookies',
]

// English lives under /en with the same slugs; each URL lists both versions.
const inLang = (path: string, lang: Lang) => (lang === 'es' ? path : path === '/' ? '/en' : `/en${path}`)

// Only dated entries (news posts) carry <lastmod>; a build date on every deploy
// would teach search engines to ignore it.

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const entries = [
    ...staticPaths.map((path) => ({ path })),
    ...services.map((s) => ({ path: `/portafolio-de-servicios/${s.slug}` })),
    ...courses.map((c) => ({ path: `/cursos-y-formaciones/${c.slug}` })),
    ...modes.flatMap((m) => [{ path: `/servicios/${m.id}` }, ...services.map((s) => ({ path: `/servicios/${m.id}/${s.slug}` }))]),
    ...news.map((n) => ({ path: `/actualidad/${n.slug}`, lastmod: n.date })),
    ...guides.map((g) => ({ path: `/guias/${g.slug}`, lastmod: g.date })),
  ]
  const urls = entries
    .flatMap((e) => langs.map((lang) => {
      const alternates = langs
        .map((l) => `<xhtml:link rel="alternate" hreflang="${langTag[l]}" href="${siteUrl}${inLang(e.path, l)}"/>`)
        .join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${e.path}"/>`
      const lastmod = 'lastmod' in e ? `<lastmod>${e.lastmod}</lastmod>` : ''
      return `  <url><loc>${siteUrl}${inLang(e.path, lang)}</loc>${lastmod}${alternates}</url>`
    }))
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
})
