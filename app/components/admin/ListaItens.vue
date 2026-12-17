<script setup lang="ts">
/** Lista de título e texto, com incluir, remover e mudar a ordem. */
import type { ItemTexto } from '~/types'

const props = defineProps<{ id: string; rotulo: string; item: string; minimo: number; maximo: number }>()
const itens = defineModel<ItemTexto[]>({ required: true })

// Chave estável por item: sem ela, mover um item deixaria o foco no lugar errado.
const chaves = new WeakMap<ItemTexto, number>()
let proxima = 0
const chave = (item: ItemTexto) => chaves.get(item) ?? (chaves.set(item, ++proxima), proxima)

const incluir = () => (itens.value = [...itens.value, { titulo: '', texto: '' }])
const remover = (i: number) => (itens.value = itens.value.filter((_, n) => n !== i))

function mover(i: number, passo: number) {
  const lista = [...itens.value]
  const [tirado] = lista.splice(i, 1)
  lista.splice(i + passo, 0, tirado!)
  itens.value = lista
}

const nome = computed(() => props.item.charAt(0).toUpperCase() + props.item.slice(1))
</script>

<template>
  <div class="lista" role="group" :aria-label="rotulo">
    <p class="rotulo">{{ rotulo }}</p>

    <div v-for="(atual, i) in itens" :key="chave(atual)" class="linha">
      <div class="topo">
        <span>{{ nome }} {{ i + 1 }}</span>
        <div class="botoes">
          <button type="button" :disabled="i === 0" :aria-label="`Subir ${item} ${i + 1}`" @click="mover(i, -1)">
            <i class="bi bi-arrow-up" aria-hidden="true" />
          </button>
          <button type="button" :disabled="i === itens.length - 1" :aria-label="`Descer ${item} ${i + 1}`" @click="mover(i, 1)">
            <i class="bi bi-arrow-down" aria-hidden="true" />
          </button>
          <button type="button" :disabled="itens.length <= minimo" :aria-label="`Remover ${item} ${i + 1}`" @click="remover(i)">
            <i class="bi bi-trash" aria-hidden="true" />
          </button>
        </div>
      </div>
      <input :id="i === 0 ? id : undefined" v-model="atual.titulo" type="text" maxlength="80" required :aria-label="`Título do ${item} ${i + 1}`" placeholder="Título">
      <textarea v-model="atual.texto" rows="2" maxlength="255" required :aria-label="`Texto do ${item} ${i + 1}`" placeholder="Texto" />
    </div>

    <button v-if="itens.length < maximo" type="button" class="painel-botao painel-botao--contorno incluir" @click="incluir">
      <i class="bi bi-plus-lg" aria-hidden="true" /> Incluir {{ item }}
    </button>
  </div>
</template>

<style scoped>
.lista {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rotulo {
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
}

.linha {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--linha);
  border-radius: 8px;
}

.topo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--roxo);
  font-size: 14px;
  font-weight: 700;
}

.botoes {
  display: flex;
  gap: 6px;
}

.botoes button {
  width: 32px;
  height: 32px;
  border: 1px solid var(--linha-forte);
  border-radius: 6px;
  background: #fff;
  color: var(--roxo);
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.botoes button:hover:not(:disabled) {
  background: var(--roxo);
  color: #fff;
}

.botoes button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

input,
textarea {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d6cdd5;
  border-radius: 6px;
  background: #fff;
  color: var(--tinta);
  font-size: 14px;
}

textarea {
  resize: vertical;
}

input:focus,
textarea:focus {
  border-color: var(--roxo);
  box-shadow: 0 0 0 3px rgba(167, 7, 93, 0.18);
}

.incluir {
  align-self: flex-start;
}
</style>
