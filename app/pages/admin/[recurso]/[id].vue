<script setup lang="ts">
import { RECURSOS } from '~/utils/admin-recursos'
import type { CampoFormulario, Valores } from '~/utils/formulario'

definePageMeta({
  layout: 'admin',
  middleware: 'admin',
  key: (rota) => rota.path,
  validate: (rota) => Object.hasOwn(RECURSOS, String(rota.params.recurso)) && /^(novo|\d+)$/.test(String(rota.params.id)),
})

const rota = useRoute()
const slug = String(rota.params.recurso)
const id = String(rota.params.id)
const criando = id === 'novo'
const recurso = RECURSOS[slug]!
const titulo = `${criando ? `Nov${recurso.genero}` : 'Editar'} ${recurso.singular}`
const { chamar } = useApiAdmin()
const aviso = useAviso()

useHead({ title: `Clínica Aurora Estética | ${titulo}` })

const campos = ref<CampoFormulario[]>(recurso.campos)
const valores = ref<Valores>(valoresIniciais(recurso.campos))
const registro = ref<Valores>()
const erros = ref<Record<string, string>>({})
const carregado = ref(false)
const salvando = ref(false)

async function opcoes(campo: CampoFormulario): Promise<CampoFormulario> {
  if (!campo.opcoesDe) return campo
  const { data } = await chamar<{ data: { id: number; nome: string }[] }>(campo.opcoesDe)

  return { ...campo, opcoes: data.map((item) => ({ valor: item.id, rotulo: item.nome })) }
}

onMounted(async () => {
  try {
    campos.value = await Promise.all(recurso.campos.map(opcoes))
    if (!criando) {
      registro.value = (await chamar<{ data: Valores }>(`/${slug}/${id}`)).data
      valores.value = valoresIniciais(recurso.campos, registro.value)
    }
    carregado.value = true
  } catch (e) {
    aviso.erro(mensagemDeErro(e))
  }
})

async function salvar() {
  salvando.value = true
  erros.value = {}
  try {
    await chamar(criando ? `/${slug}` : `/${slug}/${id}`, montarEnvio(recurso.campos, valores.value, !criando))
    useServicosStore().carregado = false
    useGaleriaStore().carregada = false
    usePerguntasStore().carregado = false
    usePostsStore().carregado = false
    aviso.sucesso('Salvo.')
    await navigateTo(`/admin/${slug}`)
  } catch (e) {
    erros.value = errosPorCampo(e)
    aviso.erro(mensagemDeErro(e))
  } finally {
    salvando.value = false
  }
}
</script>

<template>
  <AdminFormulario
    v-model="valores"
    :titulo="titulo"
    :campos="campos"
    :erros="erros"
    :salvando="salvando"
    :carregando="!carregado"
    :criando="criando"
    :registro="registro"
    :voltar="`/admin/${slug}`"
    :texto-salvar="criando ? `Salvar ${recurso.singular}` : undefined"
    @salvar="salvar"
  />
</template>
