<script setup lang="ts">
defineProps<{ texto: string; rotulo: string; para?: string; perigo?: boolean }>()
defineEmits<{ acao: [] }>()
</script>

<template>
  <NuxtLink v-if="para" :to="para" class="painel-botao botao" :aria-label="rotulo">{{ texto }}</NuxtLink>
  <button v-else type="button" class="painel-botao botao" :class="{ 'painel-botao--contorno': perigo }" :aria-label="rotulo" @click="$emit('acao')">
    {{ texto }}
  </button>
</template>

<style scoped>
.botao {
  min-height: 38px;
  padding: 4px 16px;
  font-size: 13px;
}
</style>
