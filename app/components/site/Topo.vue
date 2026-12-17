<script setup lang="ts">
const rota = useRoute()

// A navbar encolhe quando a página rola. Dois limites diferentes, para não ficar indo e voltando.
const encolhida = ref(false)
function aoRolar() {
  encolhida.value = window.scrollY > (encolhida.value ? 8 : 40)
}
onMounted(() => {
  aoRolar()
  window.addEventListener('scroll', aoRolar, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', aoRolar))
const links = [
  { para: '/', nome: 'Início' },
  { para: '/procedimentos', nome: 'Procedimentos' },
  { para: '/perguntas-frequentes', nome: 'Dúvidas' },
  { para: '/sobre', nome: 'Sobre' },
  { para: '/contato', nome: 'Contato' },
]
// "Procedimentos" continua ativo dentro da página de cada procedimento.
const atual = (para: string) => {
  if (rota.path === para) return 'page' as const
  return para !== '/' && rota.path.startsWith(`${para}/`) ? ('true' as const) : undefined
}
const larguras = [
  { classe: 'largo esquerda', rotulo: 'Principal', itens: links.slice(0, 3) },
  { classe: 'largo direita', rotulo: 'Secundária', itens: links.slice(3) },
  { classe: 'estreito', rotulo: 'Principal', itens: links },
]
</script>

<template>
  <header class="topo-site" :class="{ encolhida }">
    <NuxtLink to="/" class="marca" aria-label="Clínica Arte Estética, ir para o início"><SiteLogoEscrita /></NuxtLink>
    <SiteAcao class="orcamento curto" rotulo="Orçamento" tom="rosa" media />
    <nav v-for="g in larguras" :key="g.classe" :class="g.classe" :aria-label="g.rotulo">
      <NuxtLink
        v-for="l in g.itens"
        :key="l.para"
        :to="l.para"
        class="nv"
        :class="{ ativo: atual(l.para) }"
        :aria-current="atual(l.para)"
      >
        <span>{{ l.nome }}</span>
        <span class="nv-l" aria-hidden="true" />
      </NuxtLink>
      <SiteAcao v-if="g.classe === 'largo direita'" class="orcamento" rotulo="Pedir orçamento" tom="rosa" media />
    </nav>
  </header>
</template>

<style scoped>
.topo-site {
  position: sticky;
  top: 0;
  z-index: 50;
  background: #fff;
  box-shadow: 0 1px 0 rgba(3, 2, 3, 0.06);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas: 'marca botao' 'nav nav';
  align-items: center;
  /* O que a navbar perde de altura volta como margem: o conteúdo não pula. */
  transition: margin-bottom 0.5s cubic-bezier(0.6, 0, 0.2, 1);
}

.topo-site.encolhida {
  margin-bottom: 0;
}

.marca :deep(svg) {
  transition:
    width 0.5s cubic-bezier(0.6, 0, 0.2, 1),
    height 0.5s cubic-bezier(0.6, 0, 0.2, 1);
}

.encolhida .marca :deep(svg) {
  width: 88px;
  height: 42px;
}

.largo {
  display: none !important;
}

.marca {
  grid-area: marca;
  display: flex;
  margin: 6px 0 6px var(--lado);
  border-radius: 8px;
  align-items: center;
  min-height: 44px;
  justify-self: start;
}

.marca :deep(svg) {
  width: 109px;
  height: 52px;
  display: block;
}

.curto {
  grid-area: botao;
  justify-self: end;
  margin: 0 var(--lado) 0 12px;
}

.estreito {
  grid-area: nav;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 4px var(--lado);
  border-top: 1px solid rgba(3, 2, 3, 0.12);
  overflow-x: auto;
  scrollbar-width: none;
}

.nv {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-family: var(--serifa);
  font-variation-settings: 'opsz' 18;
  font-weight: 500;
  font-size: clamp(13px, 3.85vw, 15px);
  color: #030203;
  text-decoration: none;
  transition: color 0.5s cubic-bezier(0.6, 0, 0.2, 1);
}

.nv:focus-visible {
  outline-offset: -2px !important;
}

.nv-l {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 5px;
  height: 1.5px;
  pointer-events: none;
  background-color: #a7075d;
  background-image: url('/design/grao-escuro.svg');
  clip-path: inset(0 50%);
  transition: clip-path 0.5s cubic-bezier(0.6, 0, 0.2, 1);
}

.nv.ativo,
.nv:focus-visible {
  color: #a7075d;
}

.nv.ativo .nv-l,
.nv:focus-visible .nv-l {
  clip-path: inset(0);
}

@media (hover: hover) {
  .nv:hover {
    color: #a7075d;
  }

  .nv:hover .nv-l {
    clip-path: inset(0);
  }
}

@media (min-width: 960px) {
  .topo-site {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    grid-template-areas: 'esq marca dir';
    gap: 16px;
    padding: 6px var(--lado);
  }

  .estreito,
  .curto {
    display: none !important;
  }

  .largo {
    display: flex !important;
    align-items: center;
    gap: clamp(16px, 2.3vw, 32px);
  }

  .esquerda {
    grid-area: esq;
  }

  .direita {
    grid-area: dir;
    justify-content: flex-end;
    gap: clamp(16px, 2.6vw, 40px);
  }

  .largo .nv {
    font-size: clamp(16px, 1.55vw, 20px);
  }

  .marca {
    margin: 0;
  }

  .marca :deep(svg) {
    width: 126px;
    height: 60px;
  }

  .direita .orcamento {
    min-height: 44px;
    padding-inline: clamp(14px, 1.8vw, 24px);
  }
}

@media (min-width: 960px) {
  .topo-site.encolhida {
    margin-bottom: 0;
  }

  .largo .nv {
    transition:
      color 0.5s cubic-bezier(0.6, 0, 0.2, 1),
      font-size 0.5s cubic-bezier(0.6, 0, 0.2, 1);
  }

  .encolhida .largo .nv {
    font-size: clamp(15px, 1.35vw, 17px);
  }

  .encolhida .marca :deep(svg) {
    width: 101px;
    height: 48px;
  }

  .direita .orcamento.orcamento {
    transition:
      min-height 0.5s cubic-bezier(0.6, 0, 0.2, 1),
      color 0.25s ease-out,
      border-color 0.25s ease-out;
  }

  .encolhida .direita .orcamento.orcamento {
    min-height: 38px;
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .topo-site,
  .marca :deep(svg),
  .direita .orcamento.orcamento,
  .nv,
  .nv-l {
    transition: none;
  }
}
</style>
