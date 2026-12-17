/** Conteúdo de cada procedimento que não existe na API. Texto do design aprovado, por slug. */
export interface ConteudoProcedimento {
  imagem: string
  resumo: string
  oQueE: string
  paraQuem: string
}

export const conteudoProcedimentos: Record<string, ConteudoProcedimento> = {
  'harmonizacao-facial': {
    imagem: '/design/harmonizacao-facial.jpg',
    resumo: 'Planejamento das proporções e do equilíbrio do rosto.',
    oQueE: 'É o planejamento conjunto de procedimentos para o rosto, pensando nas proporções e no equilíbrio entre as regiões.',
    paraQuem: 'Para quem quer avaliar o rosto como um todo antes de decidir por um procedimento isolado.',
  },
  preenchimento: {
    imagem: '/design/preenchimento.jpg',
    resumo: 'Volume ou contorno em pontos específicos do rosto.',
    oQueE: 'É a aplicação de um produto preenchedor, em geral à base de ácido hialurônico, para volume ou contorno em pontos específicos.',
    paraQuem: 'Para quem quer conversar sobre volume ou contorno em regiões como lábios, maçãs do rosto ou queixo.',
  },
  rinomodelacao: {
    imagem: '/design/rinomodelacao.jpg',
    resumo: 'Contorno do nariz com preenchedor, sem cirurgia.',
    oQueE: 'É o ajuste do contorno do nariz com preenchedor, sem cirurgia. Não substitui a rinoplastia nem trata problemas respiratórios.',
    paraQuem: 'Para quem quer avaliar mudanças pontuais no contorno do nariz. Nem todo caso tem indicação.',
  },
  botox: {
    imagem: '/design/botox.jpg',
    resumo: 'Toxina botulínica para as linhas de expressão.',
    oQueE: 'É a aplicação de toxina botulínica em músculos específicos, usada para suavizar linhas de expressão por um período.',
    paraQuem: 'Para quem se incomoda com linhas de expressão, como as da testa ou ao redor dos olhos.',
  },
  'bioestimulador-de-colageno': {
    imagem: '/design/bioestimulador.jpg',
    resumo: 'Estímulo à produção de colágeno pela pele.',
    oQueE: 'É a aplicação de substâncias que estimulam a pele a produzir colágeno. O processo é gradual.',
    paraQuem: 'Para quem quer conversar sobre firmeza e qualidade da pele, no rosto ou em outras regiões indicadas.',
  },
  'remocao-de-tatuagem': {
    imagem: '/design/remocao-de-tatuagem.jpg',
    resumo: 'Técnica para clarear ou remover o pigmento.',
    oQueE: 'É o uso de técnica própria para clarear ou remover o pigmento da pele. O número de sessões varia e nem todo pigmento sai por completo.',
    paraQuem: 'Para quem quer clarear ou remover uma tatuagem. Cor, tamanho, local e tipo de pele mudam o planejamento.',
  },
  fotodepilacao: {
    imagem: '/design/fotodepilacao.jpg',
    resumo: 'Depilação com luz para reduzir o crescimento dos pelos.',
    oQueE: 'É a depilação com luz, que atua no folículo para reduzir o crescimento dos pelos ao longo de várias sessões.',
    paraQuem: 'Para quem quer reduzir a frequência da depilação. Cor da pele e do pelo influenciam a indicação.',
  },
  cilios: {
    imagem: '/design/cilios.jpg',
    resumo: 'Desenho, curvatura e realce dos cílios.',
    oQueE: 'É o trabalho de desenho, curvatura e realce dos cílios. A técnica é escolhida conforme os fios e o efeito desejado.',
    paraQuem: 'Para quem quer realçar o olhar. Alergias e sensibilidade nos olhos precisam ser informadas antes.',
  },
}

/** Igual em todos os procedimentos no design. */
export const passosDaSessao = [
  'Avaliação: conversa sobre o que você procura, seu histórico de saúde e a indicação.',
  'Planejamento: a profissional explica a técnica, os cuidados, os riscos e o orçamento.',
  'O procedimento: realizado conforme o planejado, com o tempo de sessão informado antes.',
  'Depois: você recebe as orientações de cuidado e combina o retorno, se houver.',
]
