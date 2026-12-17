<script setup lang="ts">
/** Painel recolhido de filtros das listas. */
defineProps<{ filtros: { campo: string; rotulo: string; todos: string; opcoes: { valor: string; rotulo: string }[] }[] }>()
const valores = defineModel<Record<string, string>>({ required: true })

const aberto = ref(false)
const ativos = computed(() => Object.values(valores.value).filter(Boolean).length)

const mudar = (campo: string, evento: Event) =>
  (valores.value = { ...valores.value, [campo]: (evento.target as HTMLSelectElement).value })
</script>

<template>
  <div class="filtros">
    <button type="button" class="alternar" :class="{ aberto }" :aria-expanded="aberto" @click="aberto = !aberto">
      <i class="bi bi-sliders" aria-hidden="true" />
      Filtros avançados
      <span v-if="ativos" class="contagem">{{ ativos }}</span>
      <i class="bi" :class="aberto ? 'bi-chevron-up' : 'bi-chevron-down'" aria-hidden="true" />
    </button>

    <div v-show="aberto" class="gaveta">
      <select
        v-for="filtro in filtros"
        :key="filtro.campo"
        :value="valores[filtro.campo] ?? ''"
        :aria-label="filtro.rotulo"
        @change="mudar(filtro.campo, $event)"
      >
        <option value="">{{ filtro.todos }}</option>
        <option v-for="opcao in filtro.opcoes" :key="opcao.valor" :value="opcao.valor">{{ opcao.rotulo }}</option>
      </select>
      <button v-if="ativos" type="button" class="limpar" @click="valores = {}">
        <i class="bi bi-x-circle" aria-hidden="true" /> Limpar filtros
      </button>
    </div>
  </div>
</template>

<style scoped>
.filtros {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-bottom: 16px;
}

.alternar {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border: 1px solid var(--roxo);
  border-radius: 8px;
  background: transparent;
  color: var(--roxo);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.alternar.aberto,
.alternar:hover {
  background: var(--roxo);
  color: #fff;
}

.contagem {
  min-width: 20px;
  border-radius: 999px;
  background: #fff;
  color: var(--roxo);
  font-size: 12px;
  line-height: 20px;
}

.gaveta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  align-self: stretch;
  gap: 10px;
  margin-top: 12px;
  padding: 14px;
  border: 1px solid #ececec;
  border-radius: 12px;
  background: #fafafa;
}

select {
  flex: 1 1 180px;
  max-width: 260px;
  min-height: 34px;
  padding: 4px 8px;
  border: 1px solid var(--linha-forte);
  border-radius: 6px;
  background: #fff;
  font-size: 14px;
}

.limpar {
  margin-left: auto;
  padding: 0;
  border: 0;
  background: none;
  color: var(--roxo);
  font-size: 14px;
  cursor: pointer;
}

.limpar:hover {
  text-decoration: underline;
}
</style>
