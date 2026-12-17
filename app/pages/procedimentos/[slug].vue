<script setup lang="ts">
import { servicosPadrao } from '~/data/padrao'
import { conteudoProcedimentos, passosDaSessao } from '~/data/procedimentos'

const rota = useRoute()
const servicos = useServicosStore()
const indice = servicos.itens.findIndex((s) => s.slug === rota.params.slug)
const servico = servicos.itens[indice]

if (!servico) {
  // Sem a lista da API não dá para dizer que o procedimento não existe.
  throw createError(servicos.carregado
    ? { status: 404, statusText: 'Procedimento não encontrado', fatal: true }
    : { status: 503, statusText: 'Service Unavailable', fatal: true })
}

// O texto do design vale enquanto ninguém editou o procedimento no painel.
const original = servicosPadrao.find((s) => s.slug === servico.slug)
const conteudo = original?.titulo === servico.titulo && original.descricao === servico.descricao ? conteudoProcedimentos[servico.slug] : undefined
const outros = computed(() => servicos.itens.filter((s) => s.slug !== servico?.slug))
const dois = (n: number) => String(n).padStart(2, '0')

useSeo(servico.titulo, servico.descricao)
</script>

<template>
  <div v-if="servico">
    <section class="abre tx-mar">
      <div class="txt">
        <NuxtLink to="/procedimentos" class="link-linha volta">Procedimentos</NuxtLink>
        <h1 :class="{ it: indice % 2 }">{{ servico.titulo }}</h1>
        <h2>O que é</h2>
        <p>{{ conteudo?.oQueE || servico.descricao }}</p>
        <template v-if="conteudo?.paraQuem">
          <h2>Para quem serve</h2>
          <p>{{ conteudo.paraQuem }}</p>
        </template>
        <div class="acoes">
          <SiteAcao rotulo="Orçamento pelo WhatsApp" :mensagem="servico.mensagem_whatsapp" tom="preta" media />
          <Botao para="/perguntas-frequentes" class="pilula pilula--linha pilula--media">Perguntas frequentes</Botao>
        </div>
      </div>
      <SiteFoto
        class="img"
        :src="servico.foto_url"
        :posicao="servico.foto_posicao"
        :ilustrativa="imagemDoProcedimento(servico.slug)"
        :alt="servico.foto_alt || servico.titulo"
        prioridade
        sizes="300px md:460px"
      />
    </section>

    <section class="sessao tx-s">
      <h2>Como é <i>a sessão</i></h2>
      <ol>
        <li v-for="(p, i) in passosDaSessao" :key="i">
          <span class="serifa" aria-hidden="true">{{ dois(i + 1) }}</span>
          <span>{{ p }}</span>
        </li>
      </ol>
    </section>

    <section class="depois tx-w">
      <p class="nota">Informações gerais, a confirmar com a clínica. Não substituem avaliação profissional. Os resultados variam de pessoa para pessoa.</p>
      <template v-if="outros.length">
        <h2>Nossos outros <i>procedimentos</i></h2>
        <ul class="outros">
          <li v-for="o in outros" :key="o.slug">
            <NuxtLink :to="`/procedimentos/${o.slug}`" class="serifa">{{ o.titulo }}</NuxtLink>
          </li>
        </ul>
      </template>
    </section>
  </div>
</template>

<style scoped>
.abre { display: grid; grid-template-columns: minmax(0, 1fr); gap: 34px; padding: 28px var(--lado) 84px; }
.txt { min-width: 0; }
.volta { font-size: 15px; }
h1 { margin-top: 14px !important; font-size: clamp(34px, 11.8vw, 60px); line-height: 1.04; letter-spacing: -0.015em; color: #a7075d; }
h1.it { font-style: italic; }
.txt h2 { margin: 26px 0 10px; font-size: 28px; }
.txt p { max-width: 520px; font-size: 17px; line-height: 1.65; }
.acoes { display: flex; flex-wrap: wrap; gap: 10px; padding-top: 28px; }
.img { width: min(290px, 100%); height: 370px; border-radius: 999px 999px 0 0; justify-self: center; }

.sessao { padding: 86px var(--lado) 80px; }
.sessao h2 { margin-bottom: 26px; font-size: clamp(38px, 11.8vw, 46px); line-height: 1; }
ol { list-style: none; margin: 0; padding: 0; }
li { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 12px; align-items: baseline; padding: 18px 0; border-top: 1px solid rgba(255, 255, 255, 0.4); font-size: 16px; line-height: 1.6; }
li .serifa { font-style: italic; font-size: 28px; line-height: 1.2; }

.depois { padding: 84px var(--lado) 56px; display: flex; flex-direction: column; gap: 22px; align-items: flex-start; }
.depois .nota { max-width: 680px; }
.depois h2 { margin-top: 18px; font-size: clamp(34px, 10vw, 46px); line-height: 1.05; }
.depois h2 i { color: #a7075d; }
.outros { list-style: none; margin: 0; padding: 0; align-self: stretch; display: grid; grid-template-columns: minmax(0, 1fr); border-bottom: 1px solid #030203; }
.outros li { display: block; padding: 0; border-top: 1px solid #030203; }
.outros a { display: flex; align-items: center; min-height: 68px; padding: 12px 8px; font-style: italic; font-size: clamp(23px, 6.6vw, 30px); line-height: 1.12; color: inherit; text-decoration: none; overflow-wrap: anywhere; transition: color .5s cubic-bezier(.6,0,.2,1), background-color .5s cubic-bezier(.6,0,.2,1); }
.outros a:focus-visible { color: #a7075d; }
@media (hover: hover) { .outros a:hover { color: #a7075d; background-color: rgba(241, 138, 172, 0.16); } }

@media (min-width: 1000px) {
  .abre { grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 70px; align-items: center; padding: 80px var(--lado) 150px; }
  h1 { font-size: calc(92 * var(--u)); }
  .txt h2 { margin: 36px 0 10px; font-size: 36px; }
  .txt p { font-size: 19px; }
  .acoes { padding-top: 38px; }
  .img { width: min(460px, 100%); height: calc(560 * var(--u)); justify-self: end; }
  .sessao { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 80px; align-items: start; padding: 156px var(--lado) 150px; }
  .sessao h2 { margin-bottom: 0; font-size: calc(92 * var(--u)); }
  li { grid-template-columns: 70px minmax(0, 1fr); padding: 24px 0; font-size: 19px; }
  li .serifa { font-size: 40px; }
  .depois { padding: 150px var(--lado) 100px; }
  .depois h2 { font-size: calc(72 * var(--u)); }
  .outros { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 40px; border-bottom: 0; }
  .outros li { border-top: 0; border-bottom: 1px solid #030203; }
  .outros a { min-height: 84px; font-size: 34px; padding: 14px 12px; }
}
</style>
