import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/** Rolagem suave do site público. O painel e quem pede menos movimento ficam com a rolagem do navegador. */
export default defineNuxtPlugin((nuxtApp) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const rota = useRouter()
  let lenis: Lenis | null = null

  function ajustar() {
    const admin = rota.currentRoute.value.path.startsWith('/admin')
    if (admin) {
      lenis?.destroy()
      lenis = null
      return
    }
    lenis ??= new Lenis({ lerp: 0.12, autoRaf: true, allowNestedScroll: true, anchors: { offset: -82 } })
    lenis.resize()
  }

  nuxtApp.hook('app:mounted', ajustar)
  // Na troca de página, a rolagem em andamento para onde está, senão ela continua na página nova.
  nuxtApp.hook('page:start', () => lenis?.scrollTo(window.scrollY, { immediate: true }))
  nuxtApp.hook('page:finish', ajustar)
})
