import type { Servico } from '~/types'
import { servicosPadrao } from '~/data/padrao'

const loja = defineStore('servicos', {
  state: () => ({ itens: servicosPadrao as Servico[], carregado: false }),
  getters: {
    destaques: (state) => state.itens.filter((s) => s.destaque_home).slice(0, 4),
  },
  actions: {
    async carregar() {
      if (this.carregado) return
      try {
        this.itens = await apiPublica<Servico[]>('/servicos')
        this.carregado = true
      } catch {
        // mantém o padrão
      }
    },
  },
})

// Exportado assim para o auto-import do Nuxt não confundir "actions" com um export.
export { loja as useServicosStore }
