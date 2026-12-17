<script setup lang="ts">
/** Aviso de lista vazia, no site e no painel. O que fazer em seguida entra no slot. */
defineProps<{ titulo: string; texto?: string }>()
</script>

<template>
  <div class="sem">
    <img class="marca" src="/logo.svg" alt="" width="160" height="53">
    <h2>{{ titulo }}</h2>
    <p v-if="texto">{{ texto }}</p>
    <div v-if="$slots.default" class="acoes">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.sem {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 24px;
  border-radius: 12px;
  background: var(--lilas);
  text-align: center;
}

.marca {
  width: 160px;
  height: auto;
}

h2 {
  font-size: clamp(22px, 3cqw, 28px);
}

p {
  max-width: 44ch;
  color: var(--suave);
  overflow-wrap: anywhere;
}

.acoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 8px;
}
</style>
