export default defineEventHandler(async (event) => {
  exigirPedidoDoSite(event)
  limitarCorpo(event, 16 * 1024)

  const { email, senha } = (await readBody(event)) ?? {}
  const resposta = await chamarApi(event, '/auth/login', {
    method: 'POST',
    headers: cabecalhosParaApi(event, { 'content-type': 'application/json' }),
    body: JSON.stringify({ email, senha }),
  })
  const dados = await resposta.json().catch(() => null)

  if (!resposta.ok) {
    setResponseStatus(event, resposta.status)

    return { message: dados?.message ?? 'Não foi possível entrar.' }
  }

  const token = dados?.data?.token
  if (!token) throw createError({ statusCode: 502, statusMessage: 'Resposta inválida do servidor.' })

  setCookie(event, COOKIE_ADMIN, String(token), opcoesCookie())

  // O token nunca volta para o navegador.
  return { user: dados.data.user }
})
