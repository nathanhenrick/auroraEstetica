<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Clínica Aurora Estética | Integrações' })

interface Resumo {
  usuarios: number
  sessoes: number
  visualizacoes: number
  total_leads: number
  paginas: { nome: string; total: number }[]
  origens: { nome: string; total: number }[]
}
interface Dados {
  google_analytics_id: string | null
  avaliacoes: boolean
  instagram: boolean
  analytics: { status: 'ok' | 'nao_configurado' | 'erro'; dados?: Resumo }
}

const { chamar } = useApiAdmin()
const aviso = useAviso()
const dados = ref<Dados>()
const id = ref('')
const erro = ref('')
const salvando = ref(false)

onMounted(async () => {
  try {
    dados.value = (await chamar<{ data: Dados }>('/integracoes')).data
    id.value = dados.value.google_analytics_id ?? ''
  } catch (e) {
    erro.value = mensagemDeErro(e)
  }
})

async function salvar() {
  salvando.value = true
  try {
    const { data } = await chamar<{ data: { google_analytics_id: string | null } }>('/integracoes', {
      method: 'PUT',
      body: { google_analytics_id: id.value.trim() || null },
    })
    dados.value!.google_analytics_id = data.google_analytics_id
    id.value = data.google_analytics_id ?? ''
    useEmpresaStore().carregada = false
    aviso.sucesso(id.value ? 'ID do Analytics salvo.' : 'Analytics desligado.')
  } catch (e) {
    aviso.erro(errosPorCampo(e).google_analytics_id ?? mensagemDeErro(e))
  } finally {
    salvando.value = false
  }
}

const resumo = computed(() => dados.value?.analytics.dados)
const numero = (n: number) => n.toLocaleString('pt-BR')
</script>

<template>
  <div class="integracoes">
    <AdminCabecalho titulo="Integrações" />
    <p v-if="erro" role="alert">{{ erro }}</p>
    <AdminCarregando v-else-if="!dados" />
    <template v-else>
      <section class="painel-cartao">
        <div class="cima">
          <h2>Google <i>Analytics</i></h2>
          <span class="etiqueta" :class="dados.google_analytics_id ? 'etiqueta--sim' : 'etiqueta--nao'">{{ dados.google_analytics_id ? 'Ligado' : 'Falta o ID' }}</span>
        </div>
        <p>Conta quantas pessoas entram no site e quantas clicam no WhatsApp. Só conta quem aceita os cookies.</p>
        <ol>
          <li>Entre em <a href="https://analytics.google.com" target="_blank" rel="noopener">analytics.google.com</a> e crie uma propriedade para o site.</li>
          <li>Em Administrador, Fluxos de dados, abra o fluxo Web.</li>
          <li>Copie o "ID da métrica", que começa com G-, e cole aqui embaixo.</li>
        </ol>
        <form @submit.prevent="salvar">
          <label for="ga-id">ID do Analytics</label>
          <div class="linha">
            <input id="ga-id" v-model="id" type="text" placeholder="G-XXXXXXXXXX" autocomplete="off" spellcheck="false">
            <button type="submit" class="painel-botao" :disabled="salvando">{{ salvando ? 'Salvando…' : 'Salvar' }}</button>
          </div>
        </form>

        <div v-if="resumo" class="numeros">
          <h3>Últimos 30 dias</h3>
          <dl>
            <div><dt>Visitantes</dt><dd>{{ numero(resumo.usuarios) }}</dd></div>
            <div><dt>Visitas</dt><dd>{{ numero(resumo.sessoes) }}</dd></div>
            <div><dt>Páginas vistas</dt><dd>{{ numero(resumo.visualizacoes) }}</dd></div>
            <div><dt>Cliques em contato</dt><dd>{{ numero(resumo.total_leads) }}</dd></div>
          </dl>
          <div class="listas">
            <div v-for="lista in [{ t: 'Páginas mais vistas', l: resumo.paginas }, { t: 'De onde vêm', l: resumo.origens }]" :key="lista.t">
              <h4>{{ lista.t }}</h4>
              <ul>
                <li v-for="item in lista.l" :key="item.nome"><span>{{ item.nome }}</span><b>{{ numero(item.total) }}</b></li>
              </ul>
            </div>
          </div>
        </div>
        <p v-else-if="dados.analytics.status === 'erro'" class="falta">O Google recusou a busca dos números. Confira a chave no servidor.</p>
        <p v-else class="falta">Para ver os números aqui no painel falta a chave do Google no servidor. Isso é com quem fez o site. Sem ela, os números aparecem no próprio Google Analytics.</p>
      </section>

      <section class="painel-cartao">
        <div class="cima">
          <h2>Avaliações do <i>Google</i></h2>
          <span class="etiqueta" :class="dados.avaliacoes ? 'etiqueta--sim' : 'etiqueta--nao'">{{ dados.avaliacoes ? 'Ligado' : 'Falta configurar' }}</span>
        </div>
        <p>Mostra na página inicial as avaliações de 5 estrelas da clínica. A seção só aparece quando houver avaliação.</p>
        <template v-if="!dados.avaliacoes">
          <h4>O que falta</h4>
          <ol>
            <li>A clínica dar acesso de gerente à ficha dela no Google.</li>
            <li>O Google liberar a Business Profile API (pedido por formulário, pode levar dias).</li>
            <li>Quem fez o site colocar as chaves no servidor (variáveis GOOGLE_PERFIL_ no .env).</li>
          </ol>
        </template>
      </section>

      <section class="painel-cartao">
        <div class="cima">
          <h2>Instagram</h2>
          <span class="etiqueta" :class="dados.instagram ? 'etiqueta--sim' : 'etiqueta--nao'">{{ dados.instagram ? 'Ligado' : 'Falta configurar' }}</span>
        </div>
        <p>Mostra as últimas publicações na página inicial. Enquanto não liga, aparecem as fotos de Textos e fotos.</p>
        <template v-if="!dados.instagram">
          <h4>O que falta</h4>
          <ol>
            <li>O Instagram da clínica ser conta profissional (Empresa ou Criador de conteúdo).</li>
            <li>Criar o app na Meta e gerar o token de acesso dessa conta.</li>
            <li>Quem fez o site colocar o token no servidor (INSTAGRAM_ACCESS_TOKEN no .env).</li>
          </ol>
        </template>
      </section>
    </template>
  </div>
