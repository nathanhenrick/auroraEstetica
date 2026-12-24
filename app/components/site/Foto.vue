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

// O fundo cinza só existe enquanto a foto carrega: atrás de um recorte redondo ele vaza como uma bordinha clara.
const caixa = ref<HTMLElement | null>(null)
const carregada = ref(false)
onMounted(() => {
  if (caixa.value?.querySelector('img')?.complete) carregada.value = true
})
</script>

<template>
  <div ref="caixa" class="foto" :class="{ carregada }">
    <NuxtImg
      :src="props.src || ilustrativa"
      :alt="alt"
      @load="carregada = true"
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
  background: #e4dceb;
}

.foto.carregada {
  background: transparent;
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
