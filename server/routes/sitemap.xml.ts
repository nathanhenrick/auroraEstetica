import { servicosPadrao } from '../../app/data/padrao'

// Páginas fixas + uma por procedimento ativo na API (ou os do design, se a API estiver fora).
// Guardado por 10 s, como as outras leituras públicas feitas no servidor (utils/api.ts).
export default defineCachedEventHandler(async (event) => {
  const { siteUrl, apiBaseUrl } = useRuntimeConfig(event).public
  const base = String(siteUrl).replace(/\/+$/, '')

  let slugs = servicosPadrao.map((s) => s.slug)
  try {
    const resposta = await $fetch<{ data: { slug: string }[] }>(`${apiBaseUrl}/servicos`, { timeout: 4000, retry: 0 })
    slugs = resposta.data.map((s) => s.slug)
  } catch {
    // mantém os do design
  }

  const rotas = ['/', '/procedimentos', ...slugs.map((s) => `/procedimentos/${encodeURIComponent(s)}`), '/sobre', '/contato', '/perguntas-frequentes']
  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rotas.map((r) => `  <url><loc>${base}${r}</loc></url>`).join('\n')}\n</urlset>\n`
}, { maxAge: 10, swr: false, getKey: () => 'sitemap' })
