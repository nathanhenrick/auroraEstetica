<script setup lang="ts">
const textos = useTextosStore()
const perguntas = usePerguntasStore()

// No design, o fim do título vem em itálico ("em cada detalhe"). O corte vale também para o título do painel.
const titulo = computed(() => {
  const palavras = textos.dados.hero_titulo.trim().split(/\s+/)
  const corte = palavras.length - (palavras.length > 1 ? Math.round(palavras.length * 0.45) : 0)
  return { normal: palavras.slice(0, corte).join(' '), italico: palavras.slice(corte).join(' ') }
})

const passos = [
  { frase: 'Você chama,', texto: 'pelo WhatsApp e conta o que procura.' },
  { frase: 'a clínica avalia,', texto: 'em dia e horário combinados com você.' },
  { frase: 'você decide.', texto: 'com a indicação e o orçamento do seu caso.' },
]

useSeo('Início', () => textos.dados.hero_texto)
</script>

<template>
  <div>
    <section class="hero tx-m">
      <div class="arte serifa desenha-letra" aria-hidden="true">AURORA</div>
      <div class="anel desenha-traco" aria-hidden="true" />
      <div class="retrato">
        <SiteFoto class="img desenha-foto" :src="textos.dados.hero_foto_url" ilustrativa="/design/retrato-3.jpg" alt="retrato" prioridade sizes="300px md:450px" />
        <img class="ramo" src="/design/ramo-claro.svg" alt="" width="250" height="168">
      </div>
      <div class="chamada-hero sobe-em-fila">
        <h1>{{ titulo.normal }} <i>{{ titulo.italico }}</i></h1>
        <p>{{ textos.dados.hero_texto }}</p>
        <div class="botao-cidade">
          <SiteAcao rotulo="Pedir orçamento no WhatsApp" />
          <p class="cidade">Pérola, Paraná</p>
        </div>
      </div>
    </section>

    <SiteFaixa />
    <SiteSumario />

    <section class="quinze tx-d">
      <div class="num serifa" aria-hidden="true">7</div>
      <SiteFoto class="img" :src="textos.dados.atendimento_foto_url" ilustrativa="/design/atendimento.jpg" alt="atendimento" sizes="260px md:410px" />
      <div class="txt">
        <h2>Um cuidado pensado para você <i>continuar sendo você</i></h2>
        <p>São 7 anos de harmonização facial e procedimentos estéticos em Pérola.</p>
        <Botao para="/sobre" class="pilula pilula--branca">Conhecer a clínica</Botao>
      </div>
    </section>

    <SitePassos :itens="passos" />

    <SiteAvaliacoes />

    <SiteInstagram />

    <section v-if="perguntas.itens.length" class="faq tx-mar" aria-labelledby="faq-titulo">
      <div>
        <h2 id="faq-titulo">Perguntas<br><i>frequentes</i></h2>
        <div class="todas">
          <Botao para="/perguntas-frequentes" class="pilula pilula--linha pilula--media">Ver todas as perguntas</Botao>
        </div>
      </div>
      <SitePerguntas :itens="perguntas.destaques.length ? perguntas.destaques : perguntas.itens.slice(0, 4)" />
    </section>

    <SiteVenha />
  </div>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; padding: 0 var(--lado) 52px; min-height: calc(100svh - 109px); }
.arte { text-align: center; font-size: min(22vw, 167px); line-height: 1; letter-spacing: -0.02em; margin: 0 calc(-1 * var(--lado)); padding-top: 6px; }
.anel { position: absolute; left: -40px; top: 70px; width: 520px; height: 520px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.55); pointer-events: none; }
.retrato { position: relative; margin: -34px auto 0; width: min(292px, 82%); }
.retrato .img { width: 100%; aspect-ratio: 292 / 400; border-radius: 999px; }
.retrato :deep(.selo) { z-index: 1; }
.ramo { position: absolute; left: -26px; bottom: -6px; width: 150px; height: auto; transform: rotate(-14deg); }
.chamada-hero { position: relative; display: flex; flex-direction: column; gap: 22px; align-items: flex-start; padding-top: 44px; }
h1 { font-size: clamp(34px, 11vw, 56px); line-height: 1.06; }
.chamada-hero p { font-size: 17px; line-height: 1.6; }
.botao-cidade { display: flex; flex-direction: column; align-items: center; gap: 18px; }
.cidade { display: none; }

