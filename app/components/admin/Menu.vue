<script setup lang="ts">
defineProps<{ aberto: boolean }>()
defineEmits<{ fechar: [] }>()

const auth = useAuthStore()
const rota = useRoute()

// Blog e Galeria ficam fora do menu: o site não usa. As telas e a API continuam existindo.
const GRUPOS = [
  { titulo: 'Visão geral', itens: [{ rotulo: 'Início', para: '/admin' }] },
  {
    titulo: 'Conteúdo do site',
    itens: [
      { rotulo: 'Textos e fotos', para: '/admin/textos' },
      { rotulo: 'Procedimentos', para: '/admin/servicos' },
      { rotulo: 'Perguntas', para: '/admin/perguntas' },
    ],
  },
  {
    titulo: 'Administração',
    itens: [
      { rotulo: 'Dados da clínica', para: '/admin/empresa' },
      { rotulo: 'Integrações', para: '/admin/integracoes' },
      { rotulo: 'Usuários', para: '/admin/usuarios' },
    ],
  },
]

const atual = (para: string) => (para === '/admin' ? rota.path === para : rota.path === para || rota.path.startsWith(`${para}/`))

async function sair() {
  await auth.sair()
  await navigateTo('/admin/login')
}
</script>

<template>
  <aside id="menu-admin" class="menu" :class="{ aberto }">
    <div class="parte">
      <button type="button" class="fechar" @click="$emit('fechar')">Fechar</button>

      <NuxtLink to="/admin" class="logo">
        <SiteLogoEscrita aria-label="Clínica Arte Estética" />
      </NuxtLink>

      <nav aria-label="Menu do painel">
        <template v-for="grupo in GRUPOS" :key="grupo.titulo">
          <p class="secao">{{ grupo.titulo }}</p>
          <NuxtLink
            v-for="item in grupo.itens"
            :key="item.para"
            :to="item.para"
            class="item"
            :class="{ atual: atual(item.para) }"
            :aria-current="atual(item.para) ? 'page' : undefined"
          >
            {{ item.rotulo }}
          </NuxtLink>
        </template>
      </nav>
    </div>

    <div class="pe">
      <NuxtLink to="/" class="linha">Ver o site</NuxtLink>
      <button type="button" class="linha" @click="sair">Sair</button>
    </div>
  </aside>
</template>

<style scoped>
.menu {
  --foco: #fff;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 1052;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  width: 270px;
  padding: 24px 18px 28px;
  overflow-y: auto;
  background: #a7075d url('/design/grao-escuro.svg');
  color: #fff;
  transform: translateX(-100%);
  visibility: hidden;
  transition:
    transform 0.4s cubic-bezier(0.6, 0, 0.2, 1),
    visibility 0.4s;
}

.menu.aberto {
  transform: none;
  visibility: visible;
}

.parte,
nav {
  display: flex;
  flex-direction: column;
}

nav {
  gap: 4px;
}

.fechar {
  align-self: flex-end;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 999px;
  background: transparent;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.logo {
  display: block;
  align-self: center;
  width: 190px;
  margin: 8px 0 12px;
}

.logo :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
}

.logo :deep(path[fill='#030203']) {
  fill: #fff;
}

.logo :deep(path[fill='#B5AEB2']) {
  fill: rgba(255, 255, 255, 0.28);
}

.secao {
  padding: 22px 20px 6px;
  color: #f8c7d8;
  font-size: 12px;
  font-weight: 700;
}

.item {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 8px 20px;
  border-radius: 999px;
  color: #fff;
  font-family: 'Bodoni Moda', serif;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
  transition:
    background-color 0.5s cubic-bezier(0.6, 0, 0.2, 1),
    color 0.5s cubic-bezier(0.6, 0, 0.2, 1);
}

.item.atual {
  background: #fff;
  color: #a7075d;
  font-style: italic;
}

.pe {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0 20px;
}

.linha {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
  cursor: pointer;
  transition: text-underline-offset 0.5s cubic-bezier(0.6, 0, 0.2, 1);
}

@media (hover: hover) {
  .item:hover:not(.atual) {
    background: #030203;
  }

  .linha:hover {
    text-underline-offset: 10px;
  }
}

@media (min-width: 1200px) {
  .menu {
    z-index: 1040;
    transform: none;
    visibility: visible;
  }

  .fechar {
    display: none;
  }
}
</style>
