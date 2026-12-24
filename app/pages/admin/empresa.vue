<script setup lang="ts">
import { CAMPOS_EMPRESA } from '~/utils/admin-recursos'
import type { Valores } from '~/utils/formulario'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Clínica Aurora Estética | Dados da clínica' })

const { chamar } = useApiAdmin()
const aviso = useAviso()
const valores = ref<Valores>(valoresIniciais(CAMPOS_EMPRESA))
const erros = ref<Record<string, string>>({})
const carregado = ref(false)
const salvando = ref(false)

onMounted(async () => {
  try {
    const { data } = await chamar<{ data: Valores }>('/empresa')
    valores.value = valoresIniciais(CAMPOS_EMPRESA, data)
    carregado.value = true
  } catch (e) {
    aviso.erro(mensagemDeErro(e))
  }
})

async function salvar() {
  salvando.value = true
  erros.value = {}
  try {
    await chamar('/empresa', montarEnvio(CAMPOS_EMPRESA, valores.value, true))
    // O site volta a buscar os dados na próxima visita.
    useEmpresaStore().carregada = false
    aviso.sucesso('Dados da clínica salvos.')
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
    titulo="Dados da clínica"
    :campos="CAMPOS_EMPRESA"
    :erros="erros"
    :salvando="salvando"
    :carregando="!carregado"
    @salvar="salvar"
  />
</template>
