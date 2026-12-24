<script setup lang="ts">
// "compacto" é a versão da navbar, sem "Estética" (fica fina demais nesse tamanho).
defineProps<{ compacto?: boolean }>()
</script>

<template>
  <!-- Logo horizontal: gota em botão e o nome. As cores podem ser trocadas pelas variáveis --logo-*. -->
  <svg role="img" aria-label="Aurora Estética" :viewBox="compacto ? '8 2 250 96' : '8 2 232 96'">
    <path style="fill: var(--logo-marca, #5e07a7)" d="M46 7C54 25 77 39 77 62C77 80 63 93 45 93C27 93 13 80 13 63C13 48 24 37 38 37C52 37 62 47 62 60C62 72 54 80 44 80C35 80 29 73 29 65C29 58 34 53 41 53C46 53 50 56 51 61C47 58 39 58 37 65C36 70 39 74 45 74C51 74 55 68 55 60C55 51 48 44 38 44C28 44 20 52 20 63C20 76 31 86 45 86C59 86 70 76 70 62C70 42 50 29 46 7Z"/><path style="fill: var(--logo-apoio, #b07ad6)" d="M46 7C45 19 38 27 27 37C32 34 35 33 40 32.5C46 25 48 17 46 7Z"/>
    <text v-if="compacto" x="90" y="68" font-size="52" font-family="'Playfair Display', Georgia, serif" font-weight="500" font-style="italic" textLength="162" lengthAdjust="spacingAndGlyphs" style="fill: var(--logo-texto, #5e07a7)">Aurora</text>
    <template v-else>
      <text x="90" y="55" font-size="40" font-family="'Playfair Display', Georgia, serif" font-weight="500" font-style="italic" textLength="140" lengthAdjust="spacingAndGlyphs" style="fill: var(--logo-texto, #5e07a7)">Aurora</text>
      <text x="91" y="79" font-size="14" letter-spacing="6" font-family="'Manrope', sans-serif" font-weight="500" textLength="138" lengthAdjust="spacing" style="fill: var(--logo-apoio, #b07ad6)">ESTÉTICA</text>
    </template>
  </svg>
</template>
