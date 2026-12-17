<script setup lang="ts">
const { dados, endereco, formatar } = useContato()

const contato = computed(() =>
  [
    dados.value.whatsapp && `WhatsApp: ${formatar(dados.value.whatsapp)}`,
    dados.value.email && `E-mail: ${dados.value.email}`,
    endereco.value.length && `Endereço: ${endereco.value.join(', ')}`,
  ].filter((l): l is string => !!l),
)

const documento = computed(() => ({
  titulo: 'Política de privacidade',
  descricao: 'Como este site trata os seus dados pessoais, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
  resumo: [],
  secoes: [
    { titulo: 'Quem é responsável', blocos: [{ p: `${dados.value.nome}${dados.value.cnpj ? `, CNPJ ${dados.value.cnpj}` : ''}, é a controladora dos dados tratados por meio deste site.` }] },
    { titulo: 'Quais dados são tratados', blocos: [
      { p: 'O site não tem cadastro de visitantes, formulário de contato nem ferramenta de publicidade. Podem ser tratados:' },
      { lista: [
        'dados técnicos de acesso, como endereço IP, data, hora e navegador, registrados pelo servidor para manter o site no ar e seguro;',
        'a sua escolha no aviso de cookies, guardada no seu navegador;',
        ...(dados.value.google_analytics_id ? ['se você aceitar os cookies, dados de navegação para contar visitas (páginas vistas, origem da visita, cidade aproximada e cliques em contato), pelo Google Analytics;'] : []),
        'o que você escolher contar à clínica ao iniciar uma conversa pelo WhatsApp, Instagram, telefone ou e-mail.',
      ] },
      { p: 'Não envie exames, fotos clínicas ou informações de saúde por este site. Dados de saúde são dados sensíveis e devem ser tratados diretamente com a clínica, no atendimento.' },
    ] },
    { titulo: 'Para que e com qual base legal', blocos: [{ lista: [
      'responder ao seu contato ou pedido de orçamento: procedimentos preliminares a um contrato (art. 7º, V);',
      'manter o site funcionando e prevenir abuso: legítimo interesse (art. 7º, IX);',
      'guardar registros de acesso: obrigação legal do Marco Civil da Internet (art. 7º, II, da LGPD);',
      'carregar o mapa do Google e, quando ativo, o Google Analytics: consentimento (art. 7º, I).',
    ] }] },
    { titulo: 'Cookies', blocos: [
      { p: 'O site usa um cookie necessário para lembrar a sua escolha neste aviso, por até 180 dias. A área administrativa, de uso restrito da clínica, usa um cookie de sessão.' },
      ...(dados.value.google_analytics_id ? [{ p: 'Com o seu aceite, o Google Analytics define cookies (_ga e _ga_*) para contar visitas. Se você recusar depois, eles são apagados.' }] : []),
      { p: 'O mapa do rodapé é fornecido pelo Google, que define cookies próprios. Ele só é carregado se você aceitar. Você pode mudar a escolha a qualquer momento em "Preferências de cookies", no rodapé.' },
    ] },
    { titulo: 'Com quem os dados são compartilhados', blocos: [{ p: 'A clínica não vende dados pessoais. Eles podem passar por fornecedores de hospedagem e, quando você usa esses canais, por WhatsApp e Instagram (Meta) e Google Maps (Google), que seguem as próprias políticas e podem tratar dados fora do Brasil.' }] },
    { titulo: 'Por quanto tempo', blocos: [{ p: 'Registros de acesso são guardados por 6 meses, conforme o Marco Civil da Internet. Conversas e dados de atendimento são mantidos pelo tempo necessário ao atendimento e às obrigações legais e sanitárias da clínica.' }] },
    { titulo: 'Seus direitos', blocos: [
      { p: 'O art. 18 da LGPD garante a você, entre outros direitos:' },
      { lista: ['confirmar se há tratamento e acessar os seus dados;', 'corrigir dados incompletos ou errados;', 'pedir anonimização, bloqueio ou eliminação;', 'pedir portabilidade;', 'saber com quem houve compartilhamento;', 'revogar o consentimento;', 'reclamar à Autoridade Nacional de Proteção de Dados (ANPD).'] },
    ] },
    { titulo: 'Como falar com a clínica', blocos: contato.value.length
      ? [{ p: 'Para exercer os seus direitos ou tirar dúvidas sobre esta política:' }, { lista: contato.value }]
      : [{ p: 'Para exercer os seus direitos, fale com a clínica pelos canais informados neste site.' }] },
    { titulo: 'Mudanças nesta política', blocos: [{ p: 'Esta política pode ser atualizada. A versão em vigor é sempre a publicada nesta página.' }] },
  ],
}))

useSeo('Política de privacidade', () => documento.value.descricao)
</script>

<template>
  <SiteLegal :documento="documento" />
</template>
