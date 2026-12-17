<script setup lang="ts">
/** Botão de contato: WhatsApp; sem ele, telefone; sem os dois, Instagram. Sem nenhum, não aparece. */
const props = withDefaults(
  defineProps<{ rotulo: string; mensagem?: string; tom?: 'branca' | 'rosa' | 'preta'; media?: boolean }>(),
  { mensagem: undefined, tom: 'branca' },
)
const { whatsapp, telefone, instagram } = useContato()
const acao = computed(() => {
  const wa = whatsapp(props.mensagem)
  if (wa) return { href: wa, rotulo: props.rotulo }
  if (telefone.value) return { href: telefone.value.href, rotulo: 'Ligar para a clínica' }
  if (instagram.value) return { href: instagram.value.href, rotulo: 'Falar pelo Instagram' }
  return null
})
</script>

<template>
  <Botao v-if="acao" :href="acao.href" class="pilula" :class="[`pilula--${tom}`, { 'pilula--media': media }]">
    {{ acao.rotulo }}
  </Botao>
</template>
