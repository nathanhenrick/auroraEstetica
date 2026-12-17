import type { Empresa } from '~/types'
import { empresaPadrao } from '~/data/padrao'

const loja = defineStore('empresa', {
  state: () => ({ dados: empresaPadrao as Empresa, carregada: false }),
  actions: {
    async carregar() {
      if (this.carregada) return
      try {
        this.dados = await apiPublica<Empresa>('/empresa')
        this.carregada = true
      } catch {
        // API fora do ar: seguem os dados padrão.
      }
    },
  },
})

// Exportado assim para o auto-import do Nuxt não confundir "actions" com um export.
export { loja as useEmpresaStore }
