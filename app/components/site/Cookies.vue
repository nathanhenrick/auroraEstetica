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
      <section class="cookies" role="dialog" aria-labelledby="cookies-titulo">
        <div class="arco">
          <img src="/design/ramo-claro.svg" alt="" width="150" height="89">
          <h2 id="cookies-titulo" class="serifa">Aceita <i>cookies?</i></h2>
        </div>
        <div class="corpo">
          <p>
            O site usa cookies necessários para funcionar. O mapa do Google e a contagem de visitas (Google Analytics) só funcionam se você aceitar. <NuxtLink to="/privacidade" @click="aberto = false">Política de privacidade</NuxtLink>
          </p>
          <div class="botoes">
            <button type="button" class="discreto" @click="recusar">Só os necessários</button>
            <button type="button" @click="aceitar">Aceitar</button>
          </div>
        </div>
      </section>
    </div>
  </Transition>
</template>

<style scoped>
/* Faixa embaixo, centralizada. Não bloqueia o site: só o próprio cartão recebe cliques. */
.fundo {
  position: fixed;
  z-index: 60;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  padding: 12px 12px calc(12px + env(safe-area-inset-bottom));
  pointer-events: none;
}

.cookies {
  pointer-events: auto;
  width: 100%;
  max-width: 860px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  /* Moldura branca: a parte rosa fica por dentro, com o próprio arredondado. */
  padding: 3px;
  border-radius: 28px;
  background: #fff;
  color: #020203;
  box-shadow: 0 12px 40px rgba(2, 2, 3, 0.28);
  will-change: translate;
  /* Sem escala na animação: redesenha tudo a cada quadro e trava. */
  transition: translate 0.45s cubic-bezier(0.6, 0, 0.2, 1);
}

.arco {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 12px 20px;
  border-radius: 25px;
  background: #5e07a7;
  color: #fff;
}

.arco img {
  width: 76px;
  height: auto;
}

h2 {
  margin: 0;
  font-size: 26px;
  line-height: 1.02;
  font-weight: 500;
}

h2 i {
  color: #ebc7f8;
}

.corpo {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 14px 18px;
  text-align: center;
}

.corpo p {
  font-size: 13px;
  line-height: 1.5;
}

.corpo a {
  color: #5e07a7;
  text-underline-offset: 3px;
  text-decoration: underline;
}

.botoes {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

/* Aceitar em destaque; recusar mais discreto, mas visível e a um clique: a LGPD pede escolha livre. */
.botoes button {
  flex: 2 1 0;
  min-height: 44px;
  padding: 8px 14px;
  border: 1px solid #5e07a7;
  border-radius: 999px;
  background: #5e07a7;
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.4s cubic-bezier(0.6, 0, 0.2, 1), border-color 0.4s cubic-bezier(0.6, 0, 0.2, 1);
}

@media (hover: hover) {
  .botoes button:hover {
    background: #020203;
    border-color: #020203;
  }
}

.botoes .discreto {
  flex-grow: 1;
  border-color: transparent;
  background: transparent;
  color: #4a4350;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (hover: hover) {
  .botoes .discreto:hover {
    background: #f3ebfa;
    border-color: transparent;
    color: #020203;
  }
}

@media (min-width: 720px) {
  .fundo {
    padding-bottom: 20px;
  }

  .cookies {
    grid-template-columns: 230px minmax(0, 1fr);
    border-radius: 90px 32px 32px 90px;
  }

  .arco {
    flex-direction: column;
    gap: 6px;
    padding: 18px 20px;
    border-radius: 87px 29px 29px 87px;
    text-align: center;
  }

  .arco img {
    width: 110px;
  }

  h2 {
    font-size: 32px;
  }

  h2 i {
    display: block;
  }

  .corpo {
    padding: 18px 26px;
    text-align: left;
  }

  .corpo p {
    font-size: 14px;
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
