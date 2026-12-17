/**
 * Animações de entrada do site público (o painel fica de fora), no traço do design V3:
 * fotos revelam subindo em arco, como os recortes, e textos sobem com a mesma curva do menu.
 */
const CURVA = 'cubic-bezier(0.6, 0, 0.2, 1)'
const ALVOS = '.letreiro span, .enfeite, .foto, h1, h2, h3, p, .acoes, .pilula, details, li, .item, .hora, .mapa, .post, dl > div, img, .logo, .link-linha, .conta, .rotulo, .nome, .num, .numero, .mais button'
const FORA = '.vitrine, .so-leitor, .faixa, .passos, .anel'

export default defineNuxtPlugin((nuxtApp) => {
  // Ponto por onde o cursor entrou no botão: é de lá que o hover abre.
  document.addEventListener('pointerover', (e) => {
    const b = (e.target as Element).closest?.<HTMLElement>('.ae :is(.pilula, .mais button)')
    if (!b || b.contains(e.relatedTarget as Node | null)) return
    const r = b.getBoundingClientRect()
    b.style.setProperty('--x', `${e.clientX - r.left}px`)
    b.style.setProperty('--y', `${e.clientY - r.top}px`)
  })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const vistos = new WeakSet<Element>()
  const escondidos = new Map<Element, Animation>()

  // Na troca de página, o que está na tela espera o arco terminar e só então entra em fila.
  // Animar junto com o arco faz o navegador repintar a página inteira a cada quadro e trava.
  let trocando = false
  nuxtApp.hook('page:view-transition:start', (transicao) => {
    trocando = true
    void transicao.finished.catch(() => {}).finally(() => {
      trocando = false
      conferir()
      // De novo depois da fila: o que estava 28px abaixo da dobra sobe para dentro dela.
      window.setTimeout(conferir, 1200)
    })
  })

  function esconder(el: Element) {
    if (escondidos.has(el)) return
    const espera = el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: 'both' })
    espera.pause()
    escondidos.set(el, espera)
  }

  function entrar(el: Element, atraso: number) {
    escondidos.get(el)?.cancel()
    escondidos.delete(el)
    const foto = el.classList.contains('foto')
    el.animate(
      foto
        ? [
            { clipPath: 'inset(100% 0 0 0 round 50% 50% 0 0)' },
            { clipPath: 'inset(0 0 0 0 round 0 0 0 0)' },
          ]
        : [{ opacity: 0, translate: '0 28px' }, {}],
      { duration: foto ? 1100 : 750, delay: atraso, easing: CURVA, fill: 'backwards' },
    )
  }

  // A fila segue a ordem da página. A ordem dos avisos do observer não serve:
  // ela muda conforme a ordem em que cada elemento saiu da tela.
  function entrarEmFila(elementos: Element[]) {
    // O rodapé tem colunas: nele a fila é por altura na tela, linha por linha.
    const doRodape = elementos.filter((el) => el.closest('footer'))
    elementos
      .filter((el) => !doRodape.includes(el))
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      .forEach((el, i) => entrar(el, el.tagName === 'DETAILS' ? i * 110 : Math.min(i * 110, 990)))
    let linha = -1
    let topoDaLinha = -Infinity
    doRodape
      .map((el) => ({ el, topo: el.getBoundingClientRect().top }))
      .sort((a, b) => a.topo - b.topo)
      .forEach(({ el, topo }) => {
        if (topo - topoDaLinha > 24) {
          linha++
          topoDaLinha = topo
        }
        entrar(el, linha * 90)
      })
  }

  // Os dropdowns de uma lista entram como grupo: se cada um reagisse sozinho à própria
  // chegada na tela, subindo a página o último animaria primeiro. O grupo espera caber
  // inteiro na tela; se for mais alto que ela, entram os que já estão visíveis.
  function prontos(candidatos: Element[]) {
    const lista: Element[] = []
    const grupos = new Set<Element>()
    for (const el of candidatos) {
      if (el.tagName === 'DETAILS' && el.parentElement) grupos.add(el.parentElement)
      else lista.push(el)
    }
    const alto = window.innerHeight
    for (const pai of grupos) {
      const itens = [...pai.children].filter((c) => c.tagName === 'DETAILS')
      const topo = itens[0]!.getBoundingClientRect().top
      const base = itens.at(-1)!.getBoundingClientRect().bottom
      const cabe = base - topo <= alto * 0.85
      // Com a página no topo não há o que esperar: segurar deixaria a lista em branco até rolar.
      if (cabe && window.scrollY > 8 && (topo < -30 || base > alto + 30)) continue
      for (const item of itens) {
        const r = item.getBoundingClientRect()
        if (escondidos.has(item) && (cabe || (r.bottom > 0 && r.top < alto))) lista.push(item)
      }
    }
    return lista
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      if (trocando) return
      const alvos = entradas.filter((e) => e.isIntersecting && escondidos.has(e.target)).map((e) => e.target)
      entrarEmFila(prontos([...new Set(alvos)]))
    },
    {},
  )

  // Quem sai por inteiro da tela volta a se esconder, para animar de novo na próxima vez.
  const saida = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting || !e.target.isConnected || escondidos.has(e.target)) continue
      let sairam = [e.target]
      const pai = e.target.parentElement
      if (e.target.tagName === 'DETAILS' && pai) {
        // Dropdown só volta a se esconder quando a lista inteira saiu, e aí todos juntos.
        const r = pai.getBoundingClientRect()
        if (r.bottom > -48 && r.top < window.innerHeight + 48) continue
        sairam = [...pai.children].filter((c) => c.tagName === 'DETAILS' && !escondidos.has(c))
      }
      for (const el of sairam) {
        esconder(el)
        // Observa de novo do zero: assim o aviso de entrada dispara outra vez.
        observador.unobserve(el)
        observador.observe(el)
      }
    }
    // A folga é maior que os 28px que a entrada desloca. Sem ela, um elemento na borda da tela
    // é empurrado para fora pela própria animação, conta como saída e anima de novo, sem parar.
  }, { rootMargin: '48px 0px' })

  // Numa subida rápida os avisos do IntersectionObserver podem chegar atrasados e deixar
  // escondido algo que já está na tela. Quando a rolagem para, confere pela posição real.
  function conferir() {
    if (trocando) return
    entrarEmFila(prontos([...escondidos.keys()].filter((el) => {
      const r = el.getBoundingClientRect()
      return el.isConnected && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight
    })))
  }
  let parou = 0
  let quadro = 0
  window.addEventListener('scroll', () => {
    // O grupo pode terminar de caber na tela sem o observer avisar de novo.
    quadro ||= requestAnimationFrame(() => {
      quadro = 0
      if (trocando) return
      entrarEmFila(prontos([...escondidos.keys()].filter((el) => el.tagName === 'DETAILS' && el.isConnected && el.getBoundingClientRect().top < window.innerHeight && el.getBoundingClientRect().bottom > 0)))
    })
    clearTimeout(parou)
    parou = window.setTimeout(conferir, 140)
  }, { passive: true })

  function preparar(primeiraCarga: boolean) {
    for (const [el] of escondidos) {
      if (!el.isConnected) {
        observador.unobserve(el)
        saida.unobserve(el)
        escondidos.delete(el)
      }
    }
    for (const el of document.querySelectorAll(`.ae :is(main, footer) :is(${ALVOS})`)) {
      if (vistos.has(el)) continue
      vistos.add(el)
      // Os procedimentos que passam de lado têm o próprio movimento.
      if (el.closest('[data-de-lado]') && window.matchMedia('(min-width: 1000px) and (hover: hover) and (pointer: fine)').matches) continue
      if (el.closest(FORA) || el.parentElement?.closest(`:is(${ALVOS})`)) continue
      observador.observe(el)
      saida.observe(el)
      // O que já aparece na primeira carga não some para reaparecer.
      if (primeiraCarga && el.getBoundingClientRect().top < window.innerHeight) continue
      esconder(el)
    }
  }

  nuxtApp.hook('app:suspense:resolve', () => {
    preparar(true)
    let agendado = false
    new MutationObserver(() => {
      if (agendado) return
      agendado = true
      queueMicrotask(() => {
        agendado = false
        preparar(false)
      })
    }).observe(document.body, { childList: true, subtree: true })
  })
})
