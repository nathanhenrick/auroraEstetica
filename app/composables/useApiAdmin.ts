interface Opcoes {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: Record<string, unknown> | FormData
}

/** Chamadas do painel, sempre pelo BFF. Sessão vencida volta para o login. */
export function useApiAdmin() {
  const auth = useAuthStore()
  const { demoAdmin } = useRuntimeConfig().public

  async function chamar<T>(rota: string, opcoes: Opcoes = {}): Promise<T> {
    if (demoAdmin) return (await apiDemo(rota, opcoes.method, opcoes.body)) as T

    try {
      return (await $fetch(`/bff/api/admin${rota}`, {
        ...opcoes,
        headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' },
      })) as T
    } catch (erro) {
      if ((erro as { statusCode?: number }).statusCode === 401) {
        auth.usuario = null
        await navigateTo('/admin/login')
      }
      throw erro
    }
  }

  return { chamar }
}
