export default defineEventHandler((event) => {
  const html = lerCopia(event)
  if (!html) return
  setResponseHeader(event, 'Content-Type', 'text/html;charset=utf-8')
  setResponseHeader(event, 'X-Cache', 'HIT')
  return html
})
