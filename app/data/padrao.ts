// Usado só quando a API está fora do ar, para o site não quebrar. Mesmo formato da API.
import type { CategoriaGaleria, Empresa, Pergunta, Servico, TextosSite } from '~/types'
import { conteudoProcedimentos } from './procedimentos'

export const empresaPadrao: Empresa = {
  nome: 'Clínica Arte Estética',
  cnpj: null,
  telefone: '',
  whatsapp: '44999313940',
  instagram: 'dra.artemizia__harmonizacao',
  email: null,
  endereco: 'Av. Dr. Luís Teixeira Mendes',
  numero: '6188',
  bairro: 'Zona IV',
  cidade: 'Umuarama',
  estado: 'PR',
  cep: '',
  horario_atendimento: 'Segunda-feira: 08:00 às 18:00\nTerça a sexta: 08:00 às 19:00\nSábado: 08:00 às 14:00\nDomingo: fechado',
  maps_url: null,
  produtos_orcamento: ['Harmonização facial', 'Preenchimento', 'Rinomodelação', 'Botox', 'Bioestimulador de colágeno', 'Remoção de tatuagem', 'Fotodepilação', 'Cílios'],
  google_analytics_id: null,
}

const titulosPadrao: Record<string, string> = {
  'harmonizacao-facial': 'Harmonização facial',
  preenchimento: 'Preenchimento',
  rinomodelacao: 'Rinomodelação',
  botox: 'Botox',
  'bioestimulador-de-colageno': 'Bioestimulador de colágeno',
  'remocao-de-tatuagem': 'Remoção de tatuagem',
  fotodepilacao: 'Fotodepilação',
  cilios: 'Cílios',
}

export const servicosPadrao: Servico[] = Object.entries(titulosPadrao).map(([slug, titulo], i) => ({
  id: i + 1,
  titulo,
  slug,
  descricao: conteudoProcedimentos[slug]?.resumo ?? '',
  mensagem_whatsapp: `Olá! Gostaria de um orçamento de ${titulo}.`,
  foto_url: null,
  foto_alt: null,
  foto_posicao: '50% 50%',
  ordem: i + 1,
  ativo: true,
  destaque_home: i < 4,
}))

export const galeriaPadrao: CategoriaGaleria[] = []

export const perguntasPadrao: Pergunta[] = [
  { id: 1, pergunta: 'Os procedimentos doem?', resposta: 'Depende do procedimento, da região e da sensibilidade de cada pessoa. Em muitos casos pode haver desconforto. Converse na avaliação sobre o que esperar e sobre formas de reduzir o incômodo.', ordem: 1, ativo: true, destaque_home: true },
  { id: 2, pergunta: 'Quanto tempo leva a recuperação?', resposta: 'Varia conforme o procedimento e o organismo. Inchaço, vermelhidão ou pequenos roxos podem ocorrer. O prazo para o seu caso é passado na avaliação.', ordem: 2, ativo: true, destaque_home: true },
  { id: 3, pergunta: 'Quais cuidados devo ter depois?', resposta: 'As orientações são dadas para cada procedimento. Em geral podem incluir evitar sol, calor, exercício intenso ou tocar na região por um período. Siga o que a profissional indicar.', ordem: 3, ativo: true, destaque_home: true },
  { id: 4, pergunta: 'Existem contraindicações?', resposta: 'Sim. Gravidez, amamentação, alergias, infecções na região, algumas doenças e o uso de certos medicamentos podem contraindicar ou adiar um procedimento. Informe todo o seu histórico de saúde na avaliação.', ordem: 4, ativo: true, destaque_home: true },
  { id: 5, pergunta: 'Preciso de avaliação antes?', resposta: 'Sim. A indicação de qualquer procedimento depende de avaliação profissional individual.', ordem: 5, ativo: true, destaque_home: false },
  { id: 6, pergunta: 'Quantas sessões são necessárias?', resposta: 'Depende do procedimento e do caso. Alguns são feitos em uma sessão, outros pedem várias. O planejamento é conversado na avaliação.', ordem: 6, ativo: true, destaque_home: false },
  { id: 7, pergunta: 'E se eu notar algo diferente depois?', resposta: 'Fale com a clínica assim que notar. Se houver dor forte, alteração na cor da pele, mudança na visão ou dificuldade para respirar, procure atendimento médico de urgência.', ordem: 7, ativo: true, destaque_home: false },
  { id: 8, pergunta: 'Como peço um orçamento?', resposta: 'Fale com a clínica pelos canais informados no site. Diga qual procedimento você procura, ou conte o que gostaria de avaliar.', ordem: 8, ativo: true, destaque_home: false },
]

