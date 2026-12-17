<script setup lang="ts">
import type { CampoFormulario } from '~/utils/formulario'

const props = defineProps<{ campo: CampoFormulario; erro?: string; criando?: boolean; imagemAtual?: string }>()
const valor = defineModel<any>()

const id = computed(() => `campo-${props.campo.nome}`)
const obrigatorio = computed(() => props.campo.obrigatorio || (props.criando && props.campo.obrigatorioAoCriar))
const descricao = computed(() =>
  [props.campo.dica && `${id.value}-dica`, props.erro && `${id.value}-erro`].filter(Boolean).join(' ') || undefined,
)
const tipoEntrada = computed(
  () => ({ numero: 'number', email: 'email', senha: 'password', data: 'date' })[props.campo.tipo as string] ?? 'text',
)
</script>

<template>
  <div class="campo">
    <label v-if="campo.tipo === 'booleano'" class="marcar">
      <input :id="id" v-model="valor" type="checkbox">
      {{ campo.rotulo }}
    </label>

    <AdminListaItens
      v-else-if="campo.tipo === 'itens'"
      :id="id"
      v-model="valor"
      :rotulo="campo.rotulo"
      :item="campo.item ?? 'item'"
      :minimo="campo.minItens ?? 1"
      :maximo="campo.maxItens ?? 30"
    />

    <template v-else>
      <label :id="`${id}-rotulo`" :for="id" class="rotulo">{{ campo.rotulo }}<span v-if="obrigatorio" class="req" aria-hidden="true"> *</span></label>

      <AdminEditor
        v-if="campo.tipo === 'editor'"
        :id="id"
        v-model="valor"
        :rotulo-id="`${id}-rotulo`"
        :descrito-por="descricao"
        :barra="campo.barra"
      />
      <textarea
        v-else-if="campo.tipo === 'area' || campo.tipo === 'linhas'"
        :id="id"
        v-model="valor"
        :rows="campo.tipo === 'linhas' ? 12 : 6"
        :maxlength="campo.maximo"
        :required="obrigatorio"
        :aria-describedby="descricao"
        :aria-invalid="!!erro"
      />
      <select v-else-if="campo.tipo === 'selecao'" :id="id" v-model="valor" :required="obrigatorio" :aria-describedby="descricao">
        <option value="" disabled>Escolha</option>
        <option v-for="opcao in campo.opcoes" :key="opcao.valor" :value="opcao.valor">{{ opcao.rotulo }}</option>
      </select>
      <AdminUploadImagem
        v-else-if="campo.tipo === 'imagem'"
        :id="id"
        v-model="valor"
        :atual="imagemAtual"
        :obrigatorio="obrigatorio"
        :descrito-por="descricao"
      />
      <div v-else class="com-icone">
        <i v-if="campo.icone" class="bi" :class="campo.icone" aria-hidden="true" />
        <input
          :id="id"
          v-model="valor"
          :type="tipoEntrada"
          :min="campo.tipo === 'numero' ? 0 : undefined"
          :maxlength="campo.maximo"
          :required="obrigatorio"
          :autocomplete="campo.tipo === 'senha' ? 'new-password' : 'off'"
          :aria-describedby="descricao"
          :aria-invalid="!!erro"
        >
      </div>
    </template>

    <p v-if="campo.dica" :id="`${id}-dica`" class="dica">{{ campo.dica }}</p>
    <p v-if="erro" :id="`${id}-erro`" class="erro" role="alert">{{ erro }}</p>
  </div>
</template>

<style scoped>
.campo {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.rotulo {
  font-size: 14px;
  font-weight: 700;
  color: var(--tinta);
  text-transform: uppercase;
}

.req {
  color: #c0392b;
}

.com-icone {
  position: relative;
  display: flex;
  align-items: center;
}

.com-icone i {
  position: absolute;
  left: 12px;
  color: var(--roxo);
  font-size: 14px;
  pointer-events: none;
}

.com-icone i + input {
  padding-left: 36px;
}

input:not([type='checkbox'], [type='file']),
select,
textarea {
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #d6cdd5;
  border-radius: 6px;
  background: #fff;
  color: var(--tinta);
  font-size: 14px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

textarea {
  resize: vertical;
}

input:not([type='checkbox'], [type='file']):focus,
select:focus,
textarea:focus {
  border-color: var(--roxo);
  box-shadow: 0 0 0 3px rgba(167, 7, 93, 0.18);
}

[aria-invalid='true'] {
  border-color: #c0392b !important;
}

.marcar {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-weight: 500;
  cursor: pointer;
}

.marcar input {
  width: 18px;
  height: 18px;
  accent-color: var(--roxo);
}

.dica {
  font-size: 12px;
  color: var(--suave);
}

.erro {
  font-size: 12px;
  color: #a3262a;
}
</style>
