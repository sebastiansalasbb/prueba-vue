<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'

type PokemonDetail = {
  abilities: Array<{
    ability: { name: string }
  }>
}

const pokemon = ref<PokemonDetail | null>(null)
const route = useRoute()

const fetchPokemon = async () => {
  const result = await fetch(`https://pokeapi.co/api/v2/pokemon/${route.params.name}`)

  const data = await result.json()

  return data
}

pokemon.value = await fetchPokemon()
</script>

<template>
  <h1>PokeDetail</h1>
  <h2>{{ route.params.name }}</h2>

  <h3>Habilidades</h3>

  <ul>
    <li v-for="(value, index) in pokemon?.abilities" :key="index">{{ value.ability.name }}</li>
  </ul>
</template>
