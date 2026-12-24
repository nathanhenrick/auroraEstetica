<script setup lang="ts">
defineProps<{ itens: { frase: string; texto: string }[] }>()

// As letras sobem uma a uma, linha após linha, e a explicação entra quando a frase termina.
// Sem JavaScript, ou com "reduzir movimento", nada fica escondido.
const secao = ref<HTMLElement | null>(null)
const pronto = ref(false)
const vivo = ref(false)
let entrada: IntersectionObserver | null = null
let saida: IntersectionObserver | null = null

const palavras = (frase: string) => {
  let n = 0
  return frase.split(' ').map((p) => [...p].map((letra) => ({ letra, n: n++ })))
}

onMounted(() => {
  const el = secao.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const r = el.getBoundingClientRect()
  vivo.value = r.top < window.innerHeight && r.bottom > 0
  pronto.value = true
  entrada = new IntersectionObserver(([e]) => {
    if (e?.isIntersecting) vivo.value = true
  }, { rootMargin: '0px 0px -25% 0px' })
  // Só volta ao começo depois de sair por inteiro da tela.
  saida = new IntersectionObserver(([e]) => {
    if (e && !e.isIntersecting) vivo.value = false
  })
  entrada.observe(el)
  saida.observe(el)
})
onBeforeUnmount(() => {
  entrada?.disconnect()
  saida?.disconnect()
})
</script>

<template>
  <section ref="secao" class="passos tx-w" :class="{ pronto, vivo }" aria-label="Como pedir orçamento">
    <div v-for="(p, i) in itens" :key="p.frase" class="passo" :style="{ '--linha': i }">
      <span class="frase serifa">
        <span class="so-leitor">{{ p.frase }}</span>
        <span aria-hidden="true">
          <template v-for="(palavra, j) in palavras(p.frase)" :key="j">
            {{ j ? ' ' : '' }}<span class="palavra"><span v-for="l in palavra" :key="l.n" class="letra" :style="{ '--n': l.n }">{{ l.letra }}</span></span>
          </template>
        </span>
      </span>
      <span class="explica">{{ p.texto }}</span>
    </div>
  </section>
</template>

<style scoped>
.passos { padding: 64px var(--lado); display: flex; flex-direction: column; gap: 26px; }
.passo { display: flex; flex-direction: column; gap: 6px; }
.passo:nth-child(2) { padding-left: 34px; }
.passo:nth-child(3) { padding-left: 12px; }
.frase { font-size: min(49px, 12.4vw); line-height: 1.08; }
.passo:nth-child(2) .frase { font-size: min(49px, 11.2vw); font-style: italic; color: #5e07a7; }
.explica { font-size: 16px; line-height: 1.5; max-width: 230px; }
.palavra { display: inline-block; white-space: nowrap; }
.letra { display: inline-block; }

.pronto .letra {
  opacity: 0;
  translate: 0 0.55em;
  rotate: 9deg;
  transform-origin: 0 100%;
}

.pronto .explica {
  opacity: 0;
  translate: -22px 0;
}

.pronto.vivo .letra {
  opacity: 1;
  translate: 0 0;
  rotate: 0deg;
  transition:
    opacity 0.5s ease,
    translate 0.8s cubic-bezier(0.2, 0.7, 0.1, 1),
    rotate 0.8s cubic-bezier(0.2, 0.7, 0.1, 1);
  transition-delay: calc(var(--linha) * 520ms + var(--n) * 32ms);
}

.pronto.vivo .explica {
  opacity: 1;
  translate: 0 0;
  transition:
    opacity 0.7s cubic-bezier(0.6, 0, 0.2, 1),
    translate 0.7s cubic-bezier(0.6, 0, 0.2, 1);
  transition-delay: calc(var(--linha) * 520ms + 620ms);
}

@media (min-width: 1000px) {
  .passos { padding: 120px var(--lado); gap: 6px; }
  .passo { flex-direction: row; align-items: baseline; gap: 28px; padding-left: 36px; }
  .passo:nth-child(2) { padding-left: calc(226 * var(--u)); }
  .passo:nth-child(3) { padding-left: calc(106 * var(--u)); }
  .frase, .passo:nth-child(2) .frase { font-size: calc(98 * var(--u)); white-space: nowrap; }
  .explica { font-size: 17px; }
}
</style>
