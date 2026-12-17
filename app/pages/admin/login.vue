<script setup lang="ts">
// No desenho do site: foto redonda e ramo de flores no magenta de um lado, formulário do outro.
definePageMeta({ layout: false })
useHead({ title: 'Clínica Arte Estética | Entrar', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const auth = useAuthStore()
const demo = useRuntimeConfig().public.demoAdmin
const email = ref('')
const senha = ref('')
const erro = ref('')
const enviado = ref(false)
const entrando = ref(false)
const mostrarSenha = ref(false)

onMounted(async () => {
  await auth.restaurar()
  if (auth.logado) await navigateTo('/admin')
})

async function entrar() {
  if (entrando.value) return

  enviado.value = true
  erro.value = ''
  if (!email.value.trim() || !senha.value) return

  entrando.value = true
  try {
    await auth.entrar(email.value.trim(), senha.value)
    await navigateTo('/admin')
  } catch (e) {
    const status = (e as { statusCode?: number }).statusCode
    erro.value = status === 429 ? 'Muitas tentativas. Espere um minuto.' : mensagemDeErro(e)
  } finally {
    entrando.value = false
  }
}
</script>

<template>
  <div class="entrada">
    <aside class="visual" aria-hidden="true">
      <div class="retrato">
        <span class="aro" />
        <img class="foto" src="/design/ambiente.jpg" alt="">
        <img class="ramo" src="/design/ramo-claro.svg" alt="">
      </div>
      <p class="frase">Naturalidade <i>e Segurança</i></p>
    </aside>

    <main class="lado">
      <div class="miolo">
        <div class="topo-form">
          <NuxtLink to="/" class="logo" aria-label="Clínica Arte Estética, ir para a página inicial"><SiteLogoEscrita /></NuxtLink>
          <h1>Bom te ver <i>de novo</i></h1>
          <p v-if="demo">Demonstração: entre com qualquer e-mail e senha. Nada é salvo de verdade.</p>
          <p v-else>Acesse o painel da Clínica Arte Estética.</p>
        </div>

        <form novalidate @submit.prevent="entrar">
          <div class="grupo" :class="{ invalido: enviado && !email.trim() }">
            <label for="email">E-mail</label>
            <div class="caixa">
              <input
                id="email"
                v-model="email"
                type="email"
                placeholder="seu@email.com"
                autocomplete="username"
                :aria-invalid="enviado && !email.trim()"
                :aria-describedby="enviado && !email.trim() ? 'erro-email' : undefined"
                @input="erro = ''"
              >
            </div>
            <span v-if="enviado && !email.trim()" id="erro-email" class="aviso" role="alert">Preencha o e-mail.</span>
          </div>

          <div class="grupo" :class="{ invalido: enviado && !senha }">
            <label for="senha">Senha</label>
            <div class="caixa">
              <input
                id="senha"
                v-model="senha"
                :type="mostrarSenha ? 'text' : 'password'"
                placeholder="Sua senha"
                autocomplete="current-password"
                :aria-invalid="enviado && !senha"
                :aria-describedby="enviado && !senha ? 'erro-senha' : undefined"
                @input="erro = ''"
              >
              <button type="button" class="olho" @click="mostrarSenha = !mostrarSenha">
                {{ mostrarSenha ? 'Ocultar' : 'Mostrar' }}
              </button>
            </div>
            <span v-if="enviado && !senha" id="erro-senha" class="aviso" role="alert">Preencha a senha.</span>
          </div>

          <p v-if="erro" class="alerta" role="alert">{{ erro }}</p>

          <button type="submit" class="enviar" :disabled="entrando">{{ entrando ? 'Entrando…' : 'Entrar' }}</button>

          <NuxtLink to="/" class="voltar">Voltar para o site</NuxtLink>
        </form>
      </div>
    </main>
  </div>
</template>

<style scoped>
.entrada {
  --rosa-forte: #a7075d;
  --curva: cubic-bezier(0.6, 0, 0.2, 1);
  --serif: 'Bodoni Moda', serif;
  font-family: 'Manrope', sans-serif;
  color: #030203;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 100vh;
  min-height: 100svh;
  background: #fff url('/design/grao-claro.svg');
}

.visual {
  display: none;
}

.lado {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 22px;
}

.miolo {
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
  max-width: 400px;
}

.topo-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.logo {
  display: block;
  width: 230px;
  margin-bottom: 14px;
  border-radius: 8px;
}

.logo :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
}

.logo :deep(path[fill='#030203']) {
  fill: #a7075d;
}

.logo :deep(path[fill='#B5AEB2']) {
  fill: #f6bfd2;
}

h1 {
  font-family: var(--serif);
  font-size: 44px;
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.015em;
}

h1 i {
  display: block;
  color: var(--rosa-forte);
}

.topo-form p {
  font-size: 16px;
  line-height: 1.6;
}

form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.grupo {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

label {
  padding-left: 22px;
  font-size: 14px;
  font-weight: 700;
}

.caixa {
  display: flex;
  align-items: center;
  border: 1px solid #030203;
  border-radius: 999px;
  background: #fff;
  transition: border-color 0.4s var(--curva), box-shadow 0.4s var(--curva);
}

.caixa:has(input:focus) {
  border-color: var(--rosa-forte);
  box-shadow: 0 0 0 1px var(--rosa-forte);
}

input {
  flex: 1;
  min-width: 0;
  min-height: 52px;
  padding: 10px 22px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font: inherit;
  font-size: 16px;
}

input:focus-visible {
  outline: none;
}

.olho {
  min-height: 44px;
  margin-right: 6px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--rosa-forte);
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.olho:focus-visible {
  outline: 2px solid var(--rosa-forte);
  outline-offset: -2px;
}

.grupo.invalido .caixa {
  border-color: #a3262a;
}

.aviso {
  padding-left: 22px;
  font-size: 13px;
  color: #a3262a;
}

.alerta {
  padding: 12px 22px;
  border: 1px solid rgba(163, 38, 42, 0.35);
  border-radius: 999px;
  background: rgba(163, 38, 42, 0.06);
  font-size: 14px;
  text-align: center;
  color: #a3262a;
}

.enviar {
  min-height: 54px;
  margin-top: 6px;
  border: 1px solid var(--rosa-forte);
  border-radius: 999px;
  background: var(--rosa-forte);
  color: #fff;
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.5s var(--curva), border-color 0.5s var(--curva);
}

.enviar:disabled {
  opacity: 0.7;
  cursor: wait;
}

.voltar {
  align-self: center;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 14px;
  font-weight: 700;
  color: inherit;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
  transition: color 0.5s var(--curva), text-underline-offset 0.5s var(--curva);
}

@media (hover: hover) {
  .enviar:hover:not(:disabled) {
    background: #030203;
    border-color: #030203;
  }

  .voltar:hover {
    color: var(--rosa-forte);
    text-underline-offset: 10px;
  }
}

@media (min-width: 900px) {
  .entrada {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .visual {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 56px;
    padding: 48px;
    background: #a7075d url('/design/grao-escuro.svg');
    color: #fff;
  }

  .retrato {
    position: relative;
    width: min(70%, 430px, 52vh);
    aspect-ratio: 1;
  }

  .aro {
    position: absolute;
    inset: -34px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.45);
  }

  .foto {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  .ramo {
    position: absolute;
    left: -24%;
    bottom: -9%;
    width: 66%;
    rotate: -14deg;
  }

  .frase {
    position: relative;
    font-family: var(--serif);
    font-size: clamp(36px, 3.6vw, 56px);
    font-weight: 500;
    line-height: 1.02;
    text-align: center;
  }

  .frase i {
    display: block;
    color: #f8c7d8;
  }
}

/* Tela baixa: tudo encolhe para o login caber sem rolagem. */
@media (max-height: 820px) {
  .lado {
    padding-block: 16px;
  }

  .miolo {
    gap: 18px;
  }

  .topo-form {
    gap: 6px;
  }

  .logo {
    width: 160px;
    margin-bottom: 2px;
  }

  h1 {
    font-size: 32px;
  }

  .topo-form p {
    font-size: 14px;
  }

  form {
    gap: 10px;
  }

  .grupo {
    gap: 4px;
  }

  input {
    min-height: 44px;
  }

  .enviar {
    min-height: 46px;
    margin-top: 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .caixa,
  .enviar,
  .voltar {
    transition: none;
  }
}
</style>
