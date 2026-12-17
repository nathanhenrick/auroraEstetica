// O painel não anima: nem ao entrar nele, nem ao sair, nem entre as telas dele.
export default defineNuxtRouteMiddleware((to, from) => {
  if (to.path.startsWith('/admin') || from.path.startsWith('/admin')) to.meta.viewTransition = false
})
