const httpSeguro = (url: string | null) => (url && /^https?:\/\//i.test(url) ? url : null)

const MENSAGEM_PADRAO = 'Olá! Vim pelo site da Clínica Aurora Estética e gostaria de pedir um orçamento.'

/** Dados de contato já prontos para a tela. O que não veio da API fica null e a tela esconde. */
export function useContato() {
  const empresa = useEmpresaStore()
  const dados = computed(() => empresa.dados)

  const numero = computed(() => {
    const d = (dados.value.whatsapp || '').replace(/\D/g, '').replace(/^0+/, '')
    if (d.length === 10 || d.length === 11) return `55${d}`
    return d.length >= 12 ? d : null
  })
  // Todo link de WhatsApp leva mensagem; sem uma específica do procedimento, vale a padrão.
  const whatsapp = (mensagem?: string | null) =>
    numero.value ? `https://wa.me/${numero.value}?text=${encodeURIComponent(mensagem || MENSAGEM_PADRAO)}` : null

  const formatar = (valor: string) => {
    const d = valor.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '')
    if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
    if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
    return valor
  }

  const telefone = computed(() => {
    const d = (dados.value.telefone || '').replace(/\D/g, '')
    return d.length >= 8 ? { href: `tel:${d}`, texto: formatar(dados.value.telefone) } : null
  })

  const instagram = computed(() => {
    const bruto = (dados.value.instagram || '').trim()
    const handle = bruto.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[/?#].*$/, '').replace(/^@/, '')
    return /^[\w.]+$/.test(handle) ? { handle, href: `https://www.instagram.com/${handle}/` } : null
  })

  const endereco = computed(() => {
    const e = dados.value
    const rua = e.endereco ? [e.endereco, e.numero].filter(Boolean).join(', ') : ''
    const local = [e.bairro, e.cidade, e.estado].filter(Boolean).join(', ')
    return [rua, local].filter(Boolean)
  })

  const mapa = computed(() => {
    const e = dados.value
    return (
      httpSeguro(e.maps_url) ||
      (e.endereco
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([e.endereco, e.numero, e.cidade, e.estado].filter(Boolean).join(', '))}`
        : null)
    )
  })

  /** "Sábado: 08:00 às 18:00" por linha vira rótulo + valor; linha sem rótulo fica inteira. */
  const horarios = computed(() =>
    (dados.value.horario_atendimento || '')
      .split(/\r?\n|;/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const m = l.match(/^([^\d:]+):\s*(.+)$/)
        return m ? { dia: m[1]!.trim(), valor: m[2]! } : { dia: '', valor: l }
      }),
  )

  return { whatsapp, formatar, dados, telefone, instagram, endereco, mapa, horarios, temWhatsapp: computed(() => !!numero.value) }
}
