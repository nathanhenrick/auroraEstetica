<script setup lang="ts">
// Selo redondo com o símbolo e o nome. "claro" é a versão para fundo escuro.
const props = defineProps<{ claro?: boolean }>()
const c = computed(() =>
  props.claro
    ? { fundo: 'none', marca: '#FFFFFF', apoio: '#FFFFFF', texto: '#FFFFFF' }
    : { fundo: '#5e07a7', marca: '#FFFFFF', apoio: '#e8bff6', texto: '#FFFFFF' },
)
</script>

<template>
  <svg role="img" aria-label="Logo da Clínica Arte Estética" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="98" :fill="c.fundo" />
    <g transform="translate(55 20)"><path :fill="c.marca" d="M46 7C54 25 77 39 77 62C77 80 63 93 45 93C27 93 13 80 13 63C13 48 24 37 38 37C52 37 62 47 62 60C62 72 54 80 44 80C35 80 29 73 29 65C29 58 34 53 41 53C46 53 50 56 51 61C47 58 39 58 37 65C36 70 39 74 45 74C51 74 55 68 55 60C55 51 48 44 38 44C28 44 20 52 20 63C20 76 31 86 45 86C59 86 70 76 70 62C70 42 50 29 46 7Z"/><path :fill="c.apoio" d="M46 7C45 19 38 27 27 37C32 34 35 33 40 32.5C46 25 48 17 46 7Z"/></g>
    <text x="100" y="145" text-anchor="middle" font-size="36" font-family="'Playfair Display', Georgia, serif" font-weight="500" font-style="italic" :fill="c.texto">Aurora</text>
    <text x="103" y="166" text-anchor="middle" font-size="12" letter-spacing="6" font-family="'Manrope', sans-serif" font-weight="500" :fill="c.apoio">ESTÉTICA</text>
  </svg>
</template>
