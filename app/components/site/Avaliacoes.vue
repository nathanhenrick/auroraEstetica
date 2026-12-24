<script setup lang="ts">
/**
 * Avaliações de 5 estrelas da ficha da clínica no Google. A API devolve lista vazia enquanto as
 * credenciais não existirem (ver AvaliacoesGoogleService na API), e aí a seção não aparece.
 */
interface Avaliacao {
  autor: string | null
  texto: string | null
  data: string | null
}

const { mapa } = useContato()
const { data } = await useAsyncData('avaliacoes-google', () => apiPublica<Avaliacao[]>('/avaliacoes-google').catch(() => []), {
  default: () => [],
})
const lista = computed(() => data.value.filter((a) => a.autor && a.texto).slice(0, 6))
</script>

<template>
  <section v-if="lista.length" class="avaliacoes tx-mar" aria-labelledby="avaliacoes-titulo">
    <div class="titulo">
      <h2 id="avaliacoes-titulo">Quem veio, <i>conta</i></h2>
      <Botao v-if="mapa" :href="mapa" class="pilula pilula--linha pilula--media">Ver no Google</Botao>
    </div>
    <ul>
      <li v-for="(a, i) in lista" :key="i" class="item">
        <span class="estrelas" role="img" aria-label="5 estrelas">★★★★★</span>
        <blockquote>{{ a.texto }}</blockquote>
        <span class="autor serifa">{{ a.autor }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.avaliacoes {
  padding: 64px var(--lado);
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.titulo {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
}

h2 {
  font-size: clamp(34px, 9vw, 64px);
  line-height: 1.05;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.item {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 28px;
  border-radius: 32px;
  background: #fff;
  color: #020203;
}

.estrelas {
  color: #5e07a7;
  letter-spacing: 0.14em;
}

blockquote {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.autor {
  margin-top: auto;
  font-size: 22px;
  font-style: italic;
  color: #5e07a7;
}

@media (min-width: 800px) {
  ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1200px) {
  ul {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
