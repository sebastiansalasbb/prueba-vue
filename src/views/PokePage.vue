<script setup lang="ts">
import { usePokedexStore } from '@/stores/pokedex'
import { storeToRefs } from 'pinia'
import { reactive, ref } from 'vue'

const store = usePokedexStore()

const { list } = storeToRefs(store)

console.log(list)
</script>

<template>
  <h1>Poke</h1>
  <RouterLink to="/">ir a home</RouterLink>

  <hr />

  <ul>
    <li v-for="(value, index) in list" :key="index">
      <p>{{ value.name }}</p>
      <RouterLink :to="`/pokedex/${value.name}`">ver detalle</RouterLink>
      <hr />
    </li>
  </ul>
</template>
