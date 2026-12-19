<script setup lang="ts">
/** Foto recortada pelo contêiner (o formato vem da classe de quem usa). Sem `src` da API, usa a do design. */
const props = withDefaults(
  defineProps<{
    src?: string | null
    ilustrativa: string
    alt: string
    posicao?: string
    marca?: boolean
    sizes?: string
    prioridade?: boolean
  }>(),
  { src: null, posicao: '50% 50%', marca: true, sizes: '100vw md:600px', prioridade: false },
)
</script>

<template>
  <div class="foto">
    <NuxtImg
      :src="props.src || ilustrativa"
      :alt="alt"
      :sizes="sizes"
      format="webp"
      :loading="prioridade ? 'eager' : 'lazy'"
      :fetchpriority="prioridade ? 'high' : undefined"
      :style="{ objectPosition: props.src ? posicao : '50% 50%' }"
    />
  </div>
</template>

<style scoped>
.foto {
  position: relative;
  overflow: hidden;
  background: #ebdce4;
}

img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
