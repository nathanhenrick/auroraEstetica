import { conteudoProcedimentos } from '~/data/procedimentos'

/** Imagem do design para o procedimento; um cadastrado depois, pelo painel, usa a de atendimento. */
export const imagemDoProcedimento = (slug: string) => conteudoProcedimentos[slug]?.imagem ?? '/design/atendimento.jpg'
