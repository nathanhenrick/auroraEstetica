<script setup lang="ts">
const POR_VEZ = 8
const servicos = useServicosStore()
const textos = useTextosStore()
const modo = computed(() => textos.dados.procedimentos_scroll || 'alternado')
// Lugar de cada item num caminho que só anda para a direita ou para baixo (alternando) ou só para a direita.
// Descendo a página nada vai para a esquerda; subindo, o caminho é refeito ao contrário, como quem volta.
const ponto = (i: number) => (modo.value === 'direita' ? [i, 0] : [Math.ceil(i / 2), Math.floor(i / 2)])
const lugar = (i: number) => {
  const [x, y] = ponto(i)
  const [ax, ay] = ponto(ativo.value)
  return { '--x': `${(x! - ax!) * 100}%`, '--y': `${(y! - ay!) * 100}%` }
}
const mostrando = ref(POR_VEZ)
const itens = computed(() => servicos.itens.slice(0, mostrando.value))
const total = computed(() => servicos.itens.length)
const dois = (n: number) => String(n).padStart(2, '0')
const materias = computed(() =>
  total.value === 8 ? 'Oito matérias, uma por procedimento.' : 'Uma matéria por procedimento.',
)

const lista = ref<HTMLElement | null>(null)
async function verMais() {
  const primeiroNovo = mostrando.value
  mostrando.value += POR_VEZ
  await nextTick()
  // O foco vai para o primeiro procedimento novo: o botão pode ter sumido.
  lista.value?.querySelectorAll<HTMLElement>('article')[primeiroNovo]?.querySelector<HTMLElement>('a')?.focus()
}

// No computador, os procedimentos passam enquanto a página rola: um vem da direita, o seguinte de baixo.
// A mesma condição está no CSS e em plugins/animacoes.client.ts.
const DE_LADO = '(min-width: 1000px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const TOPO = 60
const ativo = ref(0)
const alturaDoPasso = () => window.innerHeight - TOPO
const inicioDaLista = () => (lista.value ? lista.value.getBoundingClientRect().top + window.scrollY - TOPO : 0)
function marcarAtivo() {
  if (!lista.value || modo.value === 'normal' || !window.matchMedia(DE_LADO).matches) return
  const passo = Math.round((window.scrollY - inicioDaLista()) / alturaDoPasso())
  ativo.value = Math.min(Math.max(passo, 0), Math.max(itens.value.length - 1, 0))
}
// Foco do teclado num item que está fora da tela traz o item.
function aoFocar(i: number) {
  if (i === ativo.value || modo.value === 'normal' || !window.matchMedia(DE_LADO).matches) return
  window.scrollTo({ top: Math.round(inicioDaLista() + i * alturaDoPasso()), behavior: 'instant' })
  marcarAtivo()
}

onMounted(() => {
  window.addEventListener('scroll', marcarAtivo, { passive: true })
  window.addEventListener('resize', marcarAtivo)
  marcarAtivo()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', marcarAtivo)
  window.removeEventListener('resize', marcarAtivo)
})

useSeo('Procedimentos', 'Harmonização facial e procedimentos estéticos em Umuarama. A indicação de cada procedimento é feita em avaliação.')
</script>

<template>
  <div>
    <section class="capa tx-m desenha-faixa">
      <div class="anel desenha-traco" aria-hidden="true" />
      <h1>Procedi<i>mentos</i></h1>
      <div class="intro">
        <p>{{ materias }} Escolha o seu e fale com a clínica: a indicação é feita em avaliação.</p>
        <img src="/design/ramo-claro.svg" alt="" width="230" height="136">
      </div>
    </section>

    <div class="corpo tx-w">
      <SemResultado v-if="!total" class="vazio" titulo="Nenhum procedimento por aqui ainda" texto="Fale com a clínica para saber o que ela atende." />
      <div ref="lista" class="lista" :class="{ 'de-lado': modo !== 'normal' }" :style="{ '--n': itens.length }">
        <div class="trilho-lado">
        <article
          v-for="(s, i) in itens"
          :key="s.slug"
          :data-de-lado="modo !== 'normal' ? '' : undefined"
          :class="`m m${i % 8}`"
          :style="lugar(i)"
          @focusin="aoFocar(i)"
        >
          <SiteFoto
            class="img"
            :src="s.foto_url"
            :posicao="s.foto_posicao"
            :ilustrativa="imagemDoProcedimento(s.slug)"
            :alt="s.foto_alt || s.titulo"
            :prioridade="i === 0"
            sizes="300px md:540px"
          />
          <div class="txt">
            <h2 :class="{ it: i % 2 }"><span class="etiqueta">{{ s.titulo }}</span></h2>
            <p>{{ s.descricao }}</p>
            <div class="acoes">
              <SiteAcao rotulo="Orçamento pelo WhatsApp" :mensagem="s.mensagem_whatsapp" tom="preta" media />
              <Botao :para="`/procedimentos/${s.slug}`" class="pilula pilula--linha pilula--media">
                Saiba mais<span class="so-leitor">&nbsp;sobre {{ s.titulo }}</span>
              </Botao>
            </div>
          </div>
        </article>
        </div>
      </div>
      <div v-if="total > POR_VEZ" class="mais">
        <p aria-live="polite">Mostrando {{ dois(itens.length) }} de {{ dois(total) }} procedimentos</p>
        <button v-if="itens.length < total" type="button" @click="verMais">Ver mais procedimentos</button>
      </div>
      <p class="nota aviso">Texto ilustrativo, a confirmar com a clínica. A indicação de cada procedimento é feita em avaliação.</p>
    </div>

    <section class="chamada tx-d tx-topo">
      <h2>Não sabe qual procurar? <i>Pergunte.</i></h2>
      <SiteAcao rotulo="Falar no WhatsApp" />
    </section>
  </div>
