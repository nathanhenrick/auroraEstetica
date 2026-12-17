<template>
  <div class="carregando" role="status">
    <span class="roda" aria-hidden="true" />
    <span class="so-leitor">Carregando…</span>
  </div>
</template>

<style scoped>
.carregando {
  display: flex;
  justify-content: center;
  padding: 32px 0;
}

.roda {
  width: 48px;
  height: 48px;
  border: 5px solid var(--roxo);
  border-bottom-color: transparent;
  border-radius: 50%;
  animation: girar 1s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}
</style>
