<script setup lang="ts">
const { endereco, mapa, horarios } = useContato()
const textos = useTextosStore()
</script>

<template>
  <section class="venha tx-s tx-topo">
    <h2>Venha até <i>a clínica</i></h2>
    <div class="dados">
      <p v-if="endereco.length"><template v-for="(l, i) in endereco" :key="i"><br v-if="i">{{ l }}</template></p>
      <Botao v-if="mapa" :href="mapa" class="pilula pilula--branca">Abrir no Google Maps</Botao>
      <dl v-if="horarios.length">
        <div v-for="(h, i) in horarios" :key="i">
          <dt>{{ h.dia || 'Horário de atendimento' }}</dt>
          <dd class="serifa">{{ h.valor }}</dd>
        </div>
      </dl>
    </div>
    <SiteFoto class="img" :src="textos.dados.venha_foto_url" ilustrativa="/design/ambiente.jpg" alt="ambiente da clínica" sizes="100vw lg:700px" />
  </section>
</template>

<style scoped>
.venha {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 26px;
  padding: 90px var(--lado) 56px;
}

h2 {
  font-size: clamp(48px, 14.8vw, 76px);
  line-height: 1;
}

.dados {
  display: flex;
  flex-direction: column;
  gap: 26px;
  align-items: flex-start;
  min-width: 0;
}

.dados p {
  font-size: 17px;
  line-height: 1.6;
}

dl {
  margin: 0;
  align-self: stretch;
}

dl > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.35);
}

dt {
  font-size: 13px;
  font-weight: 600;
}

dd {
  margin: 0;
  font-size: 25px;
}

.img {
  height: 280px;
  border-radius: 999px;
}

@media (min-width: 1000px) {
  .venha {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    column-gap: 80px;
    row-gap: 34px;
    align-items: start;
    padding: 156px var(--lado) 100px;
  }

  h2 {
    font-size: calc(132 * var(--u));
    line-height: 0.96;
  }

  .img {
    height: 300px;
    grid-column: 1;
    grid-row: 2;
  }

  .dados {
    grid-column: 2;
    grid-row: 1 / span 2;
    align-self: center;
    gap: 28px;
  }

  .dados p {
    font-size: 19px;
  }

  dt {
    font-size: 14px;
  }

  dd {
    font-size: 26px;
  }
}
</style>
