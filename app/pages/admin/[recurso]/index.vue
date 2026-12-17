<script setup lang="ts">
import { RECURSOS } from '~/utils/admin-recursos'

definePageMeta({
  layout: 'admin',
  middleware: 'admin',
  key: (rota) => rota.path,
  validate: (rota) => Object.hasOwn(RECURSOS, String(rota.params.recurso)),
})

const rota = useRoute()
const slug = String(rota.params.recurso)
const recurso = RECURSOS[slug]!
const { chamar } = useApiAdmin()
const aviso = useAviso()

useHead({ title: `Clínica Arte Estética | ${recurso.titulo}` })

type Linha = Record<string, unknown>

const linhas = ref<Linha[]>([])
const carregando = ref(true)
const busca = ref('')
const escolhidos = ref<Record<string, string>>({})

const o = recurso.genero
const novo = `Nov${o} ${recurso.singular}`
const vazio = `Nenhum${o === 'a' ? 'a' : ''} ${recurso.singular} encontrad${o}`

const temColuna = (campo: string) => recurso.colunas.some((coluna) => coluna.campo === campo)

const filtros = computed(() => {
  const lista = []

  if (temColuna('ativo')) {
    lista.push({
      campo: 'ativo',
      rotulo: 'Filtrar por exibição no site',
      todos: 'No site ou não',
      opcoes: [{ valor: 'true', rotulo: 'No site' }, { valor: 'false', rotulo: 'Fora do site' }],
    })
  }
  if (temColuna('categoria_nome')) {
    const nomes = [...new Set(linhas.value.map((linha) => String(linha.categoria_nome ?? '')).filter(Boolean))].sort()
    lista.push({
      campo: 'categoria_nome',
      ...(recurso.filtroCategoria ?? { rotulo: 'Filtrar por ambiente', todos: 'Todos os ambientes' }),
      opcoes: nomes.map((nome) => ({ valor: nome, rotulo: nome })),
    })
  }

  return lista
})

// Sem acento e sem maiúscula: "area" acha "Área".
const simples = (texto: unknown) => String(texto ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

const visiveis = computed(() => {
  const termo = simples(busca.value.trim())

  return linhas.value.filter((linha) => {
    if (termo && !recurso.colunas.some((coluna) => !coluna.tipo && simples(linha[coluna.campo]).includes(termo))) return false

    return Object.entries(escolhidos.value).every(([campo, valor]) => {
      if (!valor) return true

      return campo === 'ativo' ? Boolean(linha.ativo) === (valor === 'true') : linha[campo] === valor
    })
  })
})

const filtrando = computed(() => !!busca.value.trim() || Object.values(escolhidos.value).some(Boolean))

function limpar() {
  busca.value = ''
  escolhidos.value = {}
}

async function carregar() {
  try {
    linhas.value = (await chamar<{ data: Linha[] }>(`/${slug}`)).data
  } catch (e) {
    aviso.erro(mensagemDeErro(e))
  } finally {
    carregando.value = false
  }
}

async function excluir(linha: Linha) {
  if (!(await aviso.confirmar('Tem certeza?', `Deseja excluir ${o} ${recurso.singular} "${linha[recurso.nome]}"?`))) return

  try {
    await chamar(`/${slug}/${linha.id}`, { method: 'DELETE' })
    aviso.sucesso(`Excluíd${o}.`)
    await carregar()
  } catch (e) {
    aviso.erro(mensagemDeErro(e))
  }
}

onMounted(carregar)
</script>

<template>
  <div>
    <AdminCabecalho :titulo="recurso.titulo" />

    <section class="painel-cartao">
      <div class="barra">
        <AdminBusca v-model="busca" />
        <NuxtLink :to="`/admin/${slug}/novo`" class="painel-botao">
          <i class="bi bi-plus-lg" aria-hidden="true" /> {{ novo }}
        </NuxtLink>
      </div>

      <AdminFiltros v-if="filtros.length" v-model="escolhidos" :filtros="filtros" />

      <AdminCarregando v-if="carregando" />
      <AdminTabela
        v-else
        :colunas="recurso.colunas"
        :linhas="visiveis"
        :base="`/admin/${slug}`"
        :campo-nome="recurso.nome"
        :vazio="vazio"
        :filtrando="filtrando"
        @limpar="limpar"
        @excluir="excluir"
      />
    </section>
  </div>
</template>

<style scoped>
.barra {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}

@media (min-width: 768px) {
  .barra {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
