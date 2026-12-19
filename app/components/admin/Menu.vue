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

// Grupos com mais de um item abrem e fecham no clique; o grupo da página atual já vem aberto.
const abertos = reactive<Record<string, boolean>>({})
const alternar = (titulo: string) => {
  abertos[titulo] = !abertos[titulo]
}

const atual = (para: string) => (para === '/admin' ? rota.path === para : rota.path === para || rota.path.startsWith(`${para}/`))

const abrirDaRota = () => {
  for (const grupo of GRUPOS) {
    if (grupo.itens.length > 1 && grupo.itens.some((item) => atual(item.para))) abertos[grupo.titulo] = true
  }
}
abrirDaRota()
watch(() => rota.path, abrirDaRota)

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
        <template v-for="(grupo, i) in GRUPOS" :key="grupo.titulo">
          <template v-if="grupo.itens.length === 1">
            <NuxtLink
              :to="grupo.itens[0].para"
              class="item"
              :class="{ atual: atual(grupo.itens[0].para) }"
              :aria-current="atual(grupo.itens[0].para) ? 'page' : undefined"
            >
              {{ grupo.itens[0].rotulo }}
            </NuxtLink>
          </template>
          <template v-else>
            <button
              type="button"
              class="grupo"
              :aria-expanded="!!abertos[grupo.titulo]"
              :aria-controls="`grupo-${i}`"
              @click="alternar(grupo.titulo)"
            >
              <span>{{ grupo.titulo }}</span>
              <svg class="seta" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <div :id="`grupo-${i}`" class="corpo" :class="{ aberto: abertos[grupo.titulo] }">
              <div class="interno">
                <NuxtLink
                  v-for="item in grupo.itens"
                  :key="item.para"
                  :to="item.para"
                  class="item sub"
                  :class="{ atual: atual(item.para) }"
                  :aria-current="atual(item.para) ? 'page' : undefined"
                  :tabindex="abertos[grupo.titulo] ? undefined : -1"
                >
                  {{ item.rotulo }}
                </NuxtLink>
              </div>
            </div>
          </template>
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

.grupo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  margin-top: 6px;
  padding: 8px 20px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #f8c7d8;
  font-size: 13px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.5s cubic-bezier(0.6, 0, 0.2, 1);
}

.grupo:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.seta {
  flex: none;
  transition: transform 0.4s cubic-bezier(0.6, 0, 0.2, 1);
}

.grupo[aria-expanded='true'] .seta {
  transform: rotate(90deg);
}

.corpo {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.6, 0, 0.2, 1);
}

.corpo.aberto {
  grid-template-rows: 1fr;
}

.interno {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 0;
  overflow: hidden;
}

.item.sub {
  margin-left: 14px;
  font-size: 18px;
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

@media (prefers-reduced-motion: reduce) {
  .seta,
  .corpo {
    transition: none;
  }
}

@media (hover: hover) {
  .grupo:hover {
    background: rgba(255, 255, 255, 0.12);
  }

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
