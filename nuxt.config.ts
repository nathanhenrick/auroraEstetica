const apiBaseUrl = process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1'
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000'
// Na Vercel sem o endereço da API, o painel vira demonstração (app/utils/admin-demo.ts).
// Ao cadastrar NUXT_PUBLIC_API_BASE_URL lá e publicar de novo, volta o painel de verdade.
const demoAdmin = process.env.NUXT_PUBLIC_DEMO_ADMIN
  ? process.env.NUXT_PUBLIC_DEMO_ADMIN === 'true'
  : !!process.env.VERCEL && !process.env.NUXT_PUBLIC_API_BASE_URL

export default defineNuxtConfig({
  // O botão do DevTools entra no fim da página e cria 24px de rolagem em desenvolvimento.
  devtools: { enabled: false },
  compatibilityDate: '2026-12-01',
  modules: ['@pinia/nuxt', '@nuxt/image', '@nuxt/fonts', '@nuxt/a11y', '@vercel/analytics'],
  css: ['~/assets/scss/container.scss', '~/assets/css/main.css'],
  vite: {
    // O Sass do Bootstrap 5 ainda usa @import; os avisos são dele, não do projeto.
    css: {
      preprocessorOptions: {
        scss: { quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'] },
      },
    },
  },
  components: [{ path: '~/components', pathPrefix: true }],
  runtimeConfig: {
    public: { apiBaseUrl, siteUrl, demoAdmin },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#A7075D' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=6' },
      ],
    },
  },
  experimental: {
    // Troca de página em arco (site.css).
    viewTransition: true,
  },
  features: {
    // CSS dentro do HTML: o primeiro desenho da página não espera por outros arquivos.
    inlineStyles: true,
  },
  fonts: {
    // As fontes são usadas por variáveis CSS; isto cria a fonte reserva com as mesmas medidas (sem salto na tela).
    processCSSVariables: true,
    defaults: { subsets: ['latin'], styles: ['normal'] },
    families: [
      // Site público. O design usa a Bodoni Moda com o eixo óptico fixo em 18.
      { name: 'Bodoni Moda', provider: 'google', weights: [500], styles: ['normal', 'italic'], variableAxis: { opsz: ['18'] }, global: true },
      { name: 'Manrope', provider: 'google', weights: [500, 600, 700], global: true },
      { name: 'DM Sans', provider: 'google', weights: [400, 500, 700], global: true },
      { name: 'Lora', provider: 'google', weights: [400], global: true },
      // Só o painel e o login usam: sem "global", o site não carrega.
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },
  image: {
    // As fotos enviadas pelo painel ficam no servidor da API.
    domains: [new URL(apiBaseUrl).host],
    quality: 72,
    format: ['webp'],
    // Fotos enviadas pelo painel têm nome novo a cada envio: podem ficar 30 dias no navegador.
    ipx: { maxAge: 60 * 60 * 24 * 30, http: { maxAge: 60 * 60 * 24 * 30 } },
  },
  nitro: { compressPublicAssets: true },
  routeRules: {
    '/logo-branco.svg': { headers: { 'Cache-Control': 'public, max-age=2592000' } },
    '/logo.svg': { headers: { 'Cache-Control': 'public, max-age=2592000' } },
    '/favicon.svg': { headers: { 'Cache-Control': 'public, max-age=2592000' } },
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        // Só vale em HTTPS; no computador, em http, o navegador ignora.
        'Strict-Transport-Security': 'max-age=31536000',
        'Content-Security-Policy': "base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'self'",
      },
    },
    '/admin/**': {
      ssr: false,
      headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY' },
    },
  },
})
