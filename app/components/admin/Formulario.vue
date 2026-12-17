<script setup lang="ts">
import type { CampoFormulario, Valores } from '~/utils/formulario'

const props = defineProps<{
  titulo: string
  campos: CampoFormulario[]
  erros: Record<string, string>
  salvando: boolean
  carregando?: boolean
  criando?: boolean
  registro?: Valores
  voltar?: string
  textoSalvar?: string
}>()
defineEmits<{ salvar: [] }>()
const valores = defineModel<Valores>({ required: true })

// Campos seguidos com a mesma seção ficam sob o mesmo subtítulo.
const secoes = computed(() => {
  const lista: { titulo: string; campos: CampoFormulario[] }[] = []

  for (const campo of props.campos) {
    if (campo.oculto) continue
    const titulo = campo.secao ?? 'Conteúdo'
    const ultima = lista.at(-1)
    if (ultima?.titulo === titulo) ultima.campos.push(campo)
    else lista.push({ titulo, campos: [campo] })
  }

  return lista
})
</script>

<template>
  <form class="formulario" @submit.prevent="$emit('salvar')">
    <div class="topo">
      <h1>{{ titulo }}</h1>
    </div>

    <div class="corpo">
      <div v-if="carregando" class="grade" role="status" aria-label="Carregando">
        <div v-for="n in 3" :key="n">
          <div class="esqueleto esqueleto--rotulo" />
          <div class="esqueleto esqueleto--campo" />
        </div>
      </div>

      <template v-else>
        <fieldset v-for="secao in secoes" :key="secao.titulo">
          <legend>{{ secao.titulo }}</legend>
          <div class="grade">
            <AdminCampo
              v-for="campo in secao.campos"
              :key="campo.nome"
              v-model="valores[campo.nome]"
              :class="`largura-${campo.largura ?? 'inteira'}`"
              :campo="campo"
              :erro="erros[campo.nome]"
              :criando="criando"
              :imagem-atual="campo.atual ? (registro?.[campo.atual] as string | undefined) : undefined"
            />
          </div>
        </fieldset>
      </template>

      <div class="acoes">
        <NuxtLink v-if="voltar" :to="voltar" class="cancelar">
          Cancelar
        </NuxtLink>
        <button type="submit" class="painel-botao" :disabled="salvando || carregando">
          <template v-if="salvando"><span class="roda" aria-hidden="true" /> Salvando…</template>
          <template v-else>{{ textoSalvar ?? 'Salvar alterações' }}</template>
        </button>
      </div>
    </div>
  </form>
</template>

<style scoped>
.formulario {
  max-width: 1100px;
  margin: 0 auto;
}

.topo {
  margin-bottom: 30px;
}

h1 {
  color: #030203;
  font-size: clamp(38px, 5vw, 52px);
  line-height: 1.04;
}

fieldset {
  min-width: 0;
  margin: 0 0 18px;
  padding: 28px;
  border: 1px solid #ecd6e1;
  border-radius: 32px;
  background: #fff;
}

/* float tira o legend da borda do fieldset e o põe dentro do cartão. */
legend {
  float: left;
  width: 100%;
  margin-bottom: 20px;
  padding: 0;
  color: #a7075d;
  font-family: 'Bodoni Moda', serif;
  font-size: 30px;
  font-style: italic;
  font-weight: 500;
  line-height: 1.1;
}

legend + .grade {
  clear: both;
}

.grade {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  align-items: start;
  gap: 16px;
}

.grade > * {
  grid-column: 1 / -1;
}

@media (min-width: 768px) {
  .grade > .largura-metade {
    grid-column: span 3;
  }

  .grade > .largura-terco {
    grid-column: span 2;
  }
}

.acoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 26px;
}

.cancelar {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 46px;
  padding: 6px 24px;
  border: 1px solid #d6cdd5;
  border-radius: 999px;
  color: #030203;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}

.cancelar:hover {
  background: #f7f4f7;
}

.roda {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: girar 0.8s linear infinite;
}

.esqueleto {
  border-radius: 6px;
  background: linear-gradient(90deg, #eee9ee 25%, #f8f6f8 50%, #eee9ee 75%);
  background-size: 200% 100%;
  animation: brilho 1.4s infinite;
}

.esqueleto--rotulo {
  width: 140px;
  height: 14px;
  margin-bottom: 8px;
}

.esqueleto--campo {
  height: 44px;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

@keyframes brilho {
  from {
    background-position: 200% 0;
  }

  to {
    background-position: -200% 0;
  }
}

@media (max-width: 575px) {
  fieldset {
    padding: 20px 16px;
    border-radius: 26px;
  }

  .acoes > * {
    flex: 1;
    justify-content: center;
  }
}
</style>
