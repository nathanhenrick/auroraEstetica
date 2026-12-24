/** Marca a página como "rolando" enquanto o usuário rola; a barra de rolagem usa isso para aparecer e sumir (main.css). */
export default defineNuxtPlugin(() => {
  const html = document.documentElement
  let fim: number | undefined
  window.addEventListener(
    'scroll',
    () => {
      html.classList.add('rolando')
      window.clearTimeout(fim)
      fim = window.setTimeout(() => html.classList.remove('rolando'), 900)
    },
    { passive: true },
  )
})
