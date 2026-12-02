<script setup>
defineProps({ titulo: String, descricao: String, tecnologias: Array, interessado: Boolean })
const emit = defineEmits(['remover', 'interesse'])
</script>
<template>
  <div class="card project-card">
    <h3>{{ titulo }}</h3>
    <p>{{ descricao }}</p>
    <ul><li v-for="(tec, index) in tecnologias" :key="index">{{ tec }}</li></ul>
    <button type="button" :disabled="interessado" @click="emit('interesse')">{{ interessado ? 'Interesse registrado' : 'Tenho interesse' }}</button>
    <button type="button" @click="emit('remover')">Excluir</button>
  </div>
</template>
