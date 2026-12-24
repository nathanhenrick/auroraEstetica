<script setup lang="ts">
const servicos = useServicosStore()
const { whatsapp } = useContato()
const itens = computed(() => servicos.itens.slice(0, 8))

const ativo = ref(0)
const lista = ref<HTMLElement | null>(null)
const deslocamento = ref(0)

// A foto percorre a altura da lista: no primeiro item fica no topo, no último encosta embaixo.
function ativar(i: number) {
  ativo.value = i
  const sobra = (lista.value?.offsetHeight ?? 0) - (lista.value?.parentElement?.querySelector<HTMLElement>('.caixa')?.offsetHeight ?? 470)
  deslocamento.value = itens.value.length > 1 ? Math.max(0, Math.round((i * sobra) / (itens.value.length - 1))) : 0
}
</script>

<template>
  <section class="sumario tx-mar" aria-labelledby="sumario-titulo">
    <div class="cabeca">
      <h2 id="sumario-titulo">O <i>sumário</i></h2>
      <p>Passe por um procedimento para ver a foto. O orçamento é direto pelo WhatsApp.</p>
    </div>
    <SemResultado v-if="!itens.length" titulo="Nenhum procedimento por aqui ainda" />
    <div v-else class="corpo">
      <ul ref="lista" class="lista">
        <li
          v-for="(s, i) in itens"
          :key="s.slug"
          class="sm"
          :class="{ on: i === ativo }"
          @mouseenter="ativar(i)"
          @focusin="ativar(i)"
        >
          <span class="sm-l" aria-hidden="true" />
          <span class="num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <SiteFoto
            class="mini"
            :src="s.foto_url"
            :posicao="s.foto_posicao"
            :ilustrativa="imagemDoProcedimento(s.slug)"
            alt=""
            :marca="false"
            sizes="100px"
          />
          <div class="txt">
            <h3 :class="{ it: i % 2 }">
              <NuxtLink :to="`/procedimentos/${s.slug}`">
                {{ s.titulo }}
              </NuxtLink>
            </h3>
            <p>{{ s.descricao }}</p>
            <a v-if="whatsapp()" :href="whatsapp(s.mensagem_whatsapp)!" target="_blank" rel="noopener noreferrer" class="link-linha wa" :aria-label="`WhatsApp: pedir orçamento de ${s.titulo}`">WhatsApp</a>
          </div>
        </li>
      </ul>
      <div class="vitrine" aria-hidden="true">
        <div class="caixa" :style="{ transform: `translateY(${deslocamento}px)` }">
          <span class="aro" :style="{ rotate: `${ativo * 55}deg` }" />
          <SiteFoto
            v-for="(s, i) in itens"
            :key="s.slug"
            class="sp"
            :class="{ on: i === ativo }"
            :src="s.foto_url"
            :posicao="s.foto_posicao"
            :ilustrativa="imagemDoProcedimento(s.slug)"
            alt=""
            sizes="360px"
          />
          <span class="selo-num serifa">{{ String(ativo + 1).padStart(2, '00') }}</span>
        </div>
      </div>
    </div>
    <div class="fim-sumario">
      <p class="nota">Texto ilustrativo, a confirmar com a clínica. A indicação de cada procedimento é feita em avaliação.</p>
      <NuxtLink to="/procedimentos" class="link-linha ver">Ver a página de procedimentos</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.sumario {
  padding: 64px var(--lado);
}

h2 {
  font-size: clamp(56px, 19vw, 96px);
  line-height: 0.95;
  letter-spacing: -0.015em;
}

h2 i {
  color: #5e07a7;
}

.cabeca {
  padding-bottom: 30px;
}

.cabeca p {
  display: none;
}

.lista {
  list-style: none;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid #020203;
}

.sm {
  position: relative;
  display: grid;
  grid-template-columns: 92px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 20px 0;
  border-top: 1px solid #020203;
}

.num,
.sm-l,
.vitrine {
  display: none;
}

.mini {
  height: 124px;
  border-radius: 999px;
}

.txt {
  min-width: 0;
}

h3 {
  font-size: clamp(22px, 6.9vw, 27px);
  line-height: 1.1;
  color: #5e07a7;
}

