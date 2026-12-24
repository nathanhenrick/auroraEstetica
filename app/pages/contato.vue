<script setup lang="ts">
const { whatsapp, formatar, dados, telefone, instagram, temWhatsapp } = useContato()
useSeo('Contato', 'Fale com a Clínica Aurora Estética, em Pérola-PR, e peça o seu orçamento.')
</script>

<template>
  <div>
    <section class="abre tx-mar">
      <div class="anel desenha-traco" aria-hidden="true" />
      <h1>Vamos<br><i>conversar</i></h1>
      <p class="intro">O atendimento começa {{ temWhatsapp ? 'pelo WhatsApp' : 'por uma conversa' }}. Nada é vendido pelo site.</p>
      <img class="ramo" src="/design/ramo.svg" alt="" width="270" height="160">
      <div class="bola tx-m desenha-mancha">
        <template v-if="whatsapp()">
          <p class="rotulo">WhatsApp</p>
          <a :href="whatsapp()!" target="_blank" rel="noopener noreferrer" class="numero serifa">{{ formatar(dados.whatsapp) }}</a>
        </template>
        <template v-else-if="telefone">
          <p class="rotulo">Telefone</p>
          <a :href="telefone.href" class="numero serifa">{{ telefone.texto }}</a>
        </template>
        <SiteAcao rotulo="Pedir orçamento" />
        <template v-if="instagram">
          <p class="rotulo segundo">Instagram</p>
          <a :href="instagram.href" target="_blank" rel="noopener noreferrer" class="arroba serifa">@{{ instagram.handle }}</a>
        </template>
      </div>
    </section>
    <SiteVenha />
  </div>
</template>

<style scoped>
.abre { padding: 32px var(--lado) 30px; overflow: hidden; text-align: center; }
.anel, .ramo { display: none; }
h1 { font-size: clamp(48px, 17.4vw, 88px); line-height: 0.96; }
h1 i { color: #5e07a7; }
.intro { margin: 22px 0 34px !important; font-size: 17px; line-height: 1.6; }
.bola { margin: 0 calc(-1 * var(--lado)) -30px; padding: 62px 20px 78px; border-radius: 50% 50% 0 0 / 90px 90px 0 0; display: flex; flex-direction: column; gap: 22px; align-items: center; text-align: center; }
.rotulo { font-size: 15px; font-weight: 600; }
.numero { font-size: clamp(28px, 10vw, 39px); line-height: 1; text-decoration: none; white-space: nowrap; margin-top: -10px; display: flex; align-items: center; min-height: 44px; }
.segundo { margin-top: 26px !important; }
.arroba { display: flex; align-items: center; min-height: 44px; max-width: 100%; margin-top: -14px; font-style: italic; font-size: clamp(16px, 5.2vw, 21px); text-underline-offset: 6px; text-decoration-thickness: 1px; overflow-wrap: anywhere; }

@media (min-width: 1000px) {
  .abre { position: relative; padding: calc(96 * var(--u)) var(--lado) 0; }
  .anel { display: block; position: absolute; left: 50%; top: calc(-260 * var(--u)); translate: -50% 0; width: calc(948 * var(--u)); height: calc(948 * var(--u)); border-radius: 50%; border: 1px solid #5e07a7; pointer-events: none; }
  h1 { position: relative; font-size: calc(100 * var(--u)); line-height: 0.98; letter-spacing: -0.02em; }
  .intro { position: relative; margin: 30px auto 56px !important; max-width: 460px; font-size: calc(19 * var(--u)); line-height: 1.65; }
  .bola { position: relative; width: min(100%, calc(920 * var(--u))); margin: 0 auto; border-radius: 999px 999px 0 0; padding: calc(120 * var(--u)) 40px calc(100 * var(--u)); gap: 28px; }
  .rotulo { font-size: 16px; }
  .numero { font-size: calc(58 * var(--u)); margin-top: -14px; }
  .segundo { margin-top: 34px !important; }
  .arroba { margin-top: -18px; font-size: calc(28 * var(--u)); text-underline-offset: 8px; }
}
</style>
