<script setup lang="ts">
import type { NomeIcone } from '~/utils/icones'

const props = withDefaults(
  defineProps<{
    /** Link interno (rota do site). */
    para?: string
    /** Link externo (WhatsApp, telefone, mapa). */
    href?: string
    variante?: 'primario' | 'contorno' | 'branco'
    icone?: NomeIcone
    tamanhoIcone?: number
  }>(),
  { variante: 'primario', para: undefined, href: undefined, icone: undefined, tamanhoIcone: 20 },
)

const EFEITO = { primario: 'efeito--cheio', contorno: 'efeito--contorno', branco: 'efeito--claro' }

const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => (props.para ? NuxtLink : 'a'))
// Link externo (http/https) abre em outra aba. tel:, mailto: e rotas do site ficam como estão.
const atributos = computed(() => {
  if (props.para) return { to: props.para }
  const externo = /^https?:\/\//i.test(props.href ?? '')
  return externo ? { href: props.href, target: '_blank', rel: 'noopener noreferrer' } : { href: props.href }
})
</script>

<template>
  <component :is="tag" v-bind="atributos" class="botao efeito" :class="[`botao--${variante}`, EFEITO[variante]]">
    <Icone v-if="icone" :nome="icone" :tamanho="tamanhoIcone" />
    <slot />
  </component>
</template>

<style scoped>
.botao {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 48px;
  padding: 12px 10px;
  white-space: nowrap;
  border: 2px solid var(--roxo);
  border-radius: 8px;
  font-weight: 700;
  font-size: clamp(14px, 5cqw, 16px);
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
}

.botao--primario {
  background: var(--roxo);
  color: #fff;
}

.botao--contorno {
  background: #fff;
  color: var(--roxo);
}

.botao--branco {
  background: #fff;
  color: var(--roxo);
  border-color: #fff;
}
</style>
