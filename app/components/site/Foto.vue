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
      :alt="props.src ? alt : alt ? `Imagem ilustrativa: ${alt}` : ''"
      :sizes="sizes"
      format="webp"
      :loading="prioridade ? 'eager' : 'lazy'"
      :fetchpriority="prioridade ? 'high' : undefined"
      :style="{ objectPosition: props.src ? posicao : '50% 50%' }"
    />
    <span v-if="marca && !props.src" class="selo" aria-hidden="true">imagem ilustrativa</span>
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

.selo {
  position: absolute;
  left: 50%;
  bottom: 28px;
  translate: -50% 0;
  white-space: nowrap;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(3, 2, 3, 0.78);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
}
</style>
