import type { CampoFormulario } from '~/utils/formulario'
import { hojeIso } from '~/utils/data'

export interface ColunaTabela {
  campo: string
  rotulo: string
  tipo?: 'texto' | 'imagem' | 'booleano' | 'data'
}

export interface RecursoAdmin {
  titulo: string
  singular: string
  genero: 'o' | 'a'
  /** Campo que identifica o registro nas mensagens. */
  nome: string
  colunas: ColunaTabela[]
  campos: CampoFormulario[]
  /** Textos do filtro por categoria da lista. */
  filtroCategoria?: { rotulo: string; todos: string }
}

const ordem: CampoFormulario = { nome: 'ordem', rotulo: 'Ordem de exibição', tipo: 'numero', placeholder: 'Ex.: 1', padrao: 0, dica: 'Número menor aparece primeiro.', secao: 'Exibição', largura: 'terco', icone: 'bi-sort-numeric-down' }
const ativo: CampoFormulario = { nome: 'ativo', rotulo: 'Mostrar no site', tipo: 'booleano', padrao: true, secao: 'Exibição', largura: 'terco' }
const destaque: CampoFormulario = { nome: 'destaque_home', rotulo: 'Mostrar na página inicial', tipo: 'booleano', padrao: false, secao: 'Exibição', largura: 'terco' }

const COLUNAS_ESTADO: ColunaTabela[] = [
  { campo: 'ordem', rotulo: 'Ordem' },
  { campo: 'ativo', rotulo: 'No site', tipo: 'booleano' },
  { campo: 'destaque_home', rotulo: 'Na inicial', tipo: 'booleano' },
]

