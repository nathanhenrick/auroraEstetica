import type { Pergunta } from '~/types'
import { perguntasPadrao } from '~/data/padrao'

const loja = defineStore('perguntas', {
  state: () => ({ itens: perguntasPadrao as Pergunta[], carregado: false }),
  getters: {
    destaques: (state) => state.itens.filter((p) => p.destaque_home).slice(0, 4),
  },
  actions: {
    async carregar() {
      if (this.carregado) return
      try {
        this.itens = await apiPublica<Pergunta[]>('/perguntas')
        this.carregado = true
      } catch {
        // mantém o padrão
      }
    },
  },
})

// Exportado assim para o auto-import do Nuxt não confundir "actions" com um export.
export { loja as usePerguntasStore }
