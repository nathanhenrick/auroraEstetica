import type { CategoriaGaleria, FotoGaleria } from '~/types'
import { galeriaPadrao } from '~/data/padrao'

const ordenar = (fotos: FotoGaleria[]) => [...fotos].sort((a, b) => a.ordem - b.ordem || a.id - b.id)

const loja = defineStore('galeria', {
  state: () => ({ categorias: galeriaPadrao as CategoriaGaleria[], carregada: false }),
  getters: {
    fotos: (state): FotoGaleria[] => ordenar(state.categorias.flatMap((c) => c.fotos ?? [])),
    destaques(): FotoGaleria[] {
      return this.fotos.filter((f) => f.destaque_home).slice(0, 5)
    },
    /** Uma foto por ambiente, de preferência as que não estão na página inicial. */
    trabalhos: (state): FotoGaleria[] =>
      state.categorias
        .map((c) => c.fotos?.find((foto) => !foto.destaque_home) ?? c.fotos?.[0])
        .filter((f): f is FotoGaleria => !!f)
        .slice(0, 3),
  },
  actions: {
    async carregar() {
      if (this.carregada) return
      try {
        this.categorias = await apiPublica<CategoriaGaleria[]>('/galeria')
        this.carregada = true
      } catch {
        // mantém o padrão
      }
    },
  },
})

// Exportado assim para o auto-import do Nuxt não confundir "actions" com um export.
export { loja as useGaleriaStore }
