<script setup lang="ts">
const { escolha, aberto, aceitar, recusar } = useCookies()
const rota = useRoute()
// Nas páginas legais o aviso não abre sozinho, para dar para ler a política antes de escolher.
const mostrar = computed(
  () => aberto.value || (!escolha.value && !['/privacidade', '/termos-de-uso'].includes(rota.path)),
)
</script>

<template>
  <Transition name="aviso">
    <div v-if="mostrar" class="fundo">
      <section class="cookies" role="dialog" aria-modal="true" aria-labelledby="cookies-titulo">
        <div class="arco">
          <img src="/design/ramo-claro.svg" alt="" width="150" height="89">
          <h2 id="cookies-titulo" class="serifa">Aceita <i>cookies?</i></h2>
        </div>
        <div class="corpo">
          <p>
            O site usa cookies necessários para funcionar. O mapa do Google usa cookies próprios e só carrega se você aceitar.
          </p>
          <div class="botoes">
            <button type="button" @click="recusar">Só os necessários</button>
            <button type="button" @click="aceitar">Aceitar</button>
          </div>
          <NuxtLink to="/privacidade" @click="aberto = false">Política de privacidade</NuxtLink>
        </div>
      </section>
    </div>
  </Transition>
</template>

<style scoped>
.fundo {
  position: fixed;
  z-index: 60;
  inset: 0;
  display: flex;
  padding: 16px;
  overflow-y: auto;
  /* Sem backdrop-filter nem escala na animação: os dois redesenham tudo a cada quadro e travam. */
  background: rgba(3, 2, 3, 0.62);
}

.cookies {
  width: 100%;
  max-width: 440px;
  margin: auto;
  border-radius: 220px 220px 32px 32px;
  overflow: hidden;
  background: #fff;
  color: #030203;
  text-align: center;
  box-shadow: 0 24px 70px rgba(3, 2, 3, 0.4);
  will-change: translate;
  transition: translate 0.45s cubic-bezier(0.6, 0, 0.2, 1);
}

.arco {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 54px 28px 28px;
  background: #a7075d;
  color: #fff;
}

.arco img {
  width: 140px;
  height: auto;
}

h2 {
  margin: 0;
  font-size: 46px;
  line-height: 1.02;
  font-weight: 500;
}

h2 i {
  display: block;
  color: #f18aac;
}

.corpo {
  padding: 26px 28px 18px;
}

.corpo p {
  font-size: 16px;
  line-height: 1.6;
}

.corpo a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 6px;
  font-size: 14px;
  color: #a7075d;
  text-underline-offset: 3px;
  text-decoration: underline;
}

.botoes {
  display: flex;
  flex-direction: column-reverse;
  gap: 10px;
  margin-top: 20px;
}

/* Aceitar e recusar com o mesmo tamanho e destaque: a LGPD pede escolha livre. */
.botoes button {
  min-height: 52px;
  padding: 10px 16px;
  border: 1px solid #a7075d;
  border-radius: 999px;
  background: #a7075d;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.4s cubic-bezier(0.6, 0, 0.2, 1), border-color 0.4s cubic-bezier(0.6, 0, 0.2, 1);
}

@media (hover: hover) {
  .botoes button:hover {
    background: #030203;
    border-color: #030203;
  }
}

.aviso-enter-active,
.aviso-leave-active {
  will-change: opacity;
  transition: opacity 0.45s cubic-bezier(0.6, 0, 0.2, 1);
}

.aviso-enter-from,
.aviso-leave-to {
  opacity: 0;
}

.aviso-enter-from .cookies,
.aviso-leave-to .cookies {
  translate: 0 32px;
}

@media (prefers-reduced-motion: reduce) {
  .aviso-enter-active,
  .aviso-leave-active,
  .cookies {
    transition: none;
  }
}
</style>
