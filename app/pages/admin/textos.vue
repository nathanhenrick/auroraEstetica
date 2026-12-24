<script setup lang="ts">
import { CAMPOS_TEXTOS } from '~/utils/admin-recursos'
import type { Valores } from '~/utils/formulario'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Clínica Aurora Estética | Textos do site' })

const { chamar } = useApiAdmin()
const aviso = useAviso()
const valores = ref<Valores>(valoresIniciais(CAMPOS_TEXTOS))
const registro = ref<Valores>()
const erros = ref<Record<string, string>>({})
const carregado = ref(false)
const salvando = ref(false)

function preencher(data: Valores) {
  registro.value = data
  valores.value = valoresIniciais(CAMPOS_TEXTOS, data)
}

onMounted(async () => {
  try {
    preencher((await chamar<{ data: Valores }>('/textos')).data)
    carregado.value = true
  } catch (e) {
    aviso.erro(mensagemDeErro(e))
  }
})

async function salvar() {
  salvando.value = true
  erros.value = {}
  try {
    const { data } = await chamar<{ data: Valores }>('/textos', montarEnvio(CAMPOS_TEXTOS, valores.value, true))
    preencher(data)
    // O site volta a buscar os textos na próxima visita.
    useTextosStore().carregado = false
    aviso.sucesso('Textos salvos.')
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
    titulo="Textos do site"
    :campos="CAMPOS_TEXTOS"
    :erros="erros"
    :salvando="salvando"
    :carregando="!carregado"
    :registro="registro"
    @salvar="salvar"
  />
</template>
