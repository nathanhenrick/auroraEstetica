<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Clínica Aurora Estética | Início' })

type Dados = Record<string, unknown>

const { chamar } = useApiAdmin()
const resumo = ref<Record<string, number>>({})
const faltas = ref<{ texto: string; para: string }[]>([])
const carregando = ref(true)
const erro = ref('')

const ATALHOS = [
  { titulo: 'Textos e fotos', texto: 'Página inicial, Sobre e as fotos do site.', para: '/admin/textos' },
  { titulo: 'Procedimentos', texto: 'O que a clínica faz, com foto e descrição.', para: '/admin/servicos', chave: 'servicos' },
  { titulo: 'Perguntas', texto: 'As dúvidas que aparecem em Perguntas frequentes.', para: '/admin/perguntas', chave: 'perguntas' },
  { titulo: 'Dados da clínica', texto: 'WhatsApp, endereço, horário e Instagram.', para: '/admin/empresa' },
  { titulo: 'Usuários', texto: 'Quem pode entrar neste painel.', para: '/admin/usuarios', chave: 'usuarios' },
]

const FOTOS = [
  'hero_foto', 'atendimento_foto', 'venha_foto', 'sobre_foto', 'quem_somos_foto',
  'instagram_foto_1', 'instagram_foto_2', 'instagram_foto_3', 'instagram_foto_4', 'instagram_foto_5',
]

onMounted(async () => {
  try {
    const [r, textos, empresa, servicos] = await Promise.all([
      chamar<{ data: Record<string, number> }>('/resumo'),
      chamar<{ data: Dados }>('/textos'),
      chamar<{ data: Dados }>('/empresa'),
      chamar<{ data: Dados[] }>('/servicos'),
    ])
    resumo.value = r.data

    const lista: { texto: string; para: string }[] = []
    const fotos = FOTOS.filter((f) => !textos.data[`${f}_url`]).length
    if (fotos) lista.push({ texto: fotos === 1 ? '1 foto do site ainda é ilustrativa' : `${fotos} fotos do site ainda são ilustrativas`, para: '/admin/textos' })
    const semFoto = servicos.data.filter((s) => !s.foto_url).length
    if (semFoto) lista.push({ texto: semFoto === 1 ? '1 procedimento está sem foto' : `${semFoto} procedimentos estão sem foto`, para: '/admin/servicos' })
    const campos = { whatsapp: 'WhatsApp', cnpj: 'CNPJ', email: 'E-mail', endereco: 'Endereço', horario_atendimento: 'Horário de atendimento' }
    for (const [campo, rotulo] of Object.entries(campos)) {
      if (!empresa.data[campo]) lista.push({ texto: `${rotulo} não preenchido`, para: '/admin/empresa' })
    }
    faltas.value = lista
  } catch (e) {
    erro.value = mensagemDeErro(e)
  } finally {
    carregando.value = false
  }
})
</script>

<template>
  <div class="inicio">
    <header class="topo">
      <h1>Visão <i>geral</i></h1>
      <NuxtLink to="/" class="painel-botao">Ver o site</NuxtLink>
    </header>

    <AdminCarregando v-if="carregando" />
    <p v-else-if="erro" role="alert">{{ erro }}</p>
    <template v-else>
      <nav class="atalhos" aria-label="Partes do site">
        <NuxtLink v-for="a in ATALHOS" :key="a.para" :to="a.para" class="atalho">
          <span class="titulo">{{ a.titulo }}</span>
          <span class="texto">{{ a.texto }}</span>
          <span v-if="a.chave" class="numero">{{ resumo[a.chave] ?? 0 }}</span>
        </NuxtLink>
      </nav>

      <section class="faltas">
        <img src="/design/ramo-claro.svg" alt="">
        <h2>Falta <i>colocar</i></h2>
        <ul v-if="faltas.length">
          <li v-for="f in faltas" :key="f.texto">
            <NuxtLink :to="f.para">{{ f.texto }}</NuxtLink>
          </li>
        </ul>
        <p v-else>Está tudo preenchido.</p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.inicio {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 1240px;
  margin: 0 auto;
}

h1,
h2,
.titulo,
.numero {
  font-family: 'Bodoni Moda', serif;
  font-weight: 500;
}

i {
  color: #5e07a7;
}

.topo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

h1 {
  font-size: clamp(36px, 4vw, 48px);
  line-height: 1;
}

.atalhos {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

.atalho {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 4px 12px;
  align-content: start;
  padding: 16px 20px;
  border: 1px solid #e3d6ec;
  border-radius: 26px;
  background: #fff;
  color: #020203;
  text-decoration: none;
  transition:
    background-color 0.5s var(--curva),
    border-color 0.5s var(--curva),
    color 0.5s var(--curva);
}

.titulo {
  grid-column: 1;
  font-size: 22px;
  line-height: 1.1;
}

.texto {
  grid-column: 1;
  font-size: 13px;
  line-height: 1.4;
}

.numero {
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  color: #5e07a7;
  font-size: 40px;
  font-style: italic;
  line-height: 1;
  transition: color 0.5s var(--curva);
}

.faltas {
  position: relative;
  overflow: hidden;
  padding: 20px 24px;
  border-radius: 26px;
  background: #5e07a7 url('/design/grao-escuro.svg');
  color: #fff;
}

.faltas img {
  display: none;
}

h2 {
  font-size: 28px;
  line-height: 1.05;
  margin-bottom: 8px;
}

h2 i {
  color: #ebc7f8;
}

ul {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}

li a {
  display: flex;
  align-items: center;
  min-height: 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
  text-decoration: none;
  transition:
    color 0.5s var(--curva),
    border-color 0.5s var(--curva);
}

@media (hover: hover) {
  .atalho:hover {
    background: #020203;
    border-color: #020203;
    color: #fff;
  }

  .atalho:hover .numero {
    color: #d88af1;
  }

  li a:hover {
    color: #ebc7f8;
    border-color: #fff;
  }
}

@media (min-width: 700px) {
  .atalhos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: calc(100% - 230px);
  }

  .faltas img {
    display: block;
    position: absolute;
    right: 8px;
    bottom: 0;
    width: 210px;
    rotate: -14deg;
  }
}

@media (min-width: 1360px) {
  .atalhos {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
