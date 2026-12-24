<script setup lang="ts">
const { dados } = useContato()

const documento = computed(() => ({
  titulo: 'Termos de uso',
  descricao: 'Condições para usar o site da Clínica Aurora Estética.',
  resumo: [],
  secoes: [
    { titulo: 'O que é este site', blocos: [{ p: `Este site apresenta ${dados.value.nome}${dados.value.cnpj ? `, CNPJ ${dados.value.cnpj}` : ''}, e os canais para falar com a clínica. Não há venda, pagamento ou agendamento automático por aqui.` }] },
    { titulo: 'Conteúdo informativo', blocos: [{ p: 'As informações têm caráter geral e não substituem consulta, diagnóstico ou orientação profissional. A indicação de qualquer procedimento depende de avaliação individual, e os resultados variam de pessoa para pessoa.' }] },
    { titulo: 'Imagens', blocos: [{ p: 'Fotos marcadas como ilustrativas não mostram pacientes, atendimentos ou resultados da clínica e não representam promessa de resultado.' }] },
    { titulo: 'Orçamentos', blocos: [{ p: 'Valores, prazos e condições são informados pela clínica no atendimento. Nada neste site constitui oferta de preço.' }] },
    { titulo: 'Emergências', blocos: [{ p: 'O site e o WhatsApp não são canais de emergência. Em caso de dor forte, reação grave, mudança na visão ou dificuldade para respirar, procure um serviço de urgência ou ligue para o SAMU, 192.' }] },
    { titulo: 'Links externos', blocos: [{ p: 'O site leva a serviços de terceiros, como WhatsApp, Instagram e Google Maps, que têm termos e políticas próprios.' }] },
    { titulo: 'Propriedade intelectual', blocos: [{ p: 'A marca, o logo e os textos deste site não podem ser reproduzidos para fins comerciais sem autorização.' }] },
    { titulo: 'Lei aplicável', blocos: [{ p: 'Estes termos seguem as leis brasileiras, incluindo o Código de Defesa do Consumidor. Eles podem ser atualizados, e a versão em vigor é a publicada nesta página.' }] },
  ],
}))

useSeo('Termos de uso', () => documento.value.descricao)
</script>

<template>
  <SiteLegal :documento="documento" />
</template>