</template>

<style scoped>
.capa { position: relative; overflow: hidden; padding: 48px var(--lado); }
.anel { position: absolute; right: -160px; top: -160px; width: 380px; height: 380px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.55); pointer-events: none; }
h1 { position: relative; font-size: min(12.4vw, 110px); line-height: 1.02; white-space: nowrap; }
.intro { position: relative; padding-top: 24px; }
.intro p { max-width: 520px; font-size: 17px; line-height: 1.6; }
.intro img { display: none; }

.corpo { padding: 14px 0 82px; }
.vazio { margin: 32px var(--lado); }
.m { display: flex; flex-direction: column; padding: 38px var(--lado) 14px; }
.img { width: min(282px, 84%); height: 340px; align-self: flex-start; }
.m:nth-child(even) .img { align-self: flex-end; }
.m0 .img, .m4 .img { border-radius: 999px 999px 0 0; }
.m1 .img, .m5 .img { border-radius: 999px; }
.m2 .img, .m6 .img { border-radius: 0 0 999px 999px; }
.m3 .img, .m7 .img { border-radius: 999px 0; }
.txt { position: relative; z-index: 1; min-width: 0; }
.conta { display: none; }
.txt h2 { font-size: clamp(30px, 11vw, 43px); line-height: 1.22; color: #a7075d; }
.txt h2 { position: relative; margin-top: -30px; }
h2.it { font-style: italic; }
.etiqueta { background: #fff url('/design/grao-claro.svg'); -webkit-box-decoration-break: clone; box-decoration-break: clone; border-radius: 0 22px 0 0; padding: 0 8px 0 0; }
.txt p { margin: 12px 0 18px; font-size: 16px; line-height: 1.55; }
.acoes { display: flex; flex-wrap: wrap; gap: 10px; }

.mais { display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; padding: 34px var(--lado) 40px; }
.mais p { font-size: 15px; font-weight: 700; }
.mais button { min-height: 52px; padding: 0 34px; border-radius: 999px; background: #fff; color: #a7075d; border: 1px solid #a7075d; font-size: 15px; font-weight: 700; cursor: pointer; }
.aviso { margin: 32px var(--lado) 0 !important; }

@media (min-width: 1000px) {
  .capa { padding: 70px var(--lado) 76px; }
  .anel { right: -210px; top: -330px; width: 720px; height: 720px; }
  h1 { font-size: calc(176 * var(--u)); line-height: 0.9; letter-spacing: -0.02em; }
  .intro { display: flex; justify-content: space-between; align-items: center; padding-top: 34px; }
  .intro p { font-size: 19px; }
  .intro img { display: block; width: 230px; height: auto; }

  .corpo { padding: 30px 0 176px; }
  .m { flex-direction: row; align-items: flex-start; padding: calc(70 * var(--u)) 0 calc(50 * var(--u)); }
  .m:nth-child(even) { flex-direction: row-reverse; }
  .img, .m:nth-child(even) .img { flex: none; align-self: flex-start; width: calc(var(--w) * var(--u)); height: calc(var(--h) * var(--u)); }
  .m:nth-child(odd) .img { margin-left: calc(var(--fora) * var(--u)); }
  .m:nth-child(even) .img { margin-right: calc(var(--fora) * var(--u)); }
  .m0 { --w: 470; --h: 580; --fora: 130; --cima: 100; }
  .m1 { --w: 400; --h: 500; --fora: 64; --cima: 150; }
  .m2 { --w: 540; --h: 520; --fora: 64; --cima: 200; }
  .m3 { --w: 420; --h: 540; --fora: 130; --cima: 100; }
  .m4 { --w: 500; --h: 580; --fora: 64; --cima: 150; }
  .m5 { --w: 440; --h: 500; --fora: 64; --cima: 200; }
  .m6 { --w: 390; --h: 520; --fora: 130; --cima: 100; }
  .m7 { --w: 520; --h: 540; --fora: 64; --cima: 150; }
  .txt { flex: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 20px; padding-top: calc(var(--cima) * var(--u)); }
  .m:nth-child(odd) .txt { margin-left: -40px; padding-right: 56px; }
  .m:nth-child(even) .txt { margin-right: -40px; padding-left: 56px; }
  .conta { display: block; font-size: 15px; font-weight: 700; }
  .m:nth-child(odd) .conta, .m:nth-child(odd) .txt p, .m:nth-child(odd) .acoes { padding-left: 76px !important; }
  .m:nth-child(even) .txt p, .m:nth-child(even) .acoes { padding-left: 14px !important; }
  .txt h2 { font-size: calc(80 * var(--u)); line-height: 1.25; letter-spacing: -0.01em; }
  .txt h2 { margin-top: 0; }
  .etiqueta { padding: 0 14px; border-radius: 30px 0; }
  h2.it .etiqueta { border-radius: 0 30px; }
  .txt p { margin: 0; max-width: 460px; font-size: 19px; line-height: 1.6; }
  .aviso { margin: 40px var(--lado) 0 !important; }
}

@media (min-width: 1000px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .lista.de-lado { --alto: calc(100vh - 60px); height: calc(var(--n) * var(--alto)); }
  .de-lado .trilho-lado { position: sticky; top: 60px; height: var(--alto); overflow: clip; }
  .de-lado .m { position: absolute; inset: 0; padding: 0; align-items: center; transform: translate(var(--x), var(--y)); transition: transform 0.7s cubic-bezier(0.6, 0, 0.2, 1); }
  .de-lado .img, .de-lado .m:nth-child(even) .img { align-self: center; height: min(calc(var(--h) * var(--u)), calc(var(--alto) - 80px)); }
  .de-lado .txt { padding-top: 0; }
}
</style>

