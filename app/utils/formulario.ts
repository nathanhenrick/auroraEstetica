export interface CampoFormulario {
  nome: string
  rotulo: string
  tipo: 'texto' | 'area' | 'numero' | 'booleano' | 'selecao' | 'imagem' | 'senha' | 'email' | 'linhas' | 'itens' | 'data' | 'editor'
  obrigatorio?: boolean
  /** Obrigatório só ao cadastrar (imagem e senha). */
  obrigatorioAoCriar?: boolean
  /** Não aparece no formulário, mas o valor continua indo no envio. */
  oculto?: boolean
  dica?: string
  /** Exemplo mostrado dentro do campo vazio. Todo campo de digitar tem um. */
  placeholder?: string
  maximo?: number
  padrao?: unknown
  opcoes?: { valor: string | number; rotulo: string }[]
  /** Rota do painel que alimenta a seleção. */
  opcoesDe?: string
  /** Campo da API que traz o endereço da imagem atual. */
  atual?: string
  /** Desenho do formulário: ícone dentro do campo, subtítulo do grupo e largura em telas grandes. */
  icone?: string
  /** Botões do editor (tipo "editor"). Sem valor, o editor completo do blog. */
  barra?: 'titulo' | 'texto'
  secao?: string
  largura?: 'inteira' | 'metade' | 'terco'
  /** Listas de título e texto (tipo "itens"): nome de cada item e limites. */
  item?: string
  minItens?: number
  maxItens?: number
}

export type Valores = Record<string, unknown>

/** Valores iniciais do formulário a partir do registro (ou os padrões, ao criar). */
export function valoresIniciais(campos: CampoFormulario[], registro?: Valores): Valores {
  return Object.fromEntries(
    campos.map((campo) => {
      const valor = registro?.[campo.nome]

      if (campo.tipo === 'imagem' || campo.tipo === 'senha') return [campo.nome, campo.tipo === 'senha' ? '' : null]
      if (campo.tipo === 'itens') return [campo.nome, Array.isArray(valor) ? valor.map((item) => ({ ...item })) : []]
      if (campo.tipo === 'linhas') return [campo.nome, Array.isArray(valor) ? valor.join('\n') : '']
      if (campo.tipo === 'booleano') return [campo.nome, valor ?? campo.padrao ?? false]

      return [campo.nome, valor ?? campo.padrao ?? '']
    }),
  )
}

const converter = (campo: CampoFormulario, valor: unknown) => {
  if (campo.tipo === 'linhas') {
    return String(valor ?? '')
      .split('\n')
      .map((linha) => linha.trim())
      .filter(Boolean)
  }
  if (valor === '') return null

  return valor
}

/** Corpo do envio: JSON, ou FormData quando o formulário tem imagem. */
export function montarEnvio(campos: CampoFormulario[], valores: Valores, editando: boolean) {
  const temImagem = campos.some((c) => c.tipo === 'imagem')
  const method: 'POST' | 'PUT' = editando && !temImagem ? 'PUT' : 'POST'

  if (!temImagem) {
    return { method, body: Object.fromEntries(campos.map((c) => [c.nome, converter(c, valores[c.nome])])) }
  }

  const body = new FormData()
  // O PHP só lê arquivos em POST; o Laravel entende o _method.
  if (editando) body.append('_method', 'PUT')

  for (const campo of campos) {
    const valor = converter(campo, valores[campo.nome])

    if (valor === undefined || (valor === null && (campo.tipo === 'imagem' || campo.tipo === 'senha'))) continue
    // Campo apagado vai vazio (o Laravel lê como null); se não fosse, a API manteria o valor antigo.
    if (valor === null) body.append(campo.nome, '')
    else if (campo.tipo === 'booleano') body.append(campo.nome, valor ? '1' : '0')
    // Lista de objetos vai como nome[0][titulo], que o PHP remonta.
    else if (campo.tipo === 'itens') {
      for (const [i, item] of (valor as Record<string, string>[]).entries()) {
        for (const [chave, texto] of Object.entries(item)) body.append(`${campo.nome}[${i}][${chave}]`, texto)
      }
    } else body.append(campo.nome, valor as string | Blob)
  }

  return { method, body }
}
