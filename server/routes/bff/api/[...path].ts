// Proxy só para as rotas do painel: /bff/api/admin/... → API /admin/..., com o token do cookie.
const METODOS = ['GET', 'POST', 'PUT', 'DELETE']
const CAMINHO_SEGURO = /^admin(\/[a-z0-9-]+)+$/

export default defineEventHandler(async (event) => {
  if (!METODOS.includes(event.method)) {
    throw createError({ statusCode: 405, statusMessage: 'Método não permitido.' })
  }

  exigirPedidoDoSite(event)

  const caminho = getRouterParam(event, 'path') ?? ''
  if (!CAMINHO_SEGURO.test(caminho)) {
    throw createError({ statusCode: 400, statusMessage: 'Caminho inválido.' })
  }

  const token = getCookie(event, COOKIE_ADMIN)
  if (!token) throw createError({ statusCode: 401, statusMessage: 'Sessão encerrada.' })

  limitarCorpo(event, 20 * 1024 * 1024)

  const tipo = getHeader(event, 'content-type')
  const corpo = ['GET', 'DELETE'].includes(event.method) ? undefined : await readRawBody(event, false)

  const resposta = await chamarApi(event, `/${caminho}`, {
    method: event.method,
    headers: cabecalhosParaApi(event, {
      authorization: `Bearer ${token}`,
      ...(tipo ? { 'content-type': tipo } : {}),
    }),
    body: corpo ? new Uint8Array(corpo) : undefined,
  })

  if (resposta.status === 401) apagarSessao(event)

  setResponseStatus(event, resposta.status)
  setResponseHeader(event, 'content-type', resposta.headers.get('content-type') ?? 'application/json')
  setResponseHeader(event, 'cache-control', 'no-store')

  return await resposta.text()
})