export const RECURSOS: Record<string, RecursoAdmin> = {
  servicos: {
    titulo: 'Procedimentos',
    singular: 'procedimento',
    genero: 'o',
    nome: 'titulo',
    colunas: [{ campo: 'foto_url', rotulo: 'Foto', tipo: 'imagem' }, { campo: 'titulo', rotulo: 'Título' }, ...COLUNAS_ESTADO.filter((c) => c.campo !== 'destaque_home')],
    campos: [
      { icone: 'bi-tools', nome: 'titulo', rotulo: 'Título', tipo: 'texto', placeholder: 'Ex.: Botox', obrigatorio: true, maximo: 120 },
      { icone: 'bi-card-text', nome: 'descricao', rotulo: 'Descrição curta', tipo: 'texto', placeholder: 'Ex.: Suaviza rugas e linhas de expressão.', obrigatorio: true, maximo: 255 },
      { nome: 'mensagem_whatsapp', rotulo: 'Mensagem do WhatsApp', tipo: 'area', placeholder: 'Ex.: Olá! Gostaria de um orçamento de botox.', obrigatorio: true, maximo: 500, dica: 'Texto que já vai escrito quando o cliente toca em "Orçamento pelo WhatsApp".' },
      { nome: 'foto', rotulo: 'Foto', tipo: 'imagem', atual: 'foto_url' },
      { icone: 'bi-universal-access', nome: 'foto_alt', rotulo: 'Descrição da foto', tipo: 'texto', placeholder: 'Ex.: Aplicação de botox na testa.', maximo: 255, dica: 'Lida em voz alta por quem não enxerga.' },
      {
        nome: 'foto_posicao',
        rotulo: 'Parte da foto que aparece',
        tipo: 'selecao',
        padrao: '50% 50%',
        opcoes: [
          { valor: '50% 50%', rotulo: 'Centro' },
          { valor: '50% 20%', rotulo: 'Parte de cima' },
          { valor: '50% 80%', rotulo: 'Parte de baixo' },
          { valor: '20% 50%', rotulo: 'Lado esquerdo' },
          { valor: '80% 50%', rotulo: 'Lado direito' },
          { valor: '20% 55%', rotulo: 'Esquerda, um pouco abaixo' },
          { valor: '50% 40%', rotulo: 'Centro, um pouco acima' },
        ],
      },
      ordem,
      ativo,
      { ...destaque, oculto: true },
    ],
  },
  'categorias-galeria': {
    titulo: 'Ambientes da galeria',
    singular: 'ambiente',
    genero: 'o',
    nome: 'nome',
    colunas: [{ campo: 'nome', rotulo: 'Nome' }, { campo: 'total_fotos', rotulo: 'Fotos' }, { campo: 'ordem', rotulo: 'Ordem' }],
    campos: [{ icone: 'bi-bookmarks', nome: 'nome', rotulo: 'Nome', tipo: 'texto', placeholder: 'Ex.: Recepção', obrigatorio: true, maximo: 60 }, ordem],
  },
  'fotos-galeria': {
    titulo: 'Fotos da galeria',
    singular: 'foto',
    genero: 'a',
    nome: 'alt',
    colunas: [{ campo: 'foto_url', rotulo: 'Foto', tipo: 'imagem' }, { campo: 'alt', rotulo: 'Descrição' }, { campo: 'categoria_nome', rotulo: 'Ambiente' }, ...COLUNAS_ESTADO],
    campos: [
      { nome: 'foto', rotulo: 'Foto', tipo: 'imagem', atual: 'foto_url', obrigatorioAoCriar: true },
      { nome: 'categoria_id', rotulo: 'Ambiente', tipo: 'selecao', obrigatorio: true, opcoesDe: '/categorias-galeria' },
      { icone: 'bi-universal-access', nome: 'alt', rotulo: 'Descrição da foto', tipo: 'texto', placeholder: 'Ex.: Recepção da clínica.', obrigatorio: true, maximo: 255, dica: 'Ex.: Recepção da clínica.' },
      { icone: 'bi-chat-left-text', nome: 'legenda', rotulo: 'Legenda', tipo: 'texto', placeholder: 'Ex.: Recepção', maximo: 60 },
      ordem,
      ativo,
      destaque,
    ],
  },
  perguntas: {
    titulo: 'Perguntas frequentes',
    singular: 'pergunta',
    genero: 'a',
    nome: 'pergunta',
    colunas: [{ campo: 'pergunta', rotulo: 'Pergunta' }, ...COLUNAS_ESTADO],
    campos: [
      { icone: 'bi-question-circle', nome: 'pergunta', rotulo: 'Pergunta', tipo: 'texto', placeholder: 'Ex.: Os procedimentos doem?', obrigatorio: true, maximo: 255 },
      { nome: 'resposta', rotulo: 'Resposta', tipo: 'area', placeholder: 'Ex.: Depende do procedimento e da sensibilidade de cada pessoa.', obrigatorio: true, maximo: 2000 },
      ordem,
      ativo,
      destaque,
    ],
  },
  posts: {
    titulo: 'Posts do blog',
    singular: 'post',
    genero: 'o',
    nome: 'titulo',
    filtroCategoria: { rotulo: 'Filtrar por categoria', todos: 'Todas as categorias' },
    colunas: [
      { campo: 'foto_url', rotulo: 'Capa', tipo: 'imagem' },
      { campo: 'titulo', rotulo: 'Título' },
      { campo: 'categoria_nome', rotulo: 'Categoria' },
      { campo: 'publicado_em', rotulo: 'Data', tipo: 'data' },
      { campo: 'ativo', rotulo: 'No site', tipo: 'booleano' },
    ],
    campos: [
      { icone: 'bi-type-h1', nome: 'titulo', rotulo: 'Título', tipo: 'texto', placeholder: 'Ex.: Cuidados depois do botox', obrigatorio: true, maximo: 150 },
      { nome: 'categoria_id', rotulo: 'Categoria', tipo: 'selecao', obrigatorio: true, opcoesDe: '/categorias-blog', largura: 'metade' },
      { nome: 'publicado_em', rotulo: 'Data de publicação', tipo: 'data', placeholder: 'dd/mm/aaaa', obrigatorio: true, padrao: hojeIso(), largura: 'metade', dica: 'Data futura: o post aparece no site nesse dia.' },
      { nome: 'foto', rotulo: 'Foto de capa', tipo: 'imagem', atual: 'foto_url', obrigatorioAoCriar: true },
      { icone: 'bi-universal-access', nome: 'foto_alt', rotulo: 'Descrição da foto', tipo: 'texto', placeholder: 'Ex.: Paciente em avaliação na clínica.', maximo: 255, dica: 'Lida em voz alta por quem não enxerga.' },
      { icone: 'bi-card-text', nome: 'resumo', rotulo: 'Resumo', tipo: 'texto', placeholder: 'Ex.: O que fazer nos primeiros dias depois da aplicação.', obrigatorio: true, maximo: 255, dica: 'Aparece nos cartões e no Google.' },
      { nome: 'conteudo', rotulo: 'Conteúdo', tipo: 'editor', placeholder: 'Escreva o texto do post aqui.', obrigatorio: true },
      ativo,
    ],
  },
  'categorias-blog': {
    titulo: 'Categorias do blog',
    singular: 'categoria',
    genero: 'a',
    nome: 'nome',
    colunas: [{ campo: 'nome', rotulo: 'Nome' }, { campo: 'total_posts', rotulo: 'Posts' }, { campo: 'ordem', rotulo: 'Ordem' }],
    campos: [{ icone: 'bi-bookmarks', nome: 'nome', rotulo: 'Nome', tipo: 'texto', placeholder: 'Ex.: Cuidados', obrigatorio: true, maximo: 60 }, ordem],
  },
  usuarios: {
    titulo: 'Administradores',
    singular: 'administrador',
    genero: 'o',
    nome: 'name',
    colunas: [{ campo: 'name', rotulo: 'Nome' }, { campo: 'email', rotulo: 'E-mail' }],
    campos: [
      { icone: 'bi-person', nome: 'name', rotulo: 'Nome', tipo: 'texto', placeholder: 'Ex.: Maria Silva', obrigatorio: true, maximo: 255 },
      { icone: 'bi-envelope', nome: 'email', rotulo: 'E-mail', tipo: 'email', placeholder: 'Ex.: maria@email.com', obrigatorio: true, maximo: 255 },
      { icone: 'bi-lock', secao: 'Acesso', nome: 'password', rotulo: 'Senha', tipo: 'senha', placeholder: 'Pelo menos 10 caracteres', obrigatorioAoCriar: true, dica: 'Pelo menos 10 caracteres, com letras e números. Na edição, deixe em branco para manter.' },
    ],
  },
}

