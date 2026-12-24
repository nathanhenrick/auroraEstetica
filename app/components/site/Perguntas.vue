<script setup lang="ts">
import type { Pergunta } from '~/types'

defineProps<{ itens: Pergunta[] }>()

// O <details> abre e fecha de uma vez; aqui a altura acompanha, com a mesma curva do resto do site.
const andando = new WeakMap<HTMLElement, Animation>()
// Só uma resposta aberta por vez.
function alternar(e: MouseEvent) {
  const d = (e.currentTarget as HTMLElement).parentElement as HTMLDetailsElement
  const abrir = !d.open || d.classList.contains('fechando')
  const outras = abrir ? [...(d.parentElement?.querySelectorAll('details[open]') ?? [])].filter((o) => o !== d) as HTMLDetailsElement[] : []
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    outras.forEach((o) => (o.open = false))
    return
  }
  e.preventDefault()
  outras.filter((o) => !o.classList.contains('fechando')).forEach((o) => mover(o, false))
  mover(d, abrir)
}

function mover(d: HTMLDetailsElement, abrir: boolean) {
  const resumo = d.querySelector('summary') as HTMLElement
  const de = d.offsetHeight
  andando.get(d)?.cancel()
  d.classList.toggle('fechando', !abrir)
  let para: number
  if (abrir) {
    d.open = true
    para = d.offsetHeight
  } else {
    para = resumo.offsetHeight + (d.offsetHeight - d.clientHeight)
  }
  d.style.overflow = 'hidden'
  const a = d.animate([{ height: `${de}px` }, { height: `${para}px` }], {
    duration: 500,
    easing: 'cubic-bezier(0.6, 0, 0.2, 1)',
    fill: 'forwards',
  })
  andando.set(d, a)
  a.onfinish = () => {
    if (!abrir) d.open = false
    d.classList.remove('fechando')
    d.style.overflow = ''
    a.cancel()
    andando.delete(d)
  }
}
</script>

<template>
  <div>
    <div class="lista">
      <details v-for="p in itens" :key="p.id" class="fq">
        <summary class="serifa" @click="alternar"><span>{{ p.pergunta }}</span><span class="fq-x" aria-hidden="true" /></summary>
        <p>{{ p.resposta }}</p>
      </details>
    </div>
    <p class="aviso">Informações gerais, a confirmar com a clínica. Não substituem avaliação profissional. Os resultados variam de pessoa para pessoa.</p>
  </div>
</template>

<style scoped>
.lista {
  border-bottom: 1px solid #020203;
}

.fq {
  border-top: 1px solid #020203;
}

summary {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  min-height: 68px;
  padding: 12px 0;
  cursor: pointer;
  font-size: 23px;
  line-height: 1.15;
}

summary::-webkit-details-marker {
  display: none;
}

summary span:first-child {
  min-width: 0;
  overflow-wrap: break-word;
  transition: color 0.35s;
}

summary:hover span:first-child,
.fq[open]:not(.fechando) summary span:first-child {
  color: #5e07a7;
}

.fq-x {
  flex: none;
  position: relative;
  width: 18px;
  height: 18px;
}

.fq-x::before,
.fq-x::after {
  content: '';
  position: absolute;
  left: 0;
  top: 8.5px;
  width: 18px;
  height: 1px;
  background: #5e07a7;
  transition: transform 0.35s;
}

.fq-x::after {
  transform: rotate(90deg);
}

.fq[open]:not(.fechando) .fq-x::after {
  transform: rotate(0);
}

.fq p {
  padding: 0 30px 22px 0;
  max-width: 680px;
  font-size: 16px;
  line-height: 1.65;
  white-space: pre-line;
}

.aviso {
  margin-top: 18px;
  font-size: 13px;
  line-height: 1.5;
}

@media (min-width: 1000px) {
  summary {
    min-height: 88px;
    font-size: 32px;
  }

  .fq p {
    padding: 0 80px 30px 0;
    font-size: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  summary span,
  .fq-x::after {
    transition: none !important;
  }
}
</style>