.quinze { position: relative; overflow: hidden; padding: 0 var(--lado) 64px; }
.quinze .num { position: absolute; right: 42px; top: 356px; font-size: min(54vw, 210px); line-height: 1; font-style: italic; color: #5e07a7; letter-spacing: -0.06em; }
.quinze .img { width: min(250px, 72%); height: 360px; border-radius: 0 0 999px 999px; }
.quinze .txt { position: relative; display: flex; flex-direction: column; gap: 24px; align-items: flex-start; padding-top: 222px; }
.quinze h2 { font-size: clamp(34px, 11vw, 56px); line-height: 1.08; }
.quinze p { font-size: 17px; line-height: 1.6; }


.faq { padding: 64px var(--lado) 84px; display: grid; grid-template-columns: minmax(0, 1fr); }
.faq h2 { font-size: clamp(42px, 13.3vw, 64px); line-height: 0.98; letter-spacing: -0.015em; }
.faq h2 i { color: #5e07a7; }
.todas { padding: 22px 0 28px; }

@media (min-width: 1000px) {
  .hero { --u: min(1px, 0.078125vw, calc((100svh - 72px) / 900)); height: calc(100svh - 72px); min-height: 560px; padding: 0; }
  .arte { position: absolute; left: 0; right: 0; top: calc(30 * var(--u)); margin: 0; padding: 0; font-size: min(calc(296 * var(--u)), 23vw); }
  .anel { left: 50%; top: calc(120 * var(--u)); margin-left: calc(-330 * var(--u)); width: calc(980 * var(--u)); height: calc(980 * var(--u)); }
  .retrato { position: absolute; margin: 0; right: calc(118 * var(--u)); top: calc(330 * var(--u)); width: calc(390 * var(--u)); }
  .retrato .img { aspect-ratio: 436 / 586; }
  .ramo { left: auto; right: calc(330 * var(--u)); bottom: calc(-38 * var(--u)); width: calc(250 * var(--u)); }
  .chamada-hero { position: absolute; left: var(--lado); bottom: calc(100% - (330 + 390 * 586 / 436) * var(--u)); width: calc(560 * var(--u)); padding: 0; gap: calc(28 * var(--u)); }
  h1 { font-size: calc(68 * var(--u)); line-height: 1.04; }
  .chamada-hero p { max-width: 440px; font-size: 18px; }
  .chamada-hero .cidade { display: block; font-size: 13px; line-height: 1.3; font-weight: 600; letter-spacing: 0.04em; }

  .quinze { display: flex; flex-direction: column; justify-content: center; min-height: calc(660 * var(--u)); padding: 0; }
  .quinze .num { right: calc(150 * var(--u)); top: calc(-70 * var(--u)); font-size: calc(760 * var(--u)); }
  .quinze .img { position: absolute; left: var(--lado); top: 0; width: calc(410 * var(--u)); height: calc(610 * var(--u)); }
  .quinze .txt { margin-left: calc(540 * var(--u)); padding: calc(56 * var(--u)) var(--lado) calc(56 * var(--u)) 0; gap: calc(34 * var(--u)); }
  .quinze h2 { font-size: calc(82 * var(--u)); line-height: 1.04; }
  .quinze p { max-width: 480px; font-size: 18px; line-height: 1.65; }


  .faq { padding: 110px var(--lado) 150px; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 80px; align-items: start; }
  .faq h2 { font-size: calc(96 * var(--u)); }
  .todas { padding: 34px 0 0; }
}
</style>
