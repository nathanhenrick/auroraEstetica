<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Clínica Arte Estética | Dashboard' })

const { chamar } = useApiAdmin()
const resumo = ref<Record<string, number>>({})
const carregando = ref(true)
const erro = ref('')

const CARTOES = [
  { chave: 'servicos', rotulo: 'Procedimentos', para: '/admin/servicos', icone: 'bi-tools' },
  { chave: 'perguntas', rotulo: 'Perguntas', para: '/admin/perguntas', icone: 'bi-question-circle' },
  { chave: 'usuarios', rotulo: 'Usuários', para: '/admin/usuarios', icone: 'bi-people' },
]

onMounted(async () => {
  try {
    resumo.value = (await chamar<{ data: Record<string, number> }>('/resumo')).data
  } catch (e) {
    erro.value = mensagemDeErro(e)
  } finally {
    carregando.value = false
  }
})
</script>

<template>
  <div>
    <AdminCabecalho titulo="Dashboard" />
    <AdminCarregando v-if="carregando" />
    <p v-else-if="erro" role="alert">{{ erro }}</p>
    <div v-else class="grade">
      <NuxtLink v-for="cartao in CARTOES" :key="cartao.chave" :to="cartao.para" class="painel-cartao cartao">
        <span class="icone"><i class="bi" :class="cartao.icone" aria-hidden="true" /></span>
        <span class="dados">
          <span class="rotulo">{{ cartao.rotulo }}</span>
          <span class="numero">{{ resumo[cartao.chave] ?? 0 }}</span>
        </span>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.grade {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 576px) {
  .grade {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .grade {
    grid-template-columns: repeat(3, 1fr);
  }
}

.cartao {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
  text-decoration: none;
  transition:
    translate 0.2s ease,
    box-shadow 0.2s ease;
}

@media (hover: hover) {
  .cartao:hover {
    translate: 0 -2px;
    box-shadow: 0 5px 12px rgba(0, 0, 0, 0.16);
  }
}

.icone {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: var(--lilas);
  color: var(--roxo);
  font-size: 22px;
}

.dados {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.rotulo {
  font-size: 12px;
  color: var(--suave);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.numero {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}
</style>
