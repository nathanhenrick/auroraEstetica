/** Escolha de cookies do visitante. O mapa do Google e o Google Analytics dependem dela. */
export function useCookies() {
  const escolha = useCookie<'todos' | 'necessarios' | null>('arteestetica_cookies', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 180,
    sameSite: 'lax',
  })
  const aberto = useState('cookies-aberto', () => false)
  const guardar = (valor: 'todos' | 'necessarios') => {
    escolha.value = valor
    aberto.value = false
    // Cada useCookie tem a própria cópia: avisa o rodapé e o aviso do novo valor.
    refreshCookie('arteestetica_cookies')
  }
  return {
    escolha,
    aberto,
    aceitar: () => guardar('todos'),
    recusar: () => guardar('necessarios'),
    reabrir: () => {
      aberto.value = true
    },
  }
}
