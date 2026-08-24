<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
import AppFooter from './components/AppFooter.vue'

const projetos = ref([
  {
    id: 1,
    titulo: 'Projeto 1',
    descricao: 'Descrição do primeiro projeto.',
    tecnologias: ['Vue.js', 'CSS']
  },
  {
    id: 2,
    titulo: 'Projeto 2',
    descricao: 'Descrição do segundo projeto.',
    tecnologias: ['JavaScript', 'HTML']
  }
])

function removerProjeto(index) {
  projetos.value.splice(index, 1)
}
</script>

<template>
  <main>
    <AppHeader />

    <h2>Meus Projetos</h2>

    <div class="lista-projetos">
      <ProjectCard
        v-for="(item, index) in projetos"
        :key="item.id"
        :titulo="item.titulo"
        :descricao="item.descricao"
        :tecnologias="item.tecnologias"
        @remover="removerProjeto(index)"
      />
    </div>

    <AppFooter />
  </main>
</template>