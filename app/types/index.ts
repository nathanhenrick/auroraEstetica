export interface Empresa {
  nome: string
  cnpj: string | null
  telefone: string
  whatsapp: string
  instagram: string | null
  email: string | null
  endereco: string
  numero: string
  bairro: string
  cidade: string
  estado: string
  cep: string
  horario_atendimento: string
  maps_url: string | null
  produtos_orcamento: string[]
  google_analytics_id: string | null
}

export interface ItemTexto {
  titulo: string
  texto: string
}

/** Textos e fotos das páginas, editados no painel em "Textos do site". */
export interface TextosSite {
  hero_titulo: string
  hero_texto: string
  hero_foto_url: string | null
  atendimento_foto_url: string | null
  venha_foto_url: string | null
  sobre_foto_url: string | null
  instagram_foto_1_url: string | null
  instagram_foto_2_url: string | null
  instagram_foto_3_url: string | null
  instagram_foto_4_url: string | null
  instagram_foto_5_url: string | null
  sobre_titulo: string
  sobre_descricao: string
  sobre_h1: string
  sobre_historia_titulo: string
  sobre_historia_texto: string
  sobre_atende_titulo: string
  sobre_atende_nome: string
  quem_somos: string
  quem_somos_foto_url: string | null
  quem_somos_foto_alt: string
  o_que_fazemos: ItemTexto[]
  passos: ItemTexto[]
  procedimentos_scroll: 'alternado' | 'direita' | 'normal'
}

export interface Servico {
  id: number
  titulo: string
  slug: string
  descricao: string
  mensagem_whatsapp: string
  foto_url: string | null
  foto_alt: string | null
  foto_posicao: string
  ordem: number
  ativo: boolean
  destaque_home: boolean
}

export interface FotoGaleria {
  id: number
  categoria_id: number
  categoria_nome?: string
  foto_url: string
  alt: string
  legenda: string | null
  ordem: number
  ativo: boolean
  destaque_home: boolean
}

export interface CategoriaGaleria {
  id: number
  nome: string
  slug: string
  ordem: number
  total_fotos?: number
  fotos?: FotoGaleria[]
}

export interface Pergunta {
  id: number
  pergunta: string
  resposta: string
  ordem: number
  ativo: boolean
  destaque_home: boolean
}

export interface Post {
  id: number
  titulo: string
  slug: string
  resumo: string
  /** Só vem na página do artigo. */
  conteudo?: string
  foto_url: string
  foto_alt: string | null
  publicado_em: string
  categoria: { nome: string; slug: string; ordem: number }
}

export interface Usuario {
  id: number
  name: string
  email: string
}

export interface PedidoOrcamento {
  nome: string
  produto: string
  largura: string
  altura: string
  cidade: string
}

export interface SecaoLegal {
  titulo: string
  blocos: ({ p: string } | { lista: string[] })[]
}

export interface DocumentoLegal {
  titulo: string
  descricao: string
  resumo: { titulo: string; texto: string }[]
  secoes: SecaoLegal[]
}
