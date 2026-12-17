<script setup lang="ts">
const servicos = useServicosStore()
const pausado = ref(false)
</script>

<template>
  <div v-if="servicos.itens.length" class="caixa-letreiro">
  <div class="letreiro tx-w" aria-hidden="true">
    <div class="corre serifa" :class="{ pausado }">
      <div v-for="copia in 2" :key="copia" class="volta">
        <template v-for="(s, i) in servicos.itens" :key="s.slug">
          <span :class="{ it: i % 2 }">{{ s.titulo }}</span>
          <img src="/design/ramo-faixa.svg" alt="" width="92" height="62">
        </template>
      </div>
    </div>
  </div>
  <button type="button" class="pausa" :aria-label="pausado ? 'Continuar o letreiro' : 'Pausar o letreiro'" @click="pausado = !pausado">
    <svg aria-hidden="true" viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path :d="pausado ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z'" /></svg>
  </button>
  </div>
</template>

<style scoped>
.caixa-letreiro {
  position: relative;
}

.pausa {
  position: absolute;
  right: 6px;
  bottom: 2px;
  z-index: 1;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: #a7075d;
  opacity: 0.65;
  cursor: pointer;
  transition: opacity 0.25s ease-out;
}

.pausa:hover,
.pausa:focus-visible {
  opacity: 1;
}

.corre.pausado {
  animation-play-state: paused;
}

.letreiro {
  overflow: hidden;
  border-bottom: 1px solid #030203;
  padding: 16px 0;
}

.corre {
  display: flex;
  width: max-content;
  font-size: 36px;
  line-height: 1.2;
  animation: corre 70s linear infinite;
}

.volta {
  display: flex;
  align-items: center;
  gap: 22px;
  padding-right: 22px;
  flex: none;
}

span {
  white-space: nowrap;
}

.it {
  font-style: italic;
}

img {
  width: 54px;
  height: 36px;
  max-width: none;
}

@keyframes corre {
  to {
    transform: translateX(-50%);
  }
}

@media (min-width: 1000px) {
  .letreiro {
    padding: 26px 0;
  }

  .corre {
    font-size: 64px;
  }

  .volta {
    gap: 40px;
    padding-right: 40px;
  }

  img {
    width: 92px;
    height: 62px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .corre {
    animation: none;
  }

  .pausa {
    display: none;
  }
}
</style>
