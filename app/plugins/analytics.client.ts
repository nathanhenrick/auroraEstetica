/**
 * Google Analytics. O ID (G-...) é colado no painel em Integrações; sem ele, nada carrega.
 * Só carrega depois que o visitante aceita os cookies (LGPD) e nunca no /admin.
 */
type Janela = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<string, unknown>

export default defineNuxtPlugin((nuxtApp) => {
  const janela = window as unknown as Janela
  const empresa = useEmpresaStore()
  const { escolha } = useCookies()
  const rota = useRouter().currentRoute
  let carregado = false

  const apagarCookies = () => {
    const partes = location.hostname.split('.')
    const dominios = ['', ...partes.map((_, i) => `; domain=.${partes.slice(i).join('.')}`)]
    document.cookie
      .split(';')
      .map((c) => c.split('=')[0]!.trim())
      .filter((nome) => nome === '_ga' || nome.startsWith('_ga_'))
      .forEach((nome) => dominios.forEach((d) => (document.cookie = `${nome}=; max-age=0; path=/${d}`)))
  }

  const aplicar = () => {
    const id = empresa.dados.google_analytics_id
    if (!id || !/^G-[A-Z0-9]+$/.test(id)) return

    const aceito = escolha.value === 'todos'
    janela[`ga-disable-${id}`] = !aceito
    if (!aceito) return apagarCookies()
    if (carregado || rota.value.path.startsWith('/admin')) return
    carregado = true

    janela.dataLayer = janela.dataLayer || []
    janela.gtag = function () {
      // O gtag exige o objeto arguments, não um array.
      // eslint-disable-next-line prefer-rest-params
      janela.dataLayer!.push(arguments)
    }
    janela.gtag('js', new Date())
    janela.gtag('config', id)
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
    document.head.appendChild(script)
  }

  nuxtApp.hook('app:mounted', () => {
    watch([escolha, () => rota.value.path, () => empresa.dados.google_analytics_id], aplicar, { immediate: true })

    // Clique no WhatsApp ou no telefone vira evento, que o painel soma em "Cliques em contato".
    // O link do rodapé para quem fez o site não conta.
    document.addEventListener('click', (e) => {
      if (!janela.gtag || rota.value.path.startsWith('/admin')) return
      const link = e.target instanceof Element ? e.target.closest('a[href]') : null
      const href = link?.getAttribute('href') ?? ''
      if (link?.closest('.fim')) return
      if (href.startsWith('https://wa.me/')) janela.gtag('event', 'lead_whatsapp')
      else if (href.startsWith('tel:')) janela.gtag('event', 'lead_telefone')
    })
  })
})
