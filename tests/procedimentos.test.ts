// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { servicosPadrao } from '~/data/padrao'
import { imagemDoProcedimento } from '~/utils/procedimento'

const loja = reactive({ itens: [] as typeof servicosPadrao })
Object.entries({ computed, nextTick, onBeforeUnmount, onMounted, ref, imagemDoProcedimento, useSeo: () => {}, useServicosStore: () => loja, useTextosStore: () => ({ dados: { procedimentos_scroll: 'alternado' } }) })
  .forEach(([nome, valor]) => vi.stubGlobal(nome, valor))

const { default: Pagina } = await import('~/pages/procedimentos/index.vue')

let pagina: ReturnType<typeof mount> | undefined
afterEach(() => pagina?.unmount())

function abrir(total: number) {
  loja.itens = Array.from({ length: total }, (_, i) => ({ ...servicosPadrao[0]!, id: i + 1, slug: `p-${i + 1}`, titulo: `P ${i + 1}` }))
  pagina = mount(Pagina, {
    attachTo: document.body,
    global: {
      mocks: { imagemDoProcedimento },
      stubs: {
        SiteFoto: true,
        SiteAcao: true,
        SemResultado: { template: '<div class="sem-resultado" />' },
        Botao: { props: ['para'], template: '<a :href="para"><slot /></a>' },
      },
    },
  })
  return pagina
}

async function verMais() {
  await pagina!.get('.mais button').trigger('click')
  await nextTick()
}

describe('Ver mais procedimentos', () => {
  it('sem procedimentos mostra o estado vazio', () => {
    const p = abrir(0)
    expect(p.find('.sem-resultado').exists()).toBe(true)
    expect(p.find('.mais').exists()).toBe(false)
  })

  it.each([1, 8])('com %i não há paginação', (n) => {
    const p = abrir(n)
    expect(p.findAll('article')).toHaveLength(n)
    expect(p.find('.mais').exists()).toBe(false)
  })

  it('com 9 mostra 8 e o clique revela o nono, com o foco nele', async () => {
    const p = abrir(9)
    expect(p.findAll('article')).toHaveLength(8)
    expect(p.get('.mais p').text()).toBe('Mostrando 08 de 09 procedimentos')

    await verMais()

    expect(p.findAll('article')).toHaveLength(9)
    expect(p.get('.mais p').text()).toBe('Mostrando 09 de 09 procedimentos')
    expect(p.find('.mais button').exists()).toBe(false)
    expect(document.activeElement?.getAttribute('href')).toBe('/procedimentos/p-9')
  })

  it('com 17 avança de 8 em 8', async () => {
    const p = abrir(17)
    await verMais()
    expect(p.findAll('article')).toHaveLength(16)
    expect(p.find('.mais button').exists()).toBe(true)

    await verMais()
    expect(p.findAll('article')).toHaveLength(17)
    expect(p.find('.mais button').exists()).toBe(false)
    expect(document.activeElement?.getAttribute('href')).toBe('/procedimentos/p-17')
  })
})