export const CAMPOS_EMPRESA: CampoFormulario[] = [
  { icone: 'bi-shop', secao: 'Contato', largura: 'inteira', nome: 'nome', rotulo: 'Nome da clínica', tipo: 'texto', placeholder: 'Ex.: Clínica Arte Estética', obrigatorio: true },
  { icone: 'bi-card-text', secao: 'Contato', largura: 'inteira', nome: 'cnpj', rotulo: 'CNPJ', tipo: 'texto', placeholder: '00.000.000/0000-00', maximo: 18, dica: 'Aparece no rodapé do site. Ex.: 00.000.000/0000-00' },
  { icone: 'bi-whatsapp', secao: 'Contato', largura: 'metade', nome: 'whatsapp', rotulo: 'WhatsApp', tipo: 'texto', placeholder: '(44) 99999-9999', dica: 'Com DDD. Ex.: (44) 99999-9999.' },
  { icone: 'bi-telephone', secao: 'Contato', largura: 'metade', nome: 'telefone', rotulo: 'Telefone', tipo: 'texto', placeholder: '(44) 3622-0000' },
  { icone: 'bi-instagram', secao: 'Contato', largura: 'metade', nome: 'instagram', rotulo: 'Instagram', tipo: 'texto', placeholder: 'Ex.: dra.artemizia__harmonizacao', dica: 'Só o nome do perfil, sem @.' },
  { icone: 'bi-envelope', secao: 'Contato', largura: 'metade', nome: 'email', rotulo: 'E-mail', tipo: 'email', placeholder: 'Ex.: contato@clinica.com.br' },
  { icone: 'bi-signpost', secao: 'Endereço', largura: 'metade', nome: 'endereco', rotulo: 'Rua ou avenida', tipo: 'texto', placeholder: 'Ex.: Av. Paraná' },
  { icone: 'bi-hash', secao: 'Endereço', largura: 'metade', nome: 'numero', rotulo: 'Número', tipo: 'texto', placeholder: 'Ex.: 1234' },
  { icone: 'bi-geo', secao: 'Endereço', largura: 'metade', nome: 'bairro', rotulo: 'Bairro', tipo: 'texto', placeholder: 'Ex.: Zona IV' },
  { icone: 'bi-building', secao: 'Endereço', largura: 'metade', nome: 'cidade', rotulo: 'Cidade', tipo: 'texto', placeholder: 'Ex.: Umuarama' },
  { icone: 'bi-map', secao: 'Endereço', largura: 'metade', nome: 'estado', rotulo: 'Estado (sigla)', tipo: 'texto', placeholder: 'Ex.: PR', maximo: 2 },
  { icone: 'bi-mailbox', secao: 'Endereço', largura: 'metade', nome: 'cep', rotulo: 'CEP', tipo: 'texto', placeholder: '00000-000', maximo: 9 },
  { icone: 'bi-clock', secao: 'Atendimento', largura: 'inteira', nome: 'horario_atendimento', rotulo: 'Horário de atendimento', tipo: 'area', placeholder: 'Ex.: Segunda a sexta: 09:00 às 18:00', maximo: 255, dica: 'Uma linha por período. Ex.: Sábado: 08:00 às 12:00' },
  { icone: 'bi-geo-alt', secao: 'Atendimento', largura: 'inteira', nome: 'maps_url', rotulo: 'Link do Google Maps', tipo: 'texto', placeholder: 'https://maps.app.goo.gl/...', dica: 'Opcional. Começa com https://' },
  { icone: 'bi-list-ul', secao: 'Atendimento', largura: 'inteira', nome: 'produtos_orcamento', oculto: true, rotulo: 'Produtos do "Monte seu orçamento"', tipo: 'linhas', placeholder: 'Ex.: Botox', obrigatorio: true, dica: 'Um produto por linha.' },
]

