import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { news } from './app/data/news'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? 'https://www.trainingcorporation.com.co'

const permanent = (to: string) => ({ redirect: { to, statusCode: 301 as const } })

// Old WordPress URLs that moved in the redesign.
const legacyRedirects = {
  '/contact': permanent('/contacto'),
  '/pqr': permanent('/pqrs'),
  // Old job-posting page ("Convocatoria de empleo").
  '/director-regional': permanent('/contacto'),
  '/servicios': permanent('/portafolio-de-servicios'),
  // Old portfolio pages by business unit, now the service explorer.
  '/portafolio-de-servicios/auditoria-y-evaluacion': permanent('/servicios/auditoria'),
  '/portafolio-de-servicios/gestion-organizacional': permanent('/servicios/consultoria'),
  '/gestion-de-activos': permanent('/portafolio-de-servicios/gestion-de-activos'),
  // Documents replaced by the versions the company sent on 2026-11-02.
  '/docs/licenciaSST.pdf': permanent('/docs/certificados/licencia-sst-2025.pdf'),
  '/docs/Proteccion-datos.pdf': permanent('/docs/sgi/manual-proteccion-datos-personales.pdf'),
  '/docs/REGLAMENTO DE HIGIENE Y SEGURIDAD - 2024.pdf': permanent('/docs/sgi/reglamento-higiene-seguridad-2026.pdf'),
  '/wp-content/uploads/2024/07/Formato-Cuenta-de-Cobro-Ext-TC.xls': permanent('/docs/contratistas/formato-cuenta-de-cobro.xls'),
  '/wp-content/uploads/2024/12/Manual de contratistas y proveedores V1 (2).pdf': permanent('/docs/contratistas/manual-contratistas-proveedores.pdf'),
  // Documents reorganised into /docs/<category>/ (keep old URLs alive with 301s).
  '/docs/marco_legal1.pdf': permanent('/docs/boletines/2020-01-marco-legal-decreto-417.pdf'),
  '/docs/marco_legal2.pdf': permanent('/docs/boletines/2020-02-marco-legal-decreto-1076.pdf'),
  '/docs/marco_legal3.pdf': permanent('/docs/boletines/2020-03-proveedores-y-contratistas.pdf'),
  '/docs/marco_legal4.pdf': permanent('/docs/boletines/2020-04-ejercicio-y-alimentacion.pdf'),
  '/docs/calidad_vida.pdf': permanent('/docs/boletines/2021-05-calidad-de-vida.pdf'),
  '/docs/estilo_vida1.pdf': permanent('/docs/boletines/2022-01-estilo-de-vida-saludable.pdf'),
  '/docs/estilo_vida2.pdf': permanent('/docs/boletines/2022-02-requisitos-legales.pdf'),
  '/docs/b3_riesgo.pdf': permanent('/docs/boletines/2022-03-riesgo-biologico.pdf'),
  '/docs/b4_ergonomia.pdf': permanent('/docs/boletines/2022-04-higiene-postural.pdf'),
  '/docs/b5_riesgo.pdf': permanent('/docs/boletines/2022-05-riesgo-publico.pdf'),
  '/docs/b6_sgi.pdf': permanent('/docs/boletines/2022-06-participacion-y-consulta-sgi.pdf'),
  '/wp-content/uploads/2023/12/Bl07-Proposito-empresarial-y-Objetivo-SGI.pdf': permanent('/docs/boletines/2023-07-proposito-empresarial.pdf'),
  '/wp-content/uploads/2023/12/Bl08-Sistema-Globalmente-Armonizado.pdf': permanent('/docs/boletines/2023-08-sistema-globalmente-armonizado.pdf'),
  '/wp-content/uploads/2023/12/Bl-9-Enfermedades-respiratorias.pdf': permanent('/docs/boletines/2023-09-enfermedades-respiratorias.pdf'),
  '/wp-content/uploads/2023/12/Bl-10-Consumo-alcohol-y-drogas.pdf': permanent('/docs/boletines/2023-10-consumo-alcohol-y-drogas.pdf'),
  '/wp-content/uploads/2023/12/Bl-11-riesgo-ergonomico.pdf': permanent('/docs/boletines/2023-11-riesgo-ergonomico.pdf'),
  '/wp-content/uploads/2024/12/BI - 01 - 2024 - Propósito empresarial y Objetivos SGI. (1).pdf': permanent('/docs/boletines/2024-01-proposito-empresarial-y-objetivos-sgi.pdf'),
  '/wp-content/uploads/2024/12/BI - 02 - 2024 - Importancia Orden y Aseo_.pdf': permanent('/docs/boletines/2024-02-orden-y-aseo.pdf'),
  '/wp-content/uploads/2024/12/BI - 03 - 2024 - Protocolo de emergencias.pdf': permanent('/docs/boletines/2024-03-protocolo-de-emergencias.pdf'),
  '/wp-content/uploads/2024/12/BI - 04 - 2024 - Manejo de sustancias químicas. .pdf': permanent('/docs/boletines/2024-04-manejo-de-sustancias-quimicas.pdf'),
  '/wp-content/uploads/2024/12/BI - 05 - 2024 - Pausas activas.pdf': permanent('/docs/boletines/2024-05-pausas-activas.pdf'),
  '/wp-content/uploads/2024/12/BI - 06 - 2024 - ¿Cómo gestionar el estrés.pdf': permanent('/docs/boletines/2024-06-gestion-del-estres.pdf'),
  '/wp-content/uploads/2024/12/BI - 07 - 2024 - Riesgos y peligros asociados a Ruido e Iluminación.pdf': permanent('/docs/boletines/2024-07-ruido-e-iluminacion.pdf'),
  '/wp-content/uploads/2024/12/Certificado-IAM-2024_page-0001.jpg': permanent('/docs/certificados/iam-miembro-corporativo-2024.jpg'),
  '/docs/TC-45001.pdf': permanent('/docs/certificados/iso-45001-2021.pdf'),
  '/docs/TRAINING CORPORATION 45001-2024.pdf': permanent('/docs/certificados/iso-45001-2024.pdf'),
  '/docs/TC-45001-NUEVO.pdf': permanent('/docs/certificados/iso-45001.pdf'),
  '/docs/TC-9001.pdf': permanent('/docs/certificados/iso-9001-2021.pdf'),
  '/docs/TRAINING CORPORATION 9001-2024.pdf': permanent('/docs/certificados/iso-9001-2024.pdf'),
  '/docs/TC-9001-NUEVO.pdf': permanent('/docs/certificados/iso-9001.pdf'),
  '/docs/LICENCIA SALUD TRAINING.PDF': permanent('/docs/certificados/licencia-salud-ocupacional.pdf'),
  '/docs/licencia-sst-2025.pdf': permanent('/docs/certificados/licencia-sst-2025.pdf'),
  '/docs/Reconocimiento_tc.pdf': permanent('/docs/certificados/reconocimiento-camara-comercio-bogota.pdf'),
  '/docs/reconocimiento_ccb.pdf': permanent('/docs/certificados/reconocimiento-camara-comercio-bogota.pdf'),
  '/docs/cuenta_cobro_archive.xls': permanent('/docs/contratistas/formato-cuenta-de-cobro-2020.xls'),
  '/docs/cuenta_cobro.xls': permanent('/docs/contratistas/formato-cuenta-de-cobro-anterior.xls'),
  '/docs/formato-cuenta-de-cobro.xls': permanent('/docs/contratistas/formato-cuenta-de-cobro.xls'),
  '/docs/formato.docx': permanent('/docs/contratistas/formato-retencion.docx'),
  '/docs/contratistas_proveedores.pdf': permanent('/docs/contratistas/manual-contratistas-proveedores-2020.pdf'),
  '/wp-content/uploads/2024/07/Manual-de-contratistas-y-proveedores.pdf': permanent('/docs/contratistas/manual-contratistas-proveedores-2024.pdf'),
  '/docs/manual-contratistas-proveedores.pdf': permanent('/docs/contratistas/manual-contratistas-proveedores.pdf'),
  '/docs/roles_responsablidades.pdf': permanent('/docs/contratistas/manual-roles-responsabilidades-2020.pdf'),
  '/wp-content/uploads/2023/12/4.-mapa_tc.pdf': permanent('/docs/empresa/mapa-de-presencia-2023.pdf'),
  '/docs/mapa_tc.pdf': permanent('/docs/empresa/mapa-de-presencia.pdf'),
  '/docs/presencia.pdf': permanent('/docs/empresa/presencia-nacional.pdf'),
  '/wp-content/uploads/2024/04/Brochure-Diplomado-Gestion-de-Activos-2024.pdf': permanent('/docs/formacion/diplomado-gestion-de-activos-2024.pdf'),
  '/docs/Brochure_Diplomado_Gestión_de_Activos_2025.pdf': permanent('/docs/formacion/diplomado-gestion-de-activos-2025.pdf'),
  '/wp-content/uploads/2023/12/1.-Brochure-diplomado-GA-2023.pdf': permanent('/docs/formacion/diplomado-gestion-de-activos-sector-electrico-2023.pdf'),
  '/docs/Gestion-activos_Archive.pdf': permanent('/docs/formacion/diplomado-gestion-de-activos-sector-electrico-anterior.pdf'),
  '/docs/Gestion-activos.pdf': permanent('/docs/formacion/diplomado-gestion-de-activos-sector-electrico.pdf'),
  '/wp-content/uploads/2025/05/Brochure-Diplomado-de-sostenibilidad-2025.pdf': permanent('/cursos-y-formaciones/diplomado-sostenibilidad'),
  '/docs/formacion/diplomado-sostenibilidad-2025.pdf': permanent('/cursos-y-formaciones/diplomado-sostenibilidad'),
  '/wp-content/uploads/2023/12/Brochure-Eficiencia-energetica-2022-2023.pdf': permanent('/docs/formacion/eficiencia-energetica-2022-2023.pdf'),
  '/wp-content/uploads/2022/11/Brochure-Eficiencia-energetica-2022.pdf': permanent('/docs/formacion/eficiencia-energetica-2022.pdf'),
  '/docs/fundamentos_auditores.pdf': permanent('/docs/formacion/fundamentos-auditores-gestion-de-activos.pdf'),
  '/wp-content/uploads/2023/12/Brochure-Gestion-de-Activos-digital-2022-2023.pdf': permanent('/docs/formacion/gestion-de-activos-2022-2023.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-de-GA-1.pdf': permanent('/docs/portafolios/gestion-de-activos.pdf'),
  '/wp-content/uploads/2024/03/PORTAFOLIO-HSEQ-CALIDAD-AMBIENTAL-SEGSST-1.pdf': permanent('/docs/portafolios/hseq.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-del-servicio-de-laboratorio-1.pdf': permanent('/docs/portafolios/laboratorio.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-del-servicio-de-seguridad-de-la-informacion-1.pdf': permanent('/docs/portafolios/seguridad-de-la-informacion.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-de-servicios-regulatorios-1.pdf': permanent('/docs/portafolios/servicios-regulatorios.pdf'),
  '/docs/GIZ_2011_en_CM_Toolkit_An Introduction_Module_FINAL_21.pdf': permanent('/docs/referencias/giz-quimicos-introduccion.pdf'),
  '/docs/CM_Toolkit_Module_1_Inventory_risk_assessment_new_neuac.pdf': permanent('/docs/referencias/giz-quimicos-modulo-1-inventario-y-evaluacion-de-riesgos.pdf'),
  '/docs/CM_Toolkit_Module_2_Managing the chemical riskvers ac 2111.pdf': permanent('/docs/referencias/giz-quimicos-modulo-2-gestion-del-riesgo-quimico.pdf'),
  '/docs/CM_Toolkit_Module_3_Hazardous_Waste_Management_29 07 2010_version_8_komplett_HFac.pdf': permanent('/docs/referencias/giz-quimicos-modulo-3-residuos-peligrosos.pdf'),
  '/docs/Proteccion-datos-archive.pdf': permanent('/docs/sgi/manual-proteccion-datos-personales-2022.pdf'),
  '/wp-content/uploads/2026/11/Manual-de-proteccion-de-datos-.pdf': permanent('/docs/sgi/manual-proteccion-datos-personales-extracto.pdf'),
  '/docs/manual-proteccion-datos-personales.pdf': permanent('/docs/sgi/manual-proteccion-datos-personales.pdf'),
  '/docs/Proposito empresarial  2020.pdf': permanent('/docs/sgi/proposito-empresarial-2020.pdf'),
  '/wp-content/uploads/2020/11/REGLAMENTO-DE-HIGIENE-Y-SEGURIDAD.pdf': permanent('/docs/sgi/reglamento-higiene-seguridad-2020.pdf'),
  '/docs/reglamento_higiene_seguridad.pdf': permanent('/docs/sgi/reglamento-higiene-seguridad-2022.pdf'),
  '/docs/reglamento-higiene-seguridad-2026.pdf': permanent('/docs/sgi/reglamento-higiene-seguridad-2026.pdf'),
  '/docs/relacionamiento_grupos_interes.pdf': permanent('/docs/sgi/relacionamiento-grupos-de-interes-2021.pdf'),
  '/wp-content/uploads/2020/11/40-Fundamentos-y-Calificacion-Auditores-en-la-Gestion-Activos.pdf': permanent('/docs/formacion/fundamentos-auditores-gestion-de-activos.pdf'),
  '/wp-content/uploads/2020/11/FORMATO-RETENCION-11.docx': permanent('/docs/contratistas/formato-retencion.docx'),
  '/wp-content/uploads/2020/11/Formato-Cuenta-de-Cobro-Ext-TC.xls': permanent('/docs/contratistas/formato-cuenta-de-cobro.xls'),
  '/wp-content/uploads/2020/11/MANUAL-DE-CONTRATISTAS-Y-PROVEEDORES.pdf': permanent('/docs/contratistas/manual-contratistas-proveedores.pdf'),
  '/wp-content/uploads/2020/11/Manual-de-Roles-y-Responsabilidades-Contratistas-Proveedores-servicios.pdf': permanent('/docs/contratistas/manual-roles-responsabilidades-2020.pdf'),
  '/wp-content/uploads/2024/03/PORTAFOLIO-HSEQ-CALIDAD-AMBIENTAL-SEGSST.pdf': permanent('/docs/portafolios/hseq.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-de-GA.pdf': permanent('/docs/portafolios/gestion-de-activos.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-de-servicios-regulatorios.pdf': permanent('/docs/portafolios/servicios-regulatorios.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-del-servicio-de-laboratorio.pdf': permanent('/docs/portafolios/laboratorio.pdf'),
  '/wp-content/uploads/2024/03/Portafolio-del-servicio-de-seguridad-de-la-informacion.pdf': permanent('/docs/portafolios/seguridad-de-la-informacion.pdf'),
  '/wp-content/uploads/2024/12/TRAINING-CORPORATION-45001.pdf': permanent('/docs/certificados/iso-45001-2024.pdf'),
  '/wp-content/uploads/2025/03/Brochure_Diplomado_Gestión_de_Activos_2025.pdf': permanent('/docs/formacion/diplomado-gestion-de-activos-2025.pdf'),
  // WordPress category archives.
  '/category/actualidad': permanent('/actualidad'),
  '/category/sin-categoria': permanent('/actualidad'),
  ...Object.fromEntries(news.filter((n) => n.legacySlug).map((n) => [`/${n.legacySlug}`, permanent(`/actualidad/${n.slug}`)])),
}

/**
 * Real 301s for the current host (LiteSpeed/Apache read .htaccess). The static
 * build alone can only answer old URLs with a meta refresh; search engines pass
 * ranking reliably through a 301. Canonical URLs have no trailing slash, so the
 * slash is dropped with a 301 and each path is served from its prerendered file.
 */
function htaccess() {
  const host = new URL(siteUrl).host
  // Use \s for spaces so Apache/LiteSpeed never split the RewriteRule pattern token.
  const esc = (path: string) => path.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s')
  const legacy = Object.entries(legacyRedirects)
    .map(([from, rule]) => `RewriteRule ^${esc(from)}/?$ ${rule.redirect.to} [R=301,L,NC]`)
  return [
    '# Generated by nuxt.config.ts at build time; edit legacyRedirects there.',
    'Options -MultiViews -Indexes',
    'DirectorySlash Off',
    'ErrorDocument 404 /404.html',
    'RewriteEngine On',
    '',
    '# One address: HTTPS and www.',
    'RewriteCond %{HTTPS} off [OR]',
    `RewriteCond %{HTTP_HOST} !^${host.replace(/\./g, '\\.')}$ [NC]`,
    `RewriteRule ^ https://${host}%{REQUEST_URI} [R=301,L]`,
    '',
    '# Nuxt Image keeps the source extension (.jpg/.png) on its WebP copies.',
    'RewriteRule ^_ipx/[^/]*f_webp - [T=image/webp]',
    '',
    '# Pages are revalidated on every visit so a deploy shows up at once.',
    '<FilesMatch "\\.html$">',
    '  Header set Cache-Control "no-cache"',
    '</FilesMatch>',
    '',
    '# Old WordPress URLs.',
    ...legacy,
    '',
    '# Dead WordPress system paths, feeds and tags: tell crawlers they are permanently gone.',
    'RewriteRule ^wp-includes/ - [G,L]',
    'RewriteRule ^wp-content/(plugins|themes)/ - [G,L]',
    'RewriteRule ^wordpress/ - [G,L]',
    'RewriteRule ^tag/ - [G,L]',
    'RewriteRule (^|/)feed/?$ - [G,L]',
    '',
    '# Form endpoints; on this static cPanel host they are answered by PHP.',
    'RewriteRule ^api/pqrs$ /api/pqrs.php [L]',
    'RewriteRule ^api/contacto$ /api/contacto.php [L]',
    '',
    '# No trailing slash (except the home page and real asset directories such as /_nuxt/).',
    'RewriteCond %{REQUEST_FILENAME} !-f',
    'RewriteCond %{REQUEST_FILENAME} !-d',
    'RewriteRule ^(.+)/$ /$1 [R=301,L]',
    '',
    '# Serve the prerendered page for a clean URL.',
    'RewriteCond %{DOCUMENT_ROOT}/$1/index.html -f',
    'RewriteRule ^(.+)$ /$1/index.html [L]',
    '',
  ].join('\n')
}

/**
 * Browser cache lifetimes, one .htaccess per folder. Files under _nuxt and
 * _fonts have content hashes in their names, so they never change in place;
 * images and documents keep their names when replaced, so they expire sooner.
 */
const cacheLifetimes: Record<string, string> = {
  _nuxt: 'public, max-age=31536000, immutable',
  _fonts: 'public, max-age=31536000, immutable',
  _ipx: 'public, max-age=2592000',
  images: 'public, max-age=2592000',
  docs: 'public, max-age=86400',
}

export default defineNuxtConfig({
  compatibilityDate: '2026-08-01',
  devtools: { enabled: true },

  modules: ['@nuxt/fonts', '@nuxt/image', '@vueuse/nuxt', '@nuxtjs/i18n'],

  // Spanish at the root (the original), English under /en. Page paths keep their
  // Spanish slugs in both languages, so every page has one stable address per
  // language. No automatic redirect by browser language: the visitor chooses.
  i18n: {
    locales: [
      { code: 'es', language: 'es', name: 'Español' },
      { code: 'en', language: 'en', name: 'English' },
    ],
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    baseUrl: siteUrl,
  },

  // Components are named by file (UiButton, BrandRing…), not by folder.
  components: [{ path: '~/components', pathPrefix: false }],

  css: ['~/assets/css/main.css'],

  // Keep Vite's default CSS code splitting: with cssCodeSplit off, Nuxt loses
  // track of which styles each page needs and pages render unstyled until reload.
  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    // A short fade between pages; the new page's header then plays its own entrance.
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'alternate', type: 'text/plain', title: 'LLMs', href: '/llms.txt' },
      ],
      meta: [{ name: 'theme-color', content: '#0072AF' }],
    },
  },

  runtimeConfig: {
    // Where PQRS submissions are forwarded (e.g. a Make/Zapier/Formspree webhook).
    contactWebhook: '',
    public: {
      siteUrl,
      // Staff tools linked from /intranet. Set at build time with
      // NUXT_PUBLIC_INTRANET_LICITDATA, _COTIZADOR and _PRESUPUESTOS.
      intranet: { licitdata: '', cotizador: '', presupuestos: '' },
      // Visit measurement (plugins/analytics.client.ts). Set at build time with
      // NUXT_PUBLIC_ANALYTICS_GA_ID (G-XXXXXXX) and NUXT_PUBLIC_ANALYTICS_CLARITY_ID.
      analytics: { gaId: '', clarityId: '' },
      // Ownership tags for Google Search Console and Bing Webmaster Tools (the
      // content value of their HTML-tag method). NUXT_PUBLIC_VERIFICATION_GOOGLE, _BING.
      verification: { google: '', bing: '' },
    },
  },

  // The brand's own families, self-hosted at build time.
  fonts: {
    defaults: { subsets: ['latin', 'latin-ext'] },
    families: [
      // Headlines and body: preloaded (latin subset) so text never swaps late or causes CLS.
      { name: 'Montserrat', provider: 'google', weights: ['500 800'], preload: true, subsets: ['latin'] },
      { name: 'Source Sans 3', provider: 'google', weights: ['400 700'], styles: ['normal', 'italic'], preload: true, subsets: ['latin'] },
    ],
  },

  // IPX on every host: on Vercel, Nuxt Image otherwise switches to Vercel's
  // optimizer, which rejects widths outside its list (the 160px client logos).
  image: {
    provider: 'ipx',
    quality: 78,
  },

  // Corporate content changes rarely: pages are prerendered to static HTML.
  routeRules: {
    '/**': { prerender: true },
    '/api/**': { prerender: false },
    ...legacyRedirects,
  },

  // Component styles go inline in the prerendered HTML, so the first paint
  // waits for one stylesheet instead of several.
  features: { inlineStyles: true },

  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/en', '/404', '/sitemap.xml'] },
    // Ship .gz and .br copies of HTML, CSS and JS; the server picks the smallest.
    compressPublicAssets: { gzip: true, brotli: true },
  },

  hooks: {
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:done', async () => {
        const publicDir = nitro.options.output.publicDir
        // Apache/LiteSpeed ErrorDocument 404 points to /404.html; promote the
        // prerendered SSR /404 page there so crawlers and visitors get real HTML + noindex.
        await copyFile(join(publicDir, '404', 'index.html'), join(publicDir, '404.html'))
        await rm(join(publicDir, '404'), { recursive: true, force: true })
        // Remove static meta-refresh stub directories for legacy binary file URLs;
        // .htaccess serves real HTTP 301 redirects for them without creating fake .pdf/ folders.
        for (const from of Object.keys(legacyRedirects)) {
          if (/\.(pdf|xls|docx|jpg)$/i.test(from)) {
            await rm(join(publicDir, from.slice(1)), { recursive: true, force: true })
          }
        }
        await writeFile(join(publicDir, '.htaccess'), htaccess())
        for (const [dir, value] of Object.entries(cacheLifetimes)) {
          await mkdir(join(publicDir, dir), { recursive: true })
          await writeFile(join(publicDir, dir, '.htaccess'), `Header set Cache-Control "${value}"\nHeader unset Expires\n`)
        }
      })
    },
  },

  typescript: { strict: true },
})
