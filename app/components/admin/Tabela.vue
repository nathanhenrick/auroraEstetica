<script setup lang="ts">
import type { ColunaTabela } from '~/utils/admin-recursos'

defineProps<{ colunas: ColunaTabela[]; linhas: Record<string, unknown>[]; base: string; campoNome: string; vazio: string; filtrando?: boolean }>()
defineEmits<{ excluir: [linha: Record<string, unknown>]; limpar: [] }>()
</script>

<template>
  <table>
    <thead>
      <tr>
        <th class="meio" scope="col">Código</th>
        <th v-for="coluna in colunas" :key="coluna.campo" scope="col" :class="{ meio: coluna.tipo }">{{ coluna.rotulo }}</th>
        <th class="meio fim" scope="col">Ações</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="linha in linhas" :key="String(linha.id)">
        <td class="meio" data-rotulo="Código">{{ linha.id }}</td>
        <td v-for="coluna in colunas" :key="coluna.campo" :data-rotulo="coluna.rotulo" :class="{ meio: coluna.tipo }">
          <NuxtImg v-if="coluna.tipo === 'imagem' && linha[coluna.campo]" :src="String(linha[coluna.campo])" alt="" width="64" height="48" fit="cover" format="webp" densities="x1 x2" loading="lazy" />
          <span v-else-if="coluna.tipo === 'booleano'" class="etiqueta" :class="linha[coluna.campo] ? 'etiqueta--sim' : 'etiqueta--nao'">
            {{ linha[coluna.campo] ? 'Sim' : 'Não' }}
          </span>
          <span v-else-if="coluna.tipo === 'data' && linha[coluna.campo]">{{ dataPorExtenso(String(linha[coluna.campo])) }}</span>
          <span v-else>{{ linha[coluna.campo] ?? '—' }}</span>
        </td>
        <td class="meio fim acoes">
          <div>
            <AdminAcaoBotao texto="Editar" :rotulo="`Editar ${linha[campoNome]}`" :para="`${base}/${linha.id}`" />
            <AdminAcaoBotao texto="Excluir" :rotulo="`Excluir ${linha[campoNome]}`" perigo @acao="$emit('excluir', linha)" />
          </div>
        </td>
      </tr>
      <tr v-if="!linhas.length" class="nada">
        <td :colspan="colunas.length + 2">
          <SemResultado :titulo="vazio" :texto="filtrando ? 'Tente outra palavra ou limpe a pesquisa e os filtros.' : 'Quando houver cadastro, aparece aqui.'">
            <button v-if="filtrando" type="button" class="painel-botao" @click="$emit('limpar')">Limpar pesquisa e filtros</button>
          </SemResultado>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th,
td {
  padding: 10px 8px;
  border-bottom: 1px solid #f1e4ea;
  text-align: left;
  vertical-align: middle;
}

th {
  padding-bottom: 12px;
  font-size: 13px;
  font-weight: 700;
  color: #a7075d;
}

.meio {
  text-align: center;
}

.fim {
  width: 1%;
  white-space: nowrap;
  padding-right: 16px;
}

tbody tr {
  transition: background-color 0.4s ease;
}

tbody tr:hover {
  background: #fdf2f6;
}

tbody tr:last-child td {
  border-bottom: 0;
}

.nada td {
  padding: 16px;
  text-align: center;
}

img {
  display: block;
  width: 64px;
  height: 48px;
  margin: 0 auto;
  object-fit: cover;
  border-radius: 14px;
}

.acoes div {
  display: inline-flex;
  gap: 8px;
}

/* Celular e tablet: cada linha vira um cartão "chave: valor". */
@media (max-width: 899px) {
  table,
  tbody,
  tr,
  td {
    display: block;
  }

  thead {
    display: none;
  }

  tbody tr,
  tbody tr:hover {
    margin-bottom: 8px;
    padding: 16px 18px;
    border: 1px solid #ecd6e1;
    border-radius: 24px;
    background: #fff;
  }

  td,
  td.meio,
  td.fim {
    width: auto;
    padding: 2px 0;
    border: 0;
    overflow: hidden;
    text-align: left;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  td[data-rotulo]::before {
    content: attr(data-rotulo) ': ';
    font-weight: 600;
  }

  img {
    display: inline-block;
    margin: 0;
    vertical-align: middle;
  }

  td.acoes {
    padding-top: 8px;
    overflow: visible;
    text-align: center;
  }

  .nada td {
    text-align: center;
  }
}
</style>
