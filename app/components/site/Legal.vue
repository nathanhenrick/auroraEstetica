<script setup lang="ts">
defineProps<{ documento: DocumentoLegal }>()
</script>

<script lang="ts">
import type { DocumentoLegal } from '~/types'
</script>

<template>
  <article class="legal tx-w">
    <h1 class="serifa">{{ documento.titulo }}</h1>
    <p class="intro">{{ documento.descricao }}</p>
    <section v-for="s in documento.secoes" :key="s.titulo">
      <h2 class="serifa">{{ s.titulo }}</h2>
      <template v-for="(b, i) in s.blocos" :key="i">
        <p v-if="'p' in b">{{ b.p }}</p>
        <ul v-else>
          <li v-for="l in b.lista" :key="l">{{ l }}</li>
        </ul>
      </template>
    </section>
    <p class="data">Última atualização: dezembro de 2026.</p>
  </article>
</template>

<style scoped>
.legal { padding: 56px var(--lado) 72px; }
.legal > * { max-width: 760px; margin-inline: auto; }
h1 { font-size: clamp(38px, 7vw, 72px); line-height: 1.04; color: #5e07a7; font-style: italic; }
.intro { margin-top: 22px !important; font-size: 19px; line-height: 1.6; }
section { margin-top: 44px; }
h2 { font-size: clamp(25px, 3vw, 32px); line-height: 1.2; }
section p, ul { margin-top: 14px !important; font-size: 17px; line-height: 1.7; }
ul { padding-left: 22px; list-style: disc; }
li + li { margin-top: 6px; }
.data { margin-top: 48px !important; font-size: 14px; }
@media (min-width: 1000px) { .legal { padding: 96px var(--lado) 120px; } }
</style>