h3.it {
  font-style: italic;
}

h3 a {
  color: inherit;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

/* O link do título cobre o card inteiro; o WhatsApp fica por cima, com o link dele. */
h3 a::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}

.wa.wa {
  position: relative;
  z-index: 2;
}

.txt p {
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.45;
}

.wa {
  font-size: 15px;
}

.fim-sumario {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding-top: 20px;
}

.ver {
  color: #5e07a7;
  font-size: 16px;
}

@media (min-width: 1000px) {
  .sumario {
    padding: 110px var(--lado) 120px;
  }

  .cabeca {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 32px;
    padding-bottom: 48px;
  }

  .cabeca p {
    display: block;
    max-width: 270px;
    font-size: 17px;
    line-height: 1.6;
  }

  h2 {
    font-size: calc(150 * var(--u));
  }

  .corpo {
    display: grid;
    grid-template-columns: minmax(0, 1fr) calc(360 * var(--u));
    gap: calc(64 * var(--u));
  }

  .sm {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 12px;
    min-height: 118px;
    padding: 12px 16px;
    color: #020203;
    transition: color 0.5s cubic-bezier(0.6, 0, 0.2, 1);
  }

  .sm {
    isolation: isolate;
  }

  .sm::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-color: rgba(216, 138, 241, 0.16);
    opacity: 0;
    transition: opacity 0.5s cubic-bezier(0.6, 0, 0.2, 1);
  }

  .sm.on {
    color: #5e07a7;
  }

  .sm.on::before {
    opacity: 1;
  }

  .num {
    display: block;
    font-size: 14px;
    font-weight: 700;
  }

  .mini {
    display: none;
  }

  .sm-l {
    display: block;
    position: absolute;
    left: 0;
    right: 0;
    /* Altura em pixel inteiro: com 1.5px o navegador desenhava 1px num item e 2px no outro. */
    top: -1px;
    height: 2px;
    pointer-events: none;
    background-color: #5e07a7;
    background-image: url('/design/grao-escuro.svg');
    clip-path: inset(0 50%);
    transition: clip-path 0.5s cubic-bezier(0.6, 0, 0.2, 1);
  }

  .sm.on .sm-l {
    clip-path: inset(0);
  }

  .txt {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 12px;
    align-items: center;
  }

  h3,
  h3.it {
    grid-column: 1;
    color: inherit;
    font-style: italic;
    font-size: calc(44 * var(--u));
    line-height: 1.05;
  }

  h3 a {
    min-height: 0;
  }

  .txt p {
    grid-column: 1;
    color: #020203;
  }

  .wa {
    grid-column: 2;
    grid-row: 1 / span 2;
  }

  .vitrine {
    display: block;
    position: relative;
  }

  .caixa {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: calc(470 * var(--u));
    transition: transform 0.65s cubic-bezier(0.6, 0, 0.2, 1);
  }

  .aro {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    aspect-ratio: 1;
    border-radius: 50%;
    border: 1px solid #5e07a7;
    border-right-color: transparent;
    pointer-events: none;
    transition: rotate 0.65s cubic-bezier(0.6, 0, 0.2, 1);
  }

  .selo-num {
    position: absolute;
    z-index: 3;
    left: 0;
    bottom: calc(34 * var(--u));
    width: calc(96 * var(--u));
    height: calc(96 * var(--u));
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #5e07a7;
    color: #fff;
    font-style: italic;
    font-size: calc(38 * var(--u));
    font-variant-numeric: tabular-nums;
  }

  .sp {
    position: absolute !important;
    inset: calc(22 * var(--u)) calc(46 * var(--u)) 0;
    border-radius: 999px 999px 18px 18px;
    z-index: 1;
    opacity: 0;
    transition: opacity 0.55s cubic-bezier(0.55, 0, 1, 0.45);
  }

  .sp.on {
    z-index: 2;
    opacity: 1;
    transition: opacity 0.55s cubic-bezier(0, 0.55, 0.45, 1);
  }

  .fim-sumario {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    padding-top: 28px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sm,
  .sm::before,
  .sm-l,
  .caixa,
  .aro,
  .sp,
  .sp.on {
    transition: none !important;
  }
}
</style>
