import type { H3Event } from 'h3'

// Cópia pronta do HTML da página inicial. O HTML só muda com a escolha de cookies (aviso e mapa),
// então são no máximo três cópias. O que mudar no painel aparece em até VALIDADE_MS.
const VALIDADE_MS = 60_000
const copias = new Map<string, { html: string; ate: number }>()

function chave(event: H3Event) {
  if (import.meta.dev || event.method !== 'GET' || event.path !== '/') return null
  const escolha = getCookie(event, 'arteestetica_cookies')
  return escolha === 'todos' || escolha === 'necessarios' ? escolha : escolha ? null : 'sem-escolha'
}

export function lerCopia(event: H3Event) {
  const k = chave(event)
  const copia = k ? copias.get(k) : undefined
  return copia && copia.ate > Date.now() ? copia.html : null
}

export function guardarCopia(event: H3Event, html: string) {
  const k = chave(event)
  if (k) copias.set(k, { html, ate: Date.now() + VALIDADE_MS })
}
