<script setup lang="ts">
const { instagram } = useContato()
const textos = useTextosStore()
const fotos = ['atendimento', 'cilios', 'preenchimento', 'bioestimulador', 'ambiente']
// Cada quadro usa a foto do painel; sem ela, a ilustrativa do design.
const enviadas = computed(() => fotos.map((_, i) => textos.dados[`instagram_foto_${i + 1}_url` as 'instagram_foto_1_url']))
// Publicações reais, quando o token do Instagram está no servidor (ver InstagramService na API).
// Sem token a API devolve lista vazia e valem as fotos do painel.
const { data: posts } = await useAsyncData('instagram-feed', () => apiPublica<{ imagem: string; link: string }[]>('/instagram').catch(() => []), {
  default: () => [],
})
const trilho = ref<HTMLElement | null>(null)

// Cada seta só aparece se ainda tem foto para mostrar naquele lado.
const temAntes = ref(false)
const temDepois = ref(false)
function medir() {
  const t = trilho.value
  if (!t) return
  temAntes.value = t.scrollLeft > 2
  temDepois.value = t.scrollLeft + t.clientWidth < t.scrollWidth - 2
}
// A fileira começa centralizada e volta ao centro quando a largura muda.
function centralizar() {
  const t = trilho.value
  if (!t) return
  t.scrollLeft = (t.scrollWidth - t.clientWidth) / 2
  medir()
}
let observador: ResizeObserver | null = null
onMounted(() => {
  if (!trilho.value) return
  observador = new ResizeObserver(centralizar)
  observador.observe(trilho.value)
  centralizar()
})
onBeforeUnmount(() => observador?.disconnect())

function andar(direcao: 1 | -1) {
  const t = trilho.value
  if (!t) return
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  t.scrollBy({ left: direcao * Math.min(340, t.clientWidth * 0.8), behavior: suave ? 'smooth' : 'auto' })
}

// Arrastar com o mouse. No toque, a rolagem é a do próprio navegador.
let ultimoX: number | null = null
function pegar(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  ultimoX = e.clientX
  // Em cima de uma publicação o clique é do link: capturar o ponteiro engoliria o clique.
  if ((e.target as Element).closest('a')) return
  trilho.value?.setPointerCapture(e.pointerId)
}
function arrastar(e: PointerEvent) {
  if (ultimoX === null || !trilho.value) return
  trilho.value.scrollLeft -= e.clientX - ultimoX
  ultimoX = e.clientX
}
function soltar() {
  ultimoX = null
}
</script>

<template>
  <section class="ig tx-k" aria-label="Instagram">
    <div class="titulo">
      <p class="chapeu">No Instagram, a edição continua</p>
      <h2>{{ instagram ? `@${instagram.handle}` : 'Instagram' }}</h2>
    </div>
    <div
      ref="trilho"
      class="trilho"
      role="group"
      aria-label="Fotos do Instagram, role para o lado"
      tabindex="0"
      @pointerdown="pegar"
      @pointermove="arrastar"
      @pointerup="soltar"
      @pointercancel="soltar"
      @scroll.passive="medir"
    >
      <template v-if="posts.length">
        <a v-for="(p, i) in posts" :key="p.link" :href="p.link" target="_blank" rel="noopener" class="post" draggable="false">
          <img class="quadro real" :src="p.imagem" :alt="`Publicação ${i + 1} no Instagram`" loading="lazy" draggable="false">
        </a>
      </template>
      <figure v-for="(f, i) in posts.length ? [] : fotos" :key="f" class="post">
        <SiteFoto class="quadro" :src="enviadas[i]" :ilustrativa="`/design/${f}.jpg`" :alt="`foto ${i + 1}`" :marca="false" sizes="340px" />
        <figcaption aria-hidden="true">0{{ i + 1 }}A</figcaption>
      </figure>
    </div>
    <div v-show="temAntes || temDepois" class="setas">
      <button v-show="temAntes" type="button" aria-label="Fotos anteriores" @click="andar(-1)">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button v-show="temDepois" type="button" aria-label="Próximas fotos" @click="andar(1)">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
    <p v-if="!posts.length && enviadas.some((f) => !f)" class="aviso">Imagens ilustrativas.</p>
    <Botao v-if="instagram" :href="instagram.href" class="pilula pilula--branca seguir">
      Seguir<span class="longo">&nbsp;no Instagram</span>
    </Botao>
  </section>
</template>

<style scoped>
.ig {
  overflow: hidden;
  padding: 56px var(--lado) 60px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'titulo' 'trilho' 'aviso' 'setas' 'seguir';
  gap: 28px;
  justify-items: start;
}

.titulo {
  grid-area: titulo;
  min-width: 0;
  max-width: 100%;
}

.chapeu {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
}

h2 {
  font-size: clamp(19px, 6.1vw, 32px);
  line-height: 1.12;
  font-style: italic;
  overflow-wrap: anywhere;
}

.trilho {
  grid-area: trilho;
  justify-self: stretch;
  display: flex;
  justify-content: safe center;
  gap: 12px;
  align-items: flex-start;
  margin: 0 calc(-1 * var(--lado));
  padding: 4px var(--lado);
  overflow-x: auto;
  scrollbar-width: none;
  cursor: grab;
  user-select: none;
  touch-action: pan-x pan-y;
}

.trilho:focus-visible {
  outline-offset: -3px !important;
}

.trilho::-webkit-scrollbar {
  display: none;
}

.trilho:active {
  cursor: grabbing;
}

.post {
  flex: none;
  width: 236px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.post:nth-child(even) {
  margin-top: 28px;
}

.quadro {
  aspect-ratio: 4 / 5;
  pointer-events: none;
  background: #2a1820;
}

.real {
  display: block;
  width: 100%;
  object-fit: cover;
}

figcaption {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.aviso {
  grid-area: aviso;
  font-size: 12px;
}

.setas {
  grid-area: setas;
  display: flex;
  gap: 12px;
}

.setas button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.55);
  cursor: pointer;
  padding: 0;
}

.seguir {
  grid-area: seguir;
  color: #030203 !important;
}

@media (min-width: 1000px) {
  .ig {
    padding: 90px var(--lado) 96px;
    grid-template-columns: minmax(0, 1fr) auto auto;
    grid-template-areas: 'titulo setas seguir' 'trilho trilho trilho' 'aviso aviso aviso';
    column-gap: 12px;
    row-gap: 40px;
    align-items: end;
  }

  .chapeu {
    margin-bottom: 14px;
  }

  h2 {
    font-size: calc(54 * var(--u));
    line-height: 1;
  }

  .trilho {
    gap: 18px;
  }

  .post:nth-child(1) {
    width: 270px;
    margin-top: 40px;
  }

  .post:nth-child(2) {
    width: 320px;
    margin-top: 0;
  }

  .post:nth-child(3) {
    width: 250px;
    margin-top: 74px;
  }

  .post:nth-child(4) {
    width: 300px;
    margin-top: 18px;
  }

  .post:nth-child(5) {
    width: 270px;
    margin-top: 56px;
  }

  .setas button {
    width: 56px;
    height: 56px;
  }

  .longo {
    display: none;
  }
}
</style>
