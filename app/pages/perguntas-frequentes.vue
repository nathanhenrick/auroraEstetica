<script setup lang="ts">
const perguntas = usePerguntasStore()
useSeo('Perguntas frequentes', 'Dúvidas comuns sobre procedimentos estéticos, cuidados e avaliação na Clínica Aurora Estética, em Pérola.')

// Dados estruturados para buscadores e respostas de IA. O "<" é escapado para o texto não fechar o script.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: perguntas.itens.map((p) => ({ '@type': 'Question', name: p.pergunta, acceptedAnswer: { '@type': 'Answer', text: p.resposta } })),
        }).replace(/</g, '\\u003c'),
    },
  ],
})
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
    <section class="cuidados">
      <div class="miolo">
        <h2>Cuidados <i>antes e depois</i></h2>
        <div class="par">
          <div class="cartao">
            <h3>Antes</h3>
            <ul>
              <li>Conte os remédios que você usa</li>
              <li>Avise sobre alergias e gravidez</li>
              <li>Chegue com a pele limpa</li>
            </ul>
          </div>
          <div class="cartao roxo">
            <h3>Depois</h3>
            <ul>
              <li>Siga a orientação da avaliação</li>
              <li>Use protetor solar</li>
              <li>Avise a clínica se notar algo diferente</li>
            </ul>
          </div>
        </div>
        <p class="nota">Orientações gerais. Cada procedimento tem cuidados próprios, explicados na avaliação.</p>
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
.cuidados { padding: 0 var(--lado) 84px; }
h2 { font-size: clamp(34px, 9vw, 56px); line-height: 1.08; margin-bottom: 28px; }
h2 i { color: var(--roxo); }
.par { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.cartao { background: #fff; border: 1px solid var(--linha); border-radius: 24px; padding: 28px 26px; }
.cartao.roxo { background: var(--roxo); border-color: var(--roxo); color: #fff; }
h3 { font-size: 27px; margin-bottom: 12px; }
ul { list-style: none; margin: 0; padding: 0; }
li { padding: 12px 0; border-top: 1px solid var(--linha); font-size: 16px; line-height: 1.5; }
.roxo li { border-top-color: rgba(255, 255, 255, 0.35); }
.nota { margin-top: 18px; font-size: 13px; line-height: 1.6; }

@media (min-width: 1000px) {
  .capa { padding: 70px var(--lado) 84px; }
  h1 { font-size: calc(156 * var(--u)); }
  .lista { padding: 90px var(--lado) 110px; }
  .cuidados { padding-bottom: 150px; }
  .par { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
