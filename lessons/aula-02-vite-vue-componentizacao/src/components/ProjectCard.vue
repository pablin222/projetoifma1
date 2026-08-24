<script setup>
defineProps({
  titulo: String,
  descricao: String,
  tecnologias: Array
})

const emit = defineEmits(['remover'])
</script>

<template>
  <div class="card">
    <h3>{{ titulo }}</h3>
    <p>{{ descricao }}</p>
    <ul>
      <li v-for="(tec, index) in tecnologias" :key="index">
        {{ tec }}
      </li>
    </ul>

    <button @click="emit('remover')">Excluir</button>
  </div>
</template>