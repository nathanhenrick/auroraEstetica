# Clínica Arte Estética — site e painel

Site público da clínica e painel administrativo em `/admin`. Nuxt 4. Os dados vêm da API Laravel em `../backendArteEstetica`.

## Instalar e rodar

Suba a API primeiro (veja o README dela). Depois:

```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:3000
```

Produção:

```bash
npm run build
node .output/server/index.mjs
```

## Variáveis de ambiente

Defina antes do `npm run build`: o `nuxt.config.ts` lê as duas no build.

| Variável | Uso | Padrão |
| --- | --- | --- |
| `NUXT_PUBLIC_API_BASE_URL` | Endereço da API, com `/api/v1`. O host também é liberado no `@nuxt/image`. | `http://localhost:8000/api/v1` |
| `NUXT_PUBLIC_SITE_URL` | Endereço público do site (usado, por exemplo, no sitemap). | `http://localhost:3000` |

## Endpoints

Páginas: `/`, `/procedimentos`, `/procedimentos/{slug}`, `/sobre`, `/contato`, `/perguntas-frequentes`. Também `/sitemap.xml` e `/robots.txt`.

Servidor do Nuxt, usado pelo painel (`server/routes/bff`):

| Rota | Uso |
| --- | --- |
| `POST /bff/auth/login` | Entra e grava o token em cookie `HttpOnly` |
| `GET /bff/auth/me` | Usuário logado |
| `POST /bff/auth/logout` | Sai |
| `GET, POST, PUT, DELETE /bff/api/admin/*` | Repassa para `/api/v1/admin/*` da API, com o token |

Pedidos que alteram dados exigem o cabeçalho `X-Requested-With: XMLHttpRequest`. Em produção o cookie é `Secure`: o painel exige HTTPS.

## Testes

```bash
npm test           # Vitest
npm run typecheck
```

## O que se edita pelo painel

Entre em `/admin` com o `ADMIN_EMAIL` / `ADMIN_PASSWORD` definidos no `.env` da API antes do seed.

- **Textos do site**: título, texto e foto do topo; frase, texto e foto de "Sobre nós".
- **Procedimentos**: título, descrição, mensagem do WhatsApp, foto e seu enquadramento, ordem, visibilidade.
- **Perguntas**: pergunta, resposta, ordem, visibilidade, destaque na página inicial.
- **Empresa**: nome, WhatsApp, telefone, Instagram, e-mail, endereço, horário (uma linha por período, ex.: `Sábado: 08:00 às 12:00`), link do Google Maps.
- **Usuários**: administradores do painel.

Blog e galeria têm telas e API, mas estão fora do menu: o site público não os usa.

## Onde fica o resto

- Páginas e componentes do site: `app/pages`, `app/components/site`; estilos em `app/assets/css/site.css` (dentro de `.ae`).
- Com a API fora do ar, o site usa `app/data/padrao.ts`.
- "O que é" e "Para quem serve" de cada procedimento não vêm da API: `app/data/procedimentos.ts`, por slug.
- Enquanto a foto for o placeholder do seeder (a API devolve `null`), o site mostra a imagem de `public/design`.
- Campos dos formulários do painel: `app/utils/admin-recursos.ts`. Menu: `app/components/admin/Menu.vue`.