/** Mostrado se a API estiver fora do ar. Os valores atuais ficam no painel. */
export const textosPadrao: TextosSite = {
  hero_titulo: 'Naturalidade e segurança em cada detalhe',
  hero_texto: 'Harmonização facial e estética em Umuarama há mais de 15 anos.',
  hero_foto_url: null,
  atendimento_foto_url: null,
  venha_foto_url: null,
  sobre_foto_url: null,
  instagram_foto_1_url: null,
  instagram_foto_2_url: null,
  instagram_foto_3_url: null,
  instagram_foto_4_url: null,
  instagram_foto_5_url: null,
  sobre_titulo: 'Sobre a Clínica Arte Estética',
  sobre_descricao:
    '<p>A Clínica Arte Estética trabalha com harmonização facial e procedimentos estéticos em Umuarama há mais de 15 anos.</p>',
  sobre_h1: 'Naturalidade <em>e Segurança</em>',
  sobre_historia_titulo: 'Uma história de <em>mais de 15 anos</em>',
  sobre_historia_texto:
    '<p>A Clínica Arte Estética atende em Umuarama, na Zona IV, com harmonização facial e procedimentos estéticos. São mais de 15 anos de trabalho, com naturalidade e segurança em cada detalhe.</p>',
  sobre_atende_titulo: 'Quem <em>atende</em>',
  sobre_atende_nome: 'Dra. Artemizia',
  quem_somos:
    '<p>Harmonização facial, botox, preenchimentos, rinomodelação e bioestimulador de colágeno, em Umuarama. A conversa começa pelo WhatsApp e a indicação de cada procedimento é feita em avaliação.</p>',
  quem_somos_foto_url: null,
  quem_somos_foto_alt: 'Clínica Arte Estética',
  o_que_fazemos: [
    { titulo: 'Harmonização facial', texto: 'Procedimentos para o rosto, planejados após avaliação individual.' },
    { titulo: 'Preenchimento', texto: 'Preenchimento em áreas do rosto, conforme indicação.' },
    { titulo: 'Rinomodelação', texto: 'Procedimento não cirúrgico na região do nariz.' },
    { titulo: 'Botox', texto: 'Aplicação de toxina botulínica, conforme indicação profissional.' },
    { titulo: 'Bioestimulador de colágeno', texto: 'Aplicação para estimular a produção de colágeno.' },
    { titulo: 'Remoção de tatuagem', texto: 'Sessões para clareamento ou remoção de tatuagem.' },
    { titulo: 'Fotodepilação', texto: 'Sessões para redução dos pelos com luz.' },
    { titulo: 'Cílios', texto: 'Procedimentos estéticos para os cílios.' },
  ],
  passos: [
    { titulo: 'Entre em contato', texto: 'Fale com a clínica para tirar dúvidas iniciais e pedir um horário.' },
    { titulo: 'Avaliação', texto: 'O seu caso é avaliado individualmente, com atenção ao histórico de saúde.' },
    { titulo: 'Planejamento', texto: 'Você recebe as informações sobre o procedimento, os cuidados, os riscos e o valor antes de decidir.' },
    { titulo: 'Procedimento e acompanhamento', texto: 'O procedimento é realizado na data combinada, com orientações para o período seguinte.' },
  ],
  procedimentos_scroll: 'alternado',
}
