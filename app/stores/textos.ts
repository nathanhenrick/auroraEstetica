import type { TextosSite } from '~/types'
import { textosPadrao } from '~/data/padrao'

const loja = defineStore('textos', {
  state: () => ({ dados: textosPadrao as TextosSite, carregado: false }),
  actions: {
    async carregar() {
      if (this.carregado) return
      try {
        const dados = await apiPublica<TextosSite>('/textos')
        // Campo de texto em branco no painel cai no texto do design.
        this.dados = {
          ...dados,
          hero_titulo: dados.hero_titulo || textosPadrao.hero_titulo,
          hero_texto: dados.hero_texto || textosPadrao.hero_texto,
          sobre_descricao: dados.sobre_descricao || textosPadrao.sobre_descricao,
          sobre_h1: dados.sobre_h1 || textosPadrao.sobre_h1,
          sobre_historia_titulo: dados.sobre_historia_titulo || textosPadrao.sobre_historia_titulo,
          sobre_historia_texto: dados.sobre_historia_texto || textosPadrao.sobre_historia_texto,
          sobre_atende_titulo: dados.sobre_atende_titulo || textosPadrao.sobre_atende_titulo,
          sobre_atende_nome: dados.sobre_atende_nome || textosPadrao.sobre_atende_nome,
          quem_somos: dados.quem_somos || textosPadrao.quem_somos,
        }
        this.carregado = true
      } catch {
        // API fora do ar: seguem os textos padrão.
      }
    },
  },
})

// Exportado assim para o auto-import do Nuxt não confundir "actions" com um export.
export { loja as useTextosStore }
