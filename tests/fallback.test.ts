import { createPinia, defineStore, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { empresaPadrao, perguntasPadrao, servicosPadrao, textosPadrao } from '~/data/padrao'
import { apiPublica } from '~/utils/api'

// Fora do Nuxt não há auto-import: só o que as lojas usam é posto no global.
const fetchFalso = vi.fn()
vi.stubGlobal('defineStore', defineStore)
vi.stubGlobal('useRuntimeConfig', () => ({ public: { apiBaseUrl: 'http://api.test' } }))
vi.stubGlobal('$fetch', fetchFalso)
vi.stubGlobal('apiPublica', apiPublica)

const { useEmpresaStore } = await import('~/stores/empresa')
const { useServicosStore } = await import('~/stores/servicos')
const { useTextosStore } = await import('~/stores/textos')
const { usePerguntasStore } = await import('~/stores/perguntas')
const { useGaleriaStore } = await import('~/stores/galeria')

beforeEach(() => setActivePinia(createPinia()))
afterEach(() => {
  fetchFalso.mockReset()
})

describe('API fora do ar', () => {
  it.each(['ECONNREFUSED', 'timeout', '500'])('todas as lojas mantêm o padrão (%s)', async (erro) => {
    fetchFalso.mockRejectedValue(new Error(erro))
    const [e, s, t, p, g] = [useEmpresaStore(), useServicosStore(), useTextosStore(), usePerguntasStore(), useGaleriaStore()]
    await Promise.all([e.carregar(), s.carregar(), t.carregar(), p.carregar(), g.carregar()])

    expect(e.dados).toEqual(empresaPadrao)
    expect(s.itens).toEqual(servicosPadrao)
    expect(t.dados).toEqual(textosPadrao)
    expect(p.itens).toEqual(perguntasPadrao)
    expect(g.categorias).toEqual([])
    expect([e.carregada, s.carregado, t.carregado, p.carregado, g.carregada]).toEqual([false, false, false, false, false])
  })

  it('tenta de novo depois da falha e para de buscar depois do sucesso', async () => {
    const loja = usePerguntasStore()
    fetchFalso.mockRejectedValueOnce(new Error('fora')).mockResolvedValue({ data: [] })
    await loja.carregar()
    await loja.carregar()
    await loja.carregar()

    expect(loja.itens).toEqual([])
    expect(fetchFalso).toHaveBeenCalledTimes(2)
  })
})

describe('campos vazios', () => {
  const vazios = {
    ...textosPadrao,
    hero_titulo: '',
    hero_texto: null,
    sobre_descricao: '',
    quem_somos: null,
  }

  it('textos em branco ou null caem no texto do design', async () => {
    fetchFalso.mockResolvedValue({ data: vazios })
    const loja = useTextosStore()
    await loja.carregar()

    expect(loja.dados).toEqual(textosPadrao)
    expect(loja.carregado).toBe(true)
  })

  it('texto preenchido vence o padrão', async () => {
    fetchFalso.mockResolvedValue({ data: { ...vazios, hero_titulo: 'Do painel' } })
    const loja = useTextosStore()
    await loja.carregar()

    expect(loja.dados.hero_titulo).toBe('Do painel')
  })

  // Quem decide se a foto é o placeholder é a API: o site usa o que veio, sem conferir a imagem.
  it.each([null, 'http://api.test/f.webp'])('foto do serviço vem pronta da API: %s', async (foto) => {
    fetchFalso.mockResolvedValue({ data: [{ ...servicosPadrao[0], foto_url: foto }] })
    const loja = useServicosStore()
    await loja.carregar()

    expect(loja.itens[0]!.foto_url).toBe(foto)
    expect(fetchFalso).toHaveBeenCalledTimes(1)
  })

  it('resposta 200 sem "data" mantém a empresa padrão', async () => {
    fetchFalso.mockResolvedValue({})
    const loja = useEmpresaStore()
    await loja.carregar()

    expect(loja.dados).toEqual(empresaPadrao)
  })

  it('resposta 200 com data null mantém as perguntas padrão', async () => {
    fetchFalso.mockResolvedValue({ data: null })
    const loja = usePerguntasStore()
    await loja.carregar()

    expect(loja.itens).toEqual(perguntasPadrao)
  })
})
