<script setup lang="ts">
import '~/assets/css/site.css'

await useAsyncData('site', async () => {
  await Promise.all([
    useEmpresaStore().carregar(),
    useServicosStore().carregar(),
    useTextosStore().carregar(),
    usePerguntasStore().carregar(),
  ])
  return true
})
</script>

<template>
  <div class="ae">
    <a class="pular" href="#conteudo">Pular para o conteúdo</a>
    <SiteTopo />
    <main id="conteudo" tabindex="-1">
      <slot />
    </main>
    <SiteRodape />
    <SiteSubir />
    <SiteCookies />
  </div>
</template>
