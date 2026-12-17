import type { H3Event } from 'h3'

/**
 * BFF: o token da API fica num cookie httpOnly, que o JavaScript do navegador não lê.
 * O navegador só fala com /bff/*; é este servidor que coloca o token nas chamadas à API.
 */
export const COOKIE_ADMIN = 'arteestetica_token'

const DURACAO_SEGUNDOS = 60 * 60 * 12 // igual à validade do token na API
const TIMEOUT_MS = 30_000

export const opcoesCookie = () => ({
  httpOnly: true,
  secure: !import.meta.dev,
  sameSite: 'strict' as const,
  path: '/',
  maxAge: DURACAO_SEGUNDOS,
})

export const apagarSessao = (event: H3Event) => deleteCookie(event, COOKIE_ADMIN, { path: '/' })

/** Proteção contra CSRF: exige o cabeçalho próprio e, quando informado, a mesma origem. */
export function exigirPedidoDoSite(event: H3Event) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(event.method)) return

  const recusar = () => createError({ statusCode: 403, statusMessage: 'Requisição não permitida.' })

  if (getHeader(event, 'x-requested-with') !== 'XMLHttpRequest') throw recusar()

  const fetchSite = getHeader(event, 'sec-fetch-site')
  if (fetchSite) {
    if (!['same-origin', 'none'].includes(fetchSite)) throw recusar()
    return
  }

  const origin = getHeader(event, 'origin')
  if (origin) {
    let host = ''
    try {
      host = new URL(origin).host
    } catch {
      throw recusar()
    }
    if (host !== getRequestHost(event, { xForwardedHost: true })) throw recusar()
  }
}

/** Recusa o corpo antes de ler. O Node não lê além do Content-Length; sem ele (chunked), não há como limitar aqui. */
export function limitarCorpo(event: H3Event, maximoBytes: number) {
  if (getHeader(event, 'transfer-encoding')) throw createError({ statusCode: 411, statusMessage: 'Content-Length obrigatorio.' })

  if (Number(getHeader(event, 'content-length') || 0) > maximoBytes) {
    throw createError({ statusCode: 413, statusMessage: 'Envio grande demais.', data: { message: 'Envio grande demais.' } })
  }
}

/**
 * IP real do visitante. O começo do x-forwarded-for é escrito por quem faz o pedido e não vale;
 * só o último item, colocado pelo proxy da própria máquina (nginx), é confiável.
 */
function ipDoVisitante(event: H3Event) {
  const direto = event.node.req.socket.remoteAddress
  if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(direto ?? '')) return direto

  return getHeader(event, 'x-forwarded-for')?.split(',').at(-1)?.trim() || direto
}

/** Repassa o IP do visitante para os limites de tentativas da API. */
export function cabecalhosParaApi(event: H3Event, extra: Record<string, string> = {}) {
  const ip = ipDoVisitante(event)

  return { accept: 'application/json', ...(ip ? { 'x-forwarded-for': ip } : {}), ...extra }
}

export async function chamarApi(event: H3Event, caminho: string, init: RequestInit = {}) {
  const base = String(useRuntimeConfig(event).public.apiBaseUrl).replace(/\/+$/, '')

  try {
    return await fetch(`${base}${caminho}`, { ...init, redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) })
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Servidor indisponível.',
      data: { message: 'Servidor indisponível. Tente novamente em instantes.' },
    })
  }
}
