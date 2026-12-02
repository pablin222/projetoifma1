<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
import AppFooter from './components/AppFooter.vue'
import SuggestionForm from './components/SuggestionForm.vue'
const projetos = ref([
  { id: 1, titulo: 'Projeto 1', descricao: 'Descrição do primeiro projeto.', tecnologias: ['Vue.js', 'CSS'] },
  { id: 2, titulo: 'Projeto 2', descricao: 'Descrição do segundo projeto.', tecnologias: ['JavaScript', 'HTML'] }
])
const interesses = ref(new Set())
const totalSugestoes = ref(0)
const ultimaSugestao = ref(null)
function removerProjeto(index) { projetos.value.splice(index, 1) }
function registrarInteresse(id) {
  if (!interesses.value.has(id)) interesses.value.add(id)
}
function registrarSugestao(sugestao) {
  totalSugestoes.value++
  ultimaSugestao.value = sugestao
}
</script>
<template>
  <main>
    <AppHeader />
    <h2>Meus Projetos</h2>
    <p>Total de interesses: <strong data-testid="interest-total">{{ interesses.size }}</strong></p>
    <div class="lista-projetos">
      <ProjectCard v-for="(item, index) in projetos" :key="item.id" :titulo="item.titulo" :descricao="item.descricao" :tecnologias="item.tecnologias" :interessado="interesses.has(item.id)" @interesse="registrarInteresse(item.id)" @remover="removerProjeto(index)" />
    </div>
    <SuggestionForm @sugestao="registrarSugestao" />
    <section aria-live="polite">
      <h2>Resumo das sugestões</h2>
      <p>Total nesta sessão: <strong data-testid="suggestion-total">{{ totalSugestoes }}</strong></p>
      <p v-if="!ultimaSugestao">Nenhuma sugestão registrada.</p>
      <div v-else>
        <h3 data-testid="suggestion-last-title">{{ ultimaSugestao.titulo }}</h3>
        <p data-testid="suggestion-last-description">{{ ultimaSugestao.descricao }}</p>
      </div>
    </section>
    <AppFooter />
  </main>
</template>
