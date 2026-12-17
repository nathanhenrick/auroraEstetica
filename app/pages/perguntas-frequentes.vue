<script setup lang="ts">
const perguntas = usePerguntasStore()
useSeo('Perguntas frequentes', 'Dúvidas comuns sobre procedimentos estéticos, cuidados e avaliação na Clínica Arte Estética, em Umuarama.')
</script>

<template>
  <div>
    <section class="capa tx-m desenha-faixa">
      <div class="anel desenha-traco" aria-hidden="true" />
      <h1>Perguntas<br><i>frequentes</i></h1>
    </section>
    <section class="lista tx-mar">
      <div class="miolo">
        <SitePerguntas v-if="perguntas.itens.length" :itens="perguntas.itens" />
        <SemResultado v-else titulo="Nenhuma pergunta por aqui ainda" texto="Fale com a clínica para tirar a sua dúvida." />
      </div>
    </section>
    <section class="chamada tx-s tx-topo">
      <h2>Ficou com dúvida?<br><i>Pergunte.</i></h2>
      <SiteAcao rotulo="Falar no WhatsApp" />
    </section>
  </div>
</template>

<style scoped>
.capa { position: relative; overflow: hidden; padding: 48px var(--lado) 56px; }
.anel { position: absolute; right: -210px; top: -330px; width: 720px; height: 720px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.55); pointer-events: none; }
h1 { position: relative; font-size: clamp(44px, 14.4vw, 80px); line-height: 0.94; letter-spacing: -0.02em; }
.lista { padding: 48px var(--lado) 84px; }
.miolo { max-width: 920px; margin: 0 auto; }

@media (min-width: 1000px) {
  .capa { padding: 70px var(--lado) 84px; }
  h1 { font-size: calc(156 * var(--u)); }
  .lista { padding: 90px var(--lado) 150px; }
}
</style>
