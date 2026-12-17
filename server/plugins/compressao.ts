import { gzip } from 'node:zlib'
import { promisify } from 'node:util'

const comprimir = promisify(gzip)

/** Comprime o HTML das páginas. Os arquivos estáticos já saem comprimidos do build. */
export default defineNitroPlugin((nitro) => {
  if (import.meta.dev) return

  nitro.hooks.hook('render:response', async (response, { event }) => {
    if (typeof response.body !== 'string' || !getHeader(event, 'accept-encoding')?.includes('gzip')) return
    // A página de erro é renderizada por uma chamada interna que relê o corpo como texto: comprimir aqui o corrompe.
    if (event.path.startsWith('/__nuxt_error')) return

    response.body = await comprimir(response.body)
    response.headers = { ...response.headers, 'content-encoding': 'gzip', vary: 'Accept-Encoding' }
  })
})
