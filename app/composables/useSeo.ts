/** Título, descrição e endereço canônico de cada página do site. */
export function useSeo(pagina: string, descricao: string | (() => string)) {
  const base = String(useRuntimeConfig().public.siteUrl).replace(/\/+$/, '')
  const rota = useRoute()
  const url = `${base}${rota.path}`
  const titulo = `Clínica Aurora Estética | ${pagina}`

  useSeoMeta({
    title: titulo,
    description: descricao,
    ogSiteName: 'Clínica Aurora Estética',
    ogTitle: titulo,
    ogDescription: descricao,
    ogType: 'website',
    ogLocale: 'pt_BR',
    ogUrl: url,
    // Prévia do link no WhatsApp, Instagram e afins. O endereço da imagem precisa ser absoluto.
    ogImage: `${base}/compartilhar.jpg`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: 'Clínica Aurora Estética, em Pérola-PR',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
