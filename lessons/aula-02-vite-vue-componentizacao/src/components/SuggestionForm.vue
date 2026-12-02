<script setup>
import { reactive, ref } from 'vue'
const emit = defineEmits(['sugestao'])
const campos = reactive({ titulo: '', descricao: '' })
const erros = reactive({ titulo: '', descricao: '' })
const sucesso = ref(false)
function editar(campo) {
  erros[campo] = ''
  sucesso.value = false
}
function limpar() {
  campos.titulo = campos.descricao = ''
  erros.titulo = erros.descricao = ''
  sucesso.value = false
}
function registrar() {
  sucesso.value = false
  const titulo = campos.titulo.trim()
  const descricao = campos.descricao.trim()
  erros.titulo = !titulo ? 'Informe o título.' : titulo.length < 5 || titulo.length > 60 ? 'Use de 5 a 60 caracteres.' : ''
  erros.descricao = !descricao ? 'Informe a descrição.' : descricao.length < 15 || descricao.length > 300 ? 'Use de 15 a 300 caracteres.' : ''
  if (erros.titulo || erros.descricao) return
  emit('sugestao', { titulo, descricao })
  limpar()
  sucesso.value = true
}
</script>
<template>
  <form class="suggestion-form" data-testid="suggestion-form" novalidate @submit.prevent="registrar">
    <h2>Sugira uma melhoria</h2>
    <label for="titulo-sugestao">Título (5 a 60 caracteres)</label>
    <input id="titulo-sugestao" data-testid="title-input" v-model="campos.titulo" :aria-invalid="!!erros.titulo" aria-describedby="erro-titulo" @input="editar('titulo')" required />
    <p id="erro-titulo" data-testid="title-error" role="alert" class="erro">{{ erros.titulo }}</p>
    <label for="descricao-sugestao">Descrição (15 a 300 caracteres)</label>
    <textarea id="descricao-sugestao" data-testid="description-input" v-model="campos.descricao" rows="5" :aria-invalid="!!erros.descricao" aria-describedby="erro-descricao" @input="editar('descricao')" required></textarea>
    <p id="erro-descricao" data-testid="description-error" role="alert" class="erro">{{ erros.descricao }}</p>
    <div class="acoes">
      <button type="submit" data-testid="submit-suggestion">Registrar sugestão</button>
      <button type="button" data-testid="clear-suggestion" @click="limpar">Limpar</button>
    </div>
    <p v-if="sucesso" role="status" data-testid="suggestion-success">Sugestão registrada nesta sessão.</p>
  </form>
</template>
<style scoped>
.suggestion-form { display: grid; gap: .6rem; padding: 1.25rem; border: 1px solid #cbd5e1; border-radius: 12px; margin-block: 1.5rem; background: #f8fafc; color: #172b23; }
label { font-weight: 600; } input, textarea { font: inherit; padding: .7rem; border: 1px solid #64748b; border-radius: 6px; width: 100%; box-sizing: border-box; color: #172b23; background: white; }
:focus-visible { outline: 3px solid #166534; outline-offset: 3px; }
.erro { color: #a11b1b; margin: 0; } .erro:empty { display: none; } .acoes { display: flex; gap: .75rem; flex-wrap: wrap; }
</style>
