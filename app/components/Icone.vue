<script setup lang="ts">
import { ICONES, type NomeIcone } from '~/utils/icones'

const props = withDefaults(defineProps<{ nome: NomeIcone; tamanho?: number }>(), { tamanho: 20 })
const desenho = computed(() => ICONES[props.nome])
</script>

<template>
  <!-- O conteúdo vem de um arquivo fixo do projeto, nunca de dados do usuário. -->
  <svg
    :width="tamanho"
    :height="tamanho"
    viewBox="0 0 24 24"
    :fill="desenho.cheio ? 'currentColor' : 'none'"
    :stroke="desenho.cheio ? undefined : 'currentColor'"
    :stroke-width="desenho.cheio ? undefined : desenho.traco"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class="icone"
    v-html="desenho.corpo"
  />
</template>

<style scoped>
.icone {
  flex: none;
}
</style>
