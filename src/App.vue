<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { usePokedexStore } from './stores/pokedex'
import { onMounted } from 'vue'

const pokedexStore = usePokedexStore()
const { fetchPokemon } = pokedexStore

onMounted(async () => {
  await fetchPokemon()
  console.log(pokedexStore.list)
})

console.log(pokedexStore.list)
</script>

<template>
  <Suspense>
    <RouterView />

    <template #fallback>...</template>
  </Suspense>
</template>
<style scoped></style>
