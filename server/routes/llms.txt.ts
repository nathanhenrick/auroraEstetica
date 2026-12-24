// Resumo do negócio para assistentes de IA, com os mesmos dados que o site mostra.
import { empresaPadrao } from '../../app/data/padrao'

export default defineEventHandler(async (event) => {
  const { siteUrl, apiBaseUrl } = useRuntimeConfig(event).public
  const base = String(siteUrl).replace(/\/+$/, '')

  let empresa = empresaPadrao
  try {
    empresa = (await $fetch<{ data: typeof empresaPadrao }>(`${apiBaseUrl}/empresa`, { timeout: 4000, retry: 0 })).data
  } catch {
    // mantém os do design
  }

  const endereco = [empresa.endereco, empresa.numero, empresa.bairro, empresa.cidade, empresa.estado].filter(Boolean).join(', ')
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')

  return [
    `# ${empresa.nome}`,
    '',
    `> Harmonização facial e procedimentos estéticos em ${empresa.cidade}-${empresa.estado}.`,
    '',
    `- Endereço: ${endereco}`,
    `- Horário: ${String(empresa.horario_atendimento ?? '').replace(/\n/g, '; ')}`,
    '',
    '## Páginas',
    `- [Procedimentos](${base}/procedimentos)`,
    `- [Perguntas frequentes](${base}/perguntas-frequentes)`,
    `- [Sobre](${base}/sobre)`,
    `- [Contato](${base}/contato)`,
    '',
  ].join('\n')
})
