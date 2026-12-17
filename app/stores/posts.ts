import type { Post } from '~/types'

const loja = defineStore('posts', {
  // Sem texto padrão: artigo só existe se a clínica escrever.
  state: () => ({ itens: [] as Post[], carregado: false }),
  actions: {
    async carregar() {
      if (this.carregado) return
      try {
        this.itens = await apiPublica<Post[]>('/posts')
        this.carregado = true
      } catch {
        // mantém o que já tinha
      }
    },
  },
})

// Exportado assim para o auto-import do Nuxt não confundir "actions" com um export.
export { loja as usePostsStore }
