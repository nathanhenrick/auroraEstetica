<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const naoEncontrada = computed(() => (props.error.status || 500) === 404)
const titulo = computed(() => (naoEncontrada.value ? 'Página não encontrada' : 'Não deu para abrir essa página'))
const texto = computed(() => (naoEncontrada.value ? 'A página que você abriu não existe.' : 'Tente de novo em instantes.'))

useHead({ title: () => `Clínica Aurora Estética | ${titulo.value}` })
</script>

<template>
  <main class="erro">
    <img src="/logo.svg" alt="" width="240" height="80">
    <h1>{{ titulo }}</h1>
    <p>{{ texto }}</p>
    <!-- href em vez de rota: recarregar a página é o que limpa o erro. -->
    <Botao href="/">Voltar ao início</Botao>
  </main>
</template>

<style scoped>
.erro {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 100vh;
  min-height: 100svh;
  padding: 32px 20px;
  text-align: center;
  background: var(--lilas);
}

img {
  width: min(200px, 60vw);
  height: auto;
}

h1 {
  font-size: clamp(26px, 5vw, 38px);
  line-height: 1.2;
  text-wrap: balance;
}

.erro > .botao {
  min-width: min(240px, 100%);
  padding-inline: 24px;
  font-size: 16px;
}
</style>
