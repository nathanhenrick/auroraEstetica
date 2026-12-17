import { describe, expect, it } from 'vitest'
import { type CampoFormulario, montarEnvio } from '~/utils/formulario'

const campos: CampoFormulario[] = [
  { nome: 'foto', rotulo: 'Foto', tipo: 'imagem' },
  { nome: 'legenda', rotulo: 'Legenda', tipo: 'texto' },
  { nome: 'password', rotulo: 'Senha', tipo: 'senha' },
]

describe('envio de formulário com imagem', () => {
  it('campo opcional apagado vai vazio, para a API gravar null', () => {
    const body = montarEnvio(campos, { foto: null, legenda: '', password: 'x' }, true).body as FormData
    expect(body.get('legenda')).toBe('')
  })

  it('imagem não escolhida e senha em branco não vão', () => {
    const body = montarEnvio(campos, { foto: null, legenda: 'a', password: '' }, true).body as FormData
    expect(body.has('foto')).toBe(false)
    expect(body.has('password')).toBe(false)
  })
})
