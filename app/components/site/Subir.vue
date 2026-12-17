<script setup lang="ts">
const visivel = ref(false)
function aoRolar() {
  visivel.value = window.scrollY > 500
}
onMounted(() => {
  aoRolar()
  window.addEventListener('scroll', aoRolar, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', aoRolar))

function subir() {
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduzido ? 'instant' : 'smooth' })
  // O botão some lá em cima: o foco do teclado vai para o conteúdo.
  document.getElementById('conteudo')?.focus({ preventScroll: true })
}
</script>

<template>
  <Transition name="subir">
    <button v-show="visivel" type="button" class="pilula pilula--rosa efeito subir" aria-label="Voltar ao topo" @click="subir">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
    </button>
  </Transition>
</template>

<style scoped>
.subir.subir.subir {
  position: fixed;
  z-index: 40;
  right: var(--lado);
  bottom: calc(22px + env(safe-area-inset-bottom));
  width: 52px;
  min-height: 52px;
  height: 52px;
  padding: 0;
  align-items: center;
  justify-content: center;
  /* Contorno na própria borda: em box-shadow o anel saía fino e mais grosso de um lado. */
  border: 2px solid #030203;
  box-shadow: none;
  transition:
    opacity 0.5s cubic-bezier(0.6, 0, 0.2, 1),
    translate 0.5s cubic-bezier(0.6, 0, 0.2, 1),
    color 0.25s ease-out,
    border-color 0.25s ease-out;
}

/* No hover o botão fica preto: o contorno branco mantém o círculo visível nas seções pretas. */
@media (hover: hover) {
  .subir.subir.subir.subir.subir:hover {
    border-color: #fff;
  }
}

.subir.subir.subir.subir-enter-from,
.subir.subir.subir.subir-leave-to {
  opacity: 0;
  translate: 0 28px;
}

@media (prefers-reduced-motion: reduce) {
  .subir.subir.subir {
    transition: none;
  }
}
</style>