export const CAMPOS_TEXTOS: CampoFormulario[] = [
  { nome: 'hero_titulo', rotulo: 'Título principal', tipo: 'texto', placeholder: 'Ex.: Naturalidade e segurança em cada detalhe', obrigatorio: true, maximo: 120, icone: 'bi-type-h1', secao: 'Página inicial' },
  { nome: 'hero_texto', rotulo: 'Texto abaixo do título', tipo: 'area', placeholder: 'Ex.: Harmonização facial e estética em Umuarama há mais de 15 anos.', obrigatorio: true, maximo: 300, secao: 'Página inicial' },
  { nome: 'hero_foto', rotulo: 'Foto do topo', tipo: 'imagem', atual: 'hero_foto_url', secao: 'Página inicial' },
  { nome: 'atendimento_foto', rotulo: 'Foto da seção "15 anos"', tipo: 'imagem', atual: 'atendimento_foto_url', secao: 'Página inicial' },
  { nome: 'venha_foto', rotulo: 'Foto de "Venha até a clínica"', tipo: 'imagem', atual: 'venha_foto_url', dica: 'Aparece na página inicial e em Contato.', secao: 'Página inicial' },
  { nome: 'instagram_foto_1', rotulo: 'Foto 1', tipo: 'imagem', atual: 'instagram_foto_1_url', secao: 'Fotos do Instagram' },
  { nome: 'instagram_foto_2', rotulo: 'Foto 2', tipo: 'imagem', atual: 'instagram_foto_2_url', secao: 'Fotos do Instagram' },
  { nome: 'instagram_foto_3', rotulo: 'Foto 3', tipo: 'imagem', atual: 'instagram_foto_3_url', secao: 'Fotos do Instagram' },
  { nome: 'instagram_foto_4', rotulo: 'Foto 4', tipo: 'imagem', atual: 'instagram_foto_4_url', secao: 'Fotos do Instagram' },
  { nome: 'instagram_foto_5', rotulo: 'Foto 5', tipo: 'imagem', atual: 'instagram_foto_5_url', secao: 'Fotos do Instagram' },
  { nome: 'sobre_titulo', oculto: true, rotulo: 'Título da página', tipo: 'texto', placeholder: 'Ex.: Sobre a Clínica Arte Estética', obrigatorio: true, maximo: 120, icone: 'bi-type-h1', secao: 'Sobre nós' },
  { nome: 'sobre_foto', rotulo: 'Foto do topo', tipo: 'imagem', atual: 'sobre_foto_url', secao: 'Sobre nós' },
  { nome: 'sobre_h1', rotulo: 'Título do topo', tipo: 'editor', placeholder: 'Ex.: Naturalidade e Segurança', barra: 'titulo', obrigatorio: true, dica: 'O que estiver em itálico fica rosa, em outra linha.', secao: 'Sobre nós' },
  { nome: 'sobre_descricao', rotulo: 'Texto do topo', tipo: 'editor', placeholder: 'Escreva o texto que fica no topo da página Sobre.', barra: 'texto', obrigatorio: true, secao: 'Sobre nós' },
  { nome: 'sobre_historia_titulo', rotulo: 'Título da história', tipo: 'editor', placeholder: 'Ex.: Uma história de mais de 15 anos', barra: 'titulo', obrigatorio: true, dica: 'O que estiver em itálico fica rosa.', secao: 'Sobre nós' },
  { nome: 'sobre_historia_texto', rotulo: 'Texto da história', tipo: 'editor', placeholder: 'Conte a história da clínica.', barra: 'texto', obrigatorio: true, secao: 'Sobre nós' },
  { nome: 'sobre_atende_titulo', rotulo: 'Título de quem atende', tipo: 'editor', placeholder: 'Ex.: Quem atende', barra: 'titulo', obrigatorio: true, secao: 'Sobre nós' },
  { nome: 'sobre_atende_nome', rotulo: 'Nome de quem atende', tipo: 'editor', placeholder: 'Ex.: Dra. Artemizia', barra: 'titulo', obrigatorio: true, secao: 'Sobre nós' },
  { nome: 'quem_somos', rotulo: 'Texto de quem atende', tipo: 'editor', placeholder: 'Escreva sobre quem atende.', barra: 'texto', obrigatorio: true, secao: 'Sobre nós' },
  { nome: 'quem_somos_foto', rotulo: 'Foto de "Quem somos"', tipo: 'imagem', atual: 'quem_somos_foto_url', secao: 'Sobre nós' },
  { nome: 'quem_somos_foto_alt', rotulo: 'Descrição da foto', tipo: 'texto', placeholder: 'Ex.: Dra. Artemizia na clínica.', obrigatorio: true, maximo: 255, icone: 'bi-universal-access', dica: 'Lida em voz alta por quem não enxerga.', secao: 'Sobre nós' },
  {
    nome: 'procedimentos_scroll',
    rotulo: 'Como os procedimentos passam',
    tipo: 'selecao',
    padrao: 'alternado',
    opcoes: [
      { valor: 'alternado', rotulo: 'Alternando: para a direita e para baixo' },
      { valor: 'direita', rotulo: 'Sempre para a direita' },
      { valor: 'normal', rotulo: 'Para baixo, rolagem normal' },
    ],
    dica: 'Vale no computador. No celular a página rola para baixo.',
    secao: 'Procedimentos',
  },
  { nome: 'o_que_fazemos', oculto: true, rotulo: 'Cartões', tipo: 'itens', item: 'cartão', minItens: 1, maxItens: 30, obrigatorio: true, secao: 'O que nós fazemos' },
  { nome: 'passos', oculto: true, rotulo: 'Passos (de 2 a 4)', tipo: 'itens', item: 'passo', minItens: 2, maxItens: 4, obrigatorio: true, secao: 'Como é o atendimento' },
]
