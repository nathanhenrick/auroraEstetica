<script setup lang="ts">
defineProps<{ recolhido: boolean; aberto: boolean }>()
defineEmits<{ recolher: []; fechar: [] }>()

const auth = useAuthStore()
const rota = useRoute()

const GRUPOS = [
  { titulo: 'Visão geral', itens: [{ rotulo: 'Dashboard', para: '/admin', icone: 'bi-bar-chart-line' }] },
  {
    titulo: 'Conteúdo do site',
    itens: [
      { rotulo: 'Textos do site', para: '/admin/textos', icone: 'bi-fonts' },
      { rotulo: 'Procedimentos', para: '/admin/servicos', icone: 'bi-tools' },
      { rotulo: 'Perguntas', para: '/admin/perguntas', icone: 'bi-question-circle' },
    ],
  },
  // Blog e Galeria ficam fora do menu: o site não usa. As telas e a API continuam existindo.
]

const ADMINISTRACAO = [
  { rotulo: 'Empresa', para: '/admin/empresa', icone: 'bi-building' },
  { rotulo: 'Usuários', para: '/admin/usuarios', icone: 'bi-person-gear' },
]

const atual = (para: string) => (para === '/admin' ? rota.path === para : rota.path === para || rota.path.startsWith(`${para}/`))

async function sair() {
  await auth.sair()
  await navigateTo('/admin/login')
}
</script>

<template>
  <aside id="menu-admin" class="menu" :class="{ recolhido, aberto }">
    <div class="parte">
      <button
        type="button"
        class="alternar alternar--recolher"
        :aria-label="recolhido ? 'Expandir o menu' : 'Recolher o menu'"
        @click="$emit('recolher')"
      >
        <i class="bi bi-list" aria-hidden="true" />
      </button>
      <button type="button" class="alternar alternar--fechar" aria-label="Fechar o menu" @click="$emit('fechar')">
        <i class="bi bi-x-lg" aria-hidden="true" />
      </button>

      <NuxtLink to="/" class="logo" title="Volta à página inicial">
        <img src="/logo-branco.svg" alt="Clínica Arte Estética, ver o site" width="120" height="40">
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
            :title="item.rotulo"
            :aria-current="atual(item.para) ? 'page' : undefined"
          >
            <i class="bi" :class="item.icone" aria-hidden="true" />
            <span class="texto">{{ item.rotulo }}</span>
          </NuxtLink>
        </template>
      </nav>
    </div>

    <nav class="parte parte--fim" aria-label="Administração">
      <p class="secao">Administração</p>
      <NuxtLink
        v-for="item in ADMINISTRACAO"
        :key="item.para"
        :to="item.para"
        class="item"
        :class="{ atual: atual(item.para) }"
        :title="item.rotulo"
        :aria-current="atual(item.para) ? 'page' : undefined"
      >
        <i class="bi" :class="item.icone" aria-hidden="true" />
        <span class="texto">{{ item.rotulo }}</span>
      </NuxtLink>
      <button type="button" class="item" title="Sair" @click="sair">
        <i class="bi bi-box-arrow-right" aria-hidden="true" />
        <span class="texto">Sair</span>
      </button>
    </nav>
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
  width: 260px;
  padding: 20px 14px;
  overflow-y: auto;
  background: var(--roxo-escuro);
  color: #fff;
  transform: translateX(-100%);
  visibility: hidden;
  transition:
    transform 0.25s ease,
    visibility 0.25s;
}

.menu.aberto {
  transform: none;
  visibility: visible;
}

.parte {
  display: flex;
  flex: none;
  flex-direction: column;
}

.parte--fim {
  gap: 2px;
  margin-top: 40px;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.alternar {
  padding: 4px;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 6px;
  background: transparent;
  color: #fff;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.alternar--fechar {
  align-self: flex-end;
  width: 34px;
  height: 34px;
}

.alternar--recolher {
  display: none;
}

.logo {
  display: block;
  align-self: center;
  margin: 10px 0 4px;
}

.logo img {
  display: block;
  width: 120px;
  height: auto;
}

.secao {
  padding: 14px 8px 4px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.66);
  user-select: none;
}

.item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 38px;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition:
    background 0.2s ease,
    padding 0.2s ease;
}

.item.atual {
  background: rgba(255, 255, 255, 0.18);
  color: #fff;
  font-weight: 600;
}

@media (hover: hover) {
  .item:hover:not(.atual) {
    padding-left: 16px;
    background: rgba(255, 255, 255, 0.1);
  }
}

@media (min-width: 1200px) {
  .menu {
    z-index: 1040;
    width: var(--largura-menu);
    transform: none;
    visibility: visible;
  }

  .alternar--recolher {
    display: block;
    width: 100%;
    height: 32px;
  }

  .alternar--fechar {
    display: none;
  }

  .recolhido .logo img {
    width: 56px;
  }

  .recolhido .secao,
  .recolhido .texto {
    display: none;
  }

  .recolhido .item {
    justify-content: center;
    padding: 6px;
    font-size: 20px;
  }

  .recolhido nav {
    margin-top: 8px;
  }
}
</style>
