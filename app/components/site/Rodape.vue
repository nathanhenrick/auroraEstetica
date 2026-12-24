<script setup lang="ts">
const servicos = useServicosStore()
const { whatsapp, formatar, dados, telefone, instagram, endereco, mapa, horarios } = useContato()
const { escolha, aceitar, reabrir } = useCookies()
const mapaEmbutido = computed(() =>
  dados.value.endereco
    ? `https://www.google.com/maps?q=${encodeURIComponent(endereco.value.join(', '))}&hl=pt-BR&z=16&output=embed`
    : null,
)
const paginas = [
  { para: '/', nome: 'Início' },
  { para: '/procedimentos', nome: 'Procedimentos' },
  { para: '/perguntas-frequentes', nome: 'Perguntas frequentes' },
  { para: '/sobre', nome: 'Sobre' },
  { para: '/contato', nome: 'Contato' },
]
</script>

<template>
  <footer class="pe tx-k">
    <p class="lema serifa">Naturalidade e Segurança</p>
    <div class="colunas">
      <div class="logo"><SiteLogo claro /></div>
      <nav aria-label="Rodapé">
        <h3>Navegação</h3>
        <NuxtLink v-for="p in paginas" :key="p.para" :to="p.para" class="item">{{ p.nome }}</NuxtLink>
      </nav>
      <div>
        <h3>Procedimentos</h3>
        <NuxtLink v-for="s in servicos.itens.slice(0, 4)" :key="s.slug" :to="`/procedimentos/${s.slug}`" class="item">{{ s.titulo }}</NuxtLink>
        <NuxtLink to="/procedimentos" class="item">Ver todos</NuxtLink>
      </div>
      <div>
        <h3>Contato</h3>
        <a v-if="whatsapp()" :href="whatsapp()!" target="_blank" rel="noopener noreferrer" class="item pilha"><span>WhatsApp</span><span>{{ formatar(dados.whatsapp) }}</span></a>
        <a v-if="telefone" :href="telefone.href" class="item pilha"><span>Telefone</span><span>{{ telefone.texto }}</span></a>
        <a v-if="instagram" :href="instagram.href" target="_blank" rel="noopener noreferrer" class="item pilha"><span>Instagram</span><span>@{{ instagram.handle }}</span></a>
        <a v-if="dados.email" :href="`mailto:${dados.email}`" class="item pilha"><span>E-mail</span><span>{{ dados.email }}</span></a>
        <p v-for="(h, i) in horarios" :key="i" class="hora"><template v-if="h.dia"><b>{{ h.dia }}</b><br></template>{{ h.valor }}</p>
      </div>
      <div class="local">
        <h3>Endereço</h3>
        <p><template v-for="(l, i) in endereco" :key="i"><br v-if="i">{{ l }}</template></p>
        <iframe
          v-if="mapaEmbutido && escolha === 'todos'"
          class="mapa"
          :src="mapaEmbutido"
          title="Mapa com a localização da clínica"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        />
        <div v-else-if="mapaEmbutido" class="mapa sem-mapa">
          <p>O mapa é do Google e usa cookies.</p>
          <button type="button" class="pilula pilula--branca pilula--media" @click="aceitar">Carregar mapa</button>
        </div>
        <a v-if="mapa" :href="mapa" target="_blank" rel="noopener noreferrer" class="link-linha">Abrir no Google Maps</a>
      </div>
    </div>
    <div class="fim">
      <p>{{ ['Clínica Aurora Estética', dados.cidade, dados.estado].filter(Boolean).join(', ') }}<template v-if="dados.cnpj"><br>CNPJ {{ dados.cnpj }}</template><br>Site por <a class="link-linha" href="https://wa.me/5544991486389?text=Oi%2C%20vi%20o%20site%20da%20Aurora%20Est%C3%A9tica%20e%20quero%20um%20site" target="_blank" rel="noopener">Nathan Henrick</a></p>
      <nav aria-label="Informações legais">
        <NuxtLink to="/privacidade">Política de privacidade</NuxtLink>
        <NuxtLink to="/termos-de-uso">Termos de uso</NuxtLink>
        <button type="button" @click="reabrir">Preferências de cookies</button>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.pe {
  /* Cobre a emenda com a seção de cima: em altura fracionada (zoom, tela em 125%) vazava 1px do branco do main. */
  position: relative;
  z-index: 3;
  margin-top: -1px;
  padding: 56px var(--lado) calc(92px + env(safe-area-inset-bottom));
}

.lema {
  text-align: center;
  font-style: italic;
  font-size: clamp(40px, 8.1vw, 104px);
  line-height: 1;
  letter-spacing: -0.01em;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
}

.colunas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 36px;
  padding: 40px 0;
}

.logo :deep(svg) {
  width: 150px;
  height: 150px;
  display: block;
}

h3 {
  margin: 0 0 8px;
  font-style: italic;
  font-size: 24px;
}

.item {
  display: flex;
  align-items: center;
  min-height: 44px;
  font-size: 15px;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.pilha {
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: 52px;
  margin-bottom: 8px;
}

/* No hover o link fica rosa e um círculo se desenha em volta dele. */
@property --volta {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

.item,
.link-linha,
.fim nav :is(a, button) {
  position: relative;
  transition: color 0.25s ease-out;
}

.item {
  width: fit-content;
  max-width: 100%;
}

:is(.item, .link-linha, .fim nav :is(a, button))::after {
  content: "";
  position: absolute;
  inset: 3px -16px;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  rotate: -3deg;
  pointer-events: none;
  --volta: 0deg;
  -webkit-mask: conic-gradient(from -100deg, #000 var(--volta), transparent 0);
  mask: conic-gradient(from -100deg, #000 var(--volta), transparent 0);
  transition: --volta 0.3s ease-out;
}

.pilha::after {
  inset: -4px -22px !important;
}

:is(.item, .link-linha, .fim nav :is(a, button)):focus-visible {
  color: #c17af2;
}

:is(.item, .link-linha, .fim nav :is(a, button)):focus-visible::after {
  --volta: 360deg;
}

@media (hover: hover) {
  :is(.item, .link-linha, .fim nav :is(a, button)):hover {
    color: #c17af2;
  }

  :is(.item, .link-linha, .fim nav :is(a, button)):hover::after {
    --volta: 360deg;
    transition: --volta 0.55s cubic-bezier(0.6, 0, 0.2, 1);
  }
}

@media (prefers-reduced-motion: reduce) {
  :is(.item, .link-linha, .fim nav :is(a, button))::after {
    transition: none !important;
  }
}

.local {
  font-size: 15px;
  line-height: 1.6;
}

.hora {
  margin-top: 12px !important;
  font-size: 15px;
  line-height: 1.6;
}

.mapa {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  max-width: 340px;
  margin: 16px 0 6px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 28px 0;
  background: #17121a;
}

.sem-mapa {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 20px;
  text-align: center;
  font-size: 14px;
}

.fim nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
}

.fim nav :is(a, button) {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-underline-offset: 3px;
  text-decoration: underline;
  cursor: pointer;
}

.fim {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.35);
  font-size: 13px;
}

@media (min-width: 700px) {
  .colunas {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1000px) {
  .pe {
    padding: 88px var(--lado) 92px;
  }

  .lema {
    padding-bottom: 64px;
  }

  .colunas {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px;
    padding: 56px 0;
  }

  .logo :deep(svg) {
    width: 172px;
    height: 172px;
  }
}

@media (min-width: 1280px) {
  .colunas {
    grid-template-columns: 1.25fr 0.8fr 1.1fr 1.25fr 1.25fr;
  }
}
</style>
