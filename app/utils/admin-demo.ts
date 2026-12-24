/**
 * Painel de demonstração, para publicar o site sem a API (ver "demoAdmin" no nuxt.config.ts).
 * Responde no próprio navegador às mesmas rotas que o painel chama. O que a pessoa cria ou edita
 * fica no sessionStorage dela: some ao fechar a aba e não aparece no site nem para mais ninguém.
 */
import { empresaPadrao, perguntasPadrao, servicosPadrao, textosPadrao } from '~/data/padrao'

type Registro = Record<string, unknown>

const CHAVE = 'arteestetica_demo'
export const CHAVE_USUARIO_DEMO = 'arteestetica_demo_usuario'

function iniciais() {
  return {
    empresa: { ...empresaPadrao } as Registro,
    textos: { ...textosPadrao, quem_somos_foto_alt: 'Clínica Aurora Estética' } as Registro,
    listas: {
      servicos: structuredClone(servicosPadrao),
      perguntas: structuredClone(perguntasPadrao),
      usuarios: [{ id: 1, name: 'Visitante', email: 'demonstracao@exemplo.com' }],
    } as Record<string, Registro[]>,
  }
}

let banco: ReturnType<typeof iniciais> | null = null

function ler() {
  if (!banco) {
    try {
      banco = JSON.parse(sessionStorage.getItem(CHAVE) || 'null')
    } catch {
      banco = null
    }
    banco ??= iniciais()
  }
  return banco
}

function guardar() {
  try {
    sessionStorage.setItem(CHAVE, JSON.stringify(banco))
  } catch {
    // Sem espaço (fotos grandes): continua valendo em memória até recarregar a página.
  }
}

const emDataUrl = (arquivo: Blob) =>
  new Promise<string>((ok, falha) => {
    const leitor = new FileReader()
    leitor.onload = () => ok(String(leitor.result))
    leitor.onerror = () => falha(leitor.error)
    leitor.readAsDataURL(arquivo)
  })

async function campos(corpo?: Registro | FormData): Promise<Registro> {
  if (!(corpo instanceof FormData)) return { ...corpo }

  const dados: Registro = {}
  for (const [nome, valor] of corpo.entries()) {
    if (nome === '_method' || nome.includes('[')) continue
    if (valor instanceof Blob) dados[`${nome}_url`] = await emDataUrl(valor)
    else if (['ativo', 'destaque_home'].includes(nome)) dados[nome] = valor === '1'
    else if (nome === 'ordem') dados[nome] = Number(valor)
    else dados[nome] = valor === '' ? null : valor
  }
  return dados
}

export async function apiDemo(rota: string, metodo = 'GET', corpo?: Registro | FormData): Promise<unknown> {
  const db = ler()
  const metodoReal = corpo instanceof FormData && corpo.get('_method') === 'PUT' ? 'PUT' : metodo
  const [recurso = '', id] = rota.replace(/^\//, '').split('/')

  if (recurso === 'resumo') {
    return { data: Object.fromEntries(Object.entries(db.listas).map(([nome, lista]) => [nome, lista.length])) }
  }
  if (recurso === 'integracoes') {
    if (metodoReal === 'PUT') db.empresa.google_analytics_id = (corpo as Registro).google_analytics_id ?? null
    guardar()
    return { data: { google_analytics_id: db.empresa.google_analytics_id, avaliacoes: false, instagram: false, analytics: { status: 'nao_configurado' } } }
  }
  if (recurso === 'empresa' || recurso === 'textos') {
    if (metodoReal !== 'GET') Object.assign(db[recurso], await campos(corpo))
    guardar()
    return { data: structuredClone(db[recurso]) }
  }
  if (id === 'imagens' && corpo instanceof FormData) {
    const arquivo = [...corpo.values()].find((v): v is File => v instanceof Blob)
    return { data: { url: arquivo ? await emDataUrl(arquivo) : '' } }
  }

  const lista = (db.listas[recurso] ??= [])
  if (!id) {
    if (metodoReal === 'GET') return { data: structuredClone(lista) }
    const { password: _senha, ...dados } = await campos(corpo)
    const novo = { ...dados, id: Math.max(0, ...lista.map((r) => Number(r.id))) + 1 }
    lista.push(novo)
    guardar()
    return { data: novo }
  }

  const i = lista.findIndex((r) => String(r.id) === id)
  if (i < 0) throw { statusCode: 404, data: { message: 'Registro não encontrado.' } }
  if (metodoReal === 'DELETE') {
    lista.splice(i, 1)
    guardar()
    return {}
  }
  if (metodoReal !== 'GET') {
    const { password: _senha, ...dados } = await campos(corpo)
    Object.assign(lista[i]!, dados)
    guardar()
  }
  return { data: structuredClone(lista[i]) }
}
