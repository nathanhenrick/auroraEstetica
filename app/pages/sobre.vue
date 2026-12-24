<script setup lang="ts">
const textos = useTextosStore()
useSeo('Sobre', () => textos.dados.sobre_descricao.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
</script>

<template>
  <div>
    <section class="abre tx-w">
      <div class="aro desenha-traco" aria-hidden="true" />
      <div class="magenta tx-m desenha-mancha" aria-hidden="true" />
      <h1 v-html="textos.dados.sobre_h1" />
      <div class="intro">
        <div class="capitular rico" v-html="textos.dados.sobre_descricao" />
        <SiteAcao rotulo="Pedir orçamento no WhatsApp" tom="preta" />
      </div>
      <div class="palco tx-m">
        <SiteFoto class="img" :src="textos.dados.sobre_foto_url" ilustrativa="/design/retrato-3.jpg" alt="retrato" prioridade sizes="300px md:410px" />
      </div>
    </section>

    <section class="historia tx-mar">
      <img src="/design/ramo.svg" alt="" width="300" height="177">
      <div>
        <h2 v-html="textos.dados.sobre_historia_titulo" />
        <div class="relato rico serifa" v-html="textos.dados.sobre_historia_texto" />
      </div>
    </section>

    <section class="atende tx-s tx-topo">
      <SiteFoto
        class="img"
        :src="textos.dados.quem_somos_foto_url"
        ilustrativa="/design/ambiente.jpg"
        :alt="textos.dados.quem_somos_foto_url ? textos.dados.quem_somos_foto_alt : 'ambiente da clínica'"
        sizes="100vw lg:640px"
      />
      <div>
        <h2 v-html="textos.dados.sobre_atende_titulo" />
        <div class="quem">
          <p class="nome serifa" v-html="textos.dados.sobre_atende_nome" />
          <div class="texto rico" v-html="textos.dados.quem_somos" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.abre { position: relative; overflow: hidden; padding: 40px var(--lado) 0; }
.aro, .magenta { display: none; }
h1 { font-size: clamp(40px, 13.6vw, 72px); line-height: 1; }
h1 :deep(em) { display: block; color: #5e07a7; }
.intro { display: flex; flex-direction: column; gap: 26px; align-items: flex-start; padding-top: 26px; }
.capitular { font-size: 17px; line-height: 1.6; display: flow-root; }
.capitular :deep(:is(ul, ol)) { clear: both; }
.capitular :deep(p:first-child)::first-letter { float: left; font-family: var(--serifa); font-size: 84px; line-height: 0.82; padding: 5px 10px 0 0; color: #5e07a7; }
.palco { margin: 38px calc(-1 * var(--lado)) 0; padding: 44px var(--lado) 0; display: flex; justify-content: center; }
.palco .img { width: min(300px, 100%); height: 420px; border-radius: 999px 999px 0 0; }

.historia { padding: 64px var(--lado); }
.historia > img { display: block; width: 150px; height: auto; margin: 0 auto; }
.historia h2 { margin-top: 24px; font-size: clamp(38px, 12.3vw, 64px); line-height: 1.04; }
.historia h2 :deep(em) { color: #5e07a7; }
.historia .relato { margin-top: 22px; font-size: 25px; line-height: 1.4; font-style: italic; }

.atende { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; padding: 86px var(--lado) 48px; }
.atende .img { height: 280px; border-radius: 999px; }
.atende h2 { margin-bottom: 22px; font-size: clamp(44px, 15vw, 58px); line-height: 1; }
.quem { padding-top: 26px; border-top: 1px solid rgba(255, 255, 255, 0.35); }
.nome { font-style: italic; font-size: 34px; line-height: 1.2; }
.texto { margin-top: 18px !important; max-width: 520px; font-size: 18px; line-height: 1.6; }

@media (min-width: 1000px) {
  .abre { min-height: calc(720 * var(--u)); padding: calc(90 * var(--u)) var(--lado) 48px; }
  .aro { display: block; position: absolute; left: calc(715 * var(--u)); top: calc(30 * var(--u)); width: calc(670 * var(--u)); height: calc(670 * var(--u)); border-radius: 50%; border: 1px solid #5e07a7; pointer-events: none; }
  .magenta { display: block; position: absolute; left: calc(1010 * var(--u)); right: 0; top: calc(360 * var(--u)); bottom: 0; }
  h1 { position: relative; font-size: calc(114 * var(--u)); letter-spacing: -0.02em; }
  .intro { position: relative; width: calc(400 * var(--u)); min-width: 330px; padding-top: calc(90 * var(--u)); }
  .capitular { font-size: 19px; line-height: 1.65; }
  .capitular :deep(p:first-child)::first-letter { font-size: 104px; padding: 6px 12px 0 0; }
  .palco { position: absolute; left: calc(810 * var(--u)); top: calc(90 * var(--u)); width: calc(410 * var(--u)); margin: 0; padding: 0; display: block; background: none; }
  .palco .img { width: 100%; height: calc(560 * var(--u)); }

  .historia { padding: 130px var(--lado); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr); gap: 80px; align-items: start; }
  .historia > img { width: min(300px, 100%); margin: 0; }
  .historia h2 { margin-top: 0; font-size: calc(92 * var(--u)); line-height: 1; }
  .historia .relato { margin-top: 34px; max-width: 620px; font-size: calc(34 * var(--u)); }

  .atende { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 90px; align-items: center; padding: 166px var(--lado) 110px; }
  .atende .img { height: calc(560 * var(--u)); }
  .atende h2 { margin-bottom: 30px; font-size: calc(112 * var(--u)); line-height: 0.98; }
  .nome { font-size: calc(48 * var(--u)); }
  .texto { font-size: calc(24 * var(--u)); }
}
</style>
