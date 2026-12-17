<script setup lang="ts">
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'vue3-toastify/dist/index.css'
import '~/assets/css/admin.css'

useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const rota = useRoute()
// useState: o menu continua recolhido ao trocar de tela.
const recolhido = useState('painel-recolhido', () => false)
const aberto = ref(false)

watch(() => rota.fullPath, () => (aberto.value = false))
</script>

<template>
  <div class="painel" :class="{ recolhido }" @keydown.esc="aberto = false">
    <div v-if="aberto" class="fundo" aria-hidden="true" @click="aberto = false" />

    <header class="barra">
      <button type="button" :aria-expanded="aberto" aria-controls="menu-admin" aria-label="Abrir o menu" @click="aberto = true">
        <i class="bi bi-list" aria-hidden="true" />
      </button>
      <NuxtLink to="/">
        <img src="/logo-branco.svg" alt="Clínica Arte Estética, ver o site" width="96" height="32">
      </NuxtLink>
    </header>

    <AdminMenu :recolhido="recolhido" :aberto="aberto" @recolher="recolhido = !recolhido" @fechar="aberto = false" />

    <main class="conteudo">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.painel {
  --largura-menu: max(220px, 16.666%);
}

.painel.recolhido {
  --largura-menu: 86px;
}

.fundo {
  position: fixed;
  inset: 0;
  z-index: 1050;
  background: rgba(0, 0, 0, 0.5);
}

.barra {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1038;
  display: grid;
  grid-template-columns: 36px 1fr 36px;
  align-items: center;
  justify-items: center;
  height: 52px;
  padding: 0 12px;
  background: var(--tinta);
}

.barra img {
  display: block;
  width: 96px;
  height: auto;
}

.barra button {
  --foco: #fff;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 6px;
  background: transparent;
  color: #fff;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.conteudo {
  min-width: 0;
  padding: 72px 16px 48px;
}

@media (min-width: 1200px) {
  .barra,
  .fundo {
    display: none;
  }

  .conteudo {
    margin-left: var(--largura-menu);
    padding: 72px 32px 48px;
  }
}
</style>
