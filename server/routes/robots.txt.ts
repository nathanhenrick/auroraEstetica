export default defineEventHandler((event) => {
  const base = String(useRuntimeConfig(event).public.siteUrl).replace(/\/+$/, '')
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')

  return `User-agent: *\nDisallow: /admin\nDisallow: /bff\nSitemap: ${base}/sitemap.xml\n`
})
