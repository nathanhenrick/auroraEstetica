<script setup lang="ts">
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'vue3-toastify/dist/index.css'
import '~/assets/css/admin.css'

useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const rota = useRoute()
const aberto = ref(false)
const demo = useRuntimeConfig().public.demoAdmin

watch(() => rota.fullPath, () => (aberto.value = false))
</script>

<template>
  <div class="painel" @keydown.esc="aberto = false">
    <div v-if="aberto" class="fundo" aria-hidden="true" @click="aberto = false" />

    <header class="barra">
      <button type="button" :aria-expanded="aberto" aria-controls="menu-admin" @click="aberto = true">
        Menu
      </button>
      <NuxtLink to="/">
        <SiteLogoEscrita class="logo-barra" aria-label="Clínica Arte Estética, ver o site" />
      </NuxtLink>
    </header>

    <AdminMenu :aberto="aberto" @fechar="aberto = false" />

    <main class="conteudo">
      <p v-if="demo" class="demo">Demonstração: você pode criar, editar e excluir à vontade. Nada é salvo de verdade nem muda o site.</p>
      <slot />
    </main>
  </div>
</template>

<style scoped>
.logo-barra {
  display: block;
  width: 110px;
  height: auto;
  margin: 0 auto;
}

.logo-barra :deep(path[fill='#030203']) {
  fill: #fff;
}

.logo-barra :deep(path[fill='#B5AEB2']) {
  fill: rgba(255, 255, 255, 0.28);
}

.painel {
  --largura-menu: 270px;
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
  grid-template-columns: 72px 1fr 72px;
  align-items: center;
  justify-items: center;
  height: 52px;
  padding: 0 12px;
  background: #a7075d url('/design/grao-escuro.svg');
}

.barra img {
  display: block;
  width: 96px;
  height: auto;
}

.barra button {
  --foco: #fff;
  width: 72px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 999px;
  background: transparent;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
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

.demo {
  max-width: 1100px;
  margin: 0 auto 18px;
  padding: 10px 18px;
  border-radius: 999px;
  background: #f8c7d8;
  color: #030203;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
}
</style>
