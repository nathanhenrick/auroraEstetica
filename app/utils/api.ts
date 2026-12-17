// No servidor, todas as visitas chegam à API com o mesmo IP: sem guardar as leituras, o limite por IP
// da API derruba o site. Uma edição no painel leva até este tempo para aparecer.
const CACHE_MS = 10_000
const cache = new Map<string, { ate: number; dados: Promise<unknown> }>()

async function buscar<T>(rota: string): Promise<T> {
  const { apiBaseUrl } = useRuntimeConfig().public
  const resposta = await $fetch<{ data?: T | null } | undefined>(`${apiBaseUrl}${rota}`, {
    timeout: 4000,
    retry: 0,
    headers: { Accept: 'application/json' },
  })

  if (resposta?.data == null) throw new Error(`Resposta sem "data" em ${rota}`)

  return resposta.data
}

/** Leitura das rotas públicas da API. */
export async function apiPublica<T>(rota: string): Promise<T> {
  if (!import.meta.server) return buscar<T>(rota)

  let salvo = cache.get(rota)
  if (!salvo || salvo.ate <= Date.now()) {
    salvo = { ate: Date.now() + CACHE_MS, dados: buscar<T>(rota) }
    cache.set(rota, salvo)
    // Falha não fica guardada: a próxima visita tenta de novo.
    salvo.dados.catch(() => cache.delete(rota))
  }

  return structuredClone(await salvo.dados) as T
}
