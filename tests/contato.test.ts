import { computed, reactive } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { empresaPadrao } from '~/data/padrao'
import { useContato } from '~/composables/useContato'

const empresa = reactive({ dados: { ...empresaPadrao } })
vi.stubGlobal('computed', computed)
vi.stubGlobal('useEmpresaStore', () => empresa)

const com = (campos: Record<string, string | null>) => {
  empresa.dados = { ...empresaPadrao, ...campos } as typeof empresaPadrao
  return useContato()
}

// todo link leva uma mensagem; aqui interessa só o número
const semMensagem = (link: string | null) => link?.split('?')[0] ?? null

describe('WhatsApp', () => {
  it('sem API, usa o WhatsApp da clínica', () => {
    expect(semMensagem(com({}).whatsapp())).toBe('https://wa.me/5544900000000')
  })

  it.each([
    ['(44) 99999-1234', 'https://wa.me/5544999991234'],
    ['(44) 3622-1234', 'https://wa.me/554436221234'],
    ['+55 44 99999-1234', 'https://wa.me/5544999991234'],
    ['(55) 99999-1234', 'https://wa.me/5555999991234'],
    ['', null],
    [null, null],
    ['a confirmar', null],
    ['99999-1234', null],
  ])('%s', (digitado, esperado) => {
    expect(semMensagem(com({ whatsapp: digitado }).whatsapp())).toBe(esperado)
  })

  it('codifica a mensagem, inclusive acento, & e #', () => {
    expect(com({ whatsapp: '44999991234' }).whatsapp('Olá! Cílios & botox #1')).toBe(
      'https://wa.me/5544999991234?text=Ol%C3%A1!%20C%C3%ADlios%20%26%20botox%20%231',
    )
  })

  it.each([
    ['044 99999-1234', 'https://wa.me/5544999991234'],
    ['044 99999-9999', 'https://wa.me/5544999999999'],
  ])('DDD digitado com zero à frente: %s', (digitado, esperado) => {
    expect(semMensagem(com({ whatsapp: digitado }).whatsapp())).toBe(esperado)
  })
})

describe('Instagram', () => {
  it.each(['clinica.arte_1', '@clinica.arte_1', '  clinica.arte_1  ', 'https://www.instagram.com/clinica.arte_1/', 'http://instagram.com/clinica.arte_1?igsh=abc'])('%s', (digitado) => {
    expect(com({ instagram: digitado }).instagram.value).toEqual({
      handle: 'clinica.arte_1',
      href: 'https://www.instagram.com/clinica.arte_1/',
    })
  })

  it.each([null, '', '   ', '@', 'dois nomes', 'javascript:alert(1)', '<script>'])('sem link para %s', (digitado) => {
    expect(com({ instagram: digitado }).instagram.value).toBeNull()
  })
})
