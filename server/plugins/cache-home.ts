export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('render:response', (resposta, { event }) => {
    if ((resposta.statusCode ?? 200) !== 200 || typeof resposta.body !== 'string') return
    guardarCopia(event, resposta.body)
  })
})