</template>

<style scoped>
.integracoes {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 900px;
  margin: 0 auto;
}

.integracoes :deep(.cabecalho) {
  margin-bottom: 8px;
}

section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-size: 15px;
  line-height: 1.55;
}

.cima {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

h2,
h3 {
  font-family: 'Bodoni Moda', serif;
  font-weight: 500;
  line-height: 1.1;
}

h2 {
  font-size: 28px;
}

h3 {
  font-size: 22px;
  margin-bottom: 12px;
}

h2 i {
  color: #5e07a7;
}

h4 {
  font-size: 14px;
  font-weight: 700;
}

ol {
  margin: 0;
  padding-left: 1.3em;
  list-style: decimal;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

ol a {
  color: #5e07a7;
  font-weight: 600;
  text-decoration: underline;
}

label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 700;
}

.linha {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

input {
  flex: 1 1 220px;
  min-width: 0;
  min-height: 46px;
  padding: 10px 20px;
  border: 1px solid #cfcdd6;
  border-radius: 999px;
  background: #fff;
  font-size: 15px;
}

input:focus {
  border-color: #5e07a7;
}

.falta {
  padding: 12px 18px;
  border-radius: 20px;
  background: #faf2fd;
  font-size: 14px;
}

.numeros {
  padding-top: 8px;
}

dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
}

dl > div {
  padding: 12px 16px;
  border: 1px solid #e3d6ec;
  border-radius: 20px;
}

dt {
  font-size: 12px;
  font-weight: 600;
}

dd {
  margin: 0;
  color: #5e07a7;
  font-family: 'Bodoni Moda', serif;
  font-size: 32px;
  font-style: italic;
  line-height: 1.2;
}

.listas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin-top: 16px;
}

ul {
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}

ul li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #ece4f1;
  font-size: 14px;
}

ul span {
  min-width: 0;
  overflow-wrap: anywhere;
}

@media (min-width: 768px) {
  dl {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .listas {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
