<script setup lang="ts">
import type Quill from 'quill'
import 'quill/dist/quill.snow.css'

/** Campo de texto formatado (Quill). As imagens sobem para a API; nada fica em base64. */
const props = defineProps<{ id: string; rotuloId: string; descritoPor?: string; placeholder?: string; barra?: 'titulo' | 'texto' }>()
const valor = defineModel<string>({ default: '' })

const area = ref<HTMLElement | null>(null)
const enviando = ref(false)
const { chamar } = useApiAdmin()
const aviso = useAviso()
let editor: Quill | undefined

async function enviar(arquivos: File[], posicao: number) {
  enviando.value = true
  try {
    for (const arquivo of arquivos) {
      const body = new FormData()
      body.append('foto', arquivo)
      const { data } = await chamar<{ data: { url: string } }>('/posts/imagens', { method: 'POST', body })
      editor?.insertEmbed(posicao++, 'image', data.url, 'user')
    }
  } catch (e) {
    aviso.erro(mensagemDeErro(e))
  } finally {
    enviando.value = false
  }
}

function escolherImagem() {
  const entrada = document.createElement('input')
  entrada.type = 'file'
  entrada.accept = 'image/jpeg,image/png,image/webp'
  entrada.onchange = () => enviar([...(entrada.files ?? [])], editor?.getSelection(true).index ?? 0)
  entrada.click()
}

onMounted(async () => {
  const { default: Editor } = await import('quill')
  if (!area.value) return

  const conjuntos = {
    titulo: { formats: ['bold', 'italic', 'underline'], botoes: [['bold', 'italic', 'underline'], ['clean']] },
    texto: {
      formats: ['bold', 'italic', 'underline', 'strike', 'list', 'link'],
      botoes: [['bold', 'italic', 'underline'], [{ list: 'ordered' }, { list: 'bullet' }], ['link', 'clean']],
    },
    completa: {
      formats: ['header', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'list', 'link', 'image'],
      botoes: [
        [{ header: [2, 3, false] }],
        ['bold', 'italic', 'underline'],
        [{ list: 'ordered' }, { list: 'bullet' }, 'blockquote'],
        ['link', 'image', 'clean'],
      ],
    },
  }
  const conjunto = conjuntos[props.barra ?? 'completa']

  editor = new Editor(area.value, {
    placeholder: props.placeholder,
    theme: 'snow',
    // Mesma lista do que a API deixa passar.
    formats: conjunto.formats,
    modules: {
      toolbar: {
        container: conjunto.botoes,
        handlers: { image: escolherImagem },
      },
      // Imagem arrastada ou colada também sobe.
      uploader: { handler: (trecho: { index: number }, arquivos: File[]) => enviar(arquivos, trecho.index) },
    },
  })

  editor.root.id = props.id
  editor.root.setAttribute('role', 'textbox')
  editor.root.setAttribute('aria-multiline', 'true')
  editor.root.setAttribute('aria-labelledby', props.rotuloId)
  if (props.descritoPor) editor.root.setAttribute('aria-describedby', props.descritoPor)
  editor.setContents(editor.clipboard.convert({ html: valor.value }), 'silent')

  editor.on('text-change', () => {
    const vazio = !editor!.getText().trim() && !editor!.root.querySelector('img')
    valor.value = vazio ? '' : editor!.getSemanticHTML()
  })
})
</script>

<template>
  <div class="editor" :class="{ curto: barra }">
    <div ref="area" />
    <p v-if="enviando" role="status">Enviando imagem…</p>
  </div>
</template>

<style scoped>
.editor :deep(.ql-toolbar.ql-snow) {
  border-color: #d6cdd5;
  border-radius: 20px 20px 0 0;
  background: #f7f4f7;
}

.editor :deep(.ql-container.ql-snow) {
  border-color: #d6cdd5;
  border-radius: 0 0 20px 20px;
  font-family: 'Manrope', sans-serif;
  font-size: 16px;
}

.editor :deep(.ql-editor) {
  min-height: 280px;
}

.editor.curto :deep(.ql-editor) {
  min-height: 72px;
}

.editor :deep(.ql-editor img) {
  max-width: 100%;
}

p {
  font-size: 12px;
  color: var(--suave);
}
</style>
