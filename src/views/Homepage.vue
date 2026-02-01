<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'
import { storeToRefs } from 'pinia'

const store = useCounterStore()
const { count, doubleCount } = storeToRefs(store)
const { increment } = store
</script>

<template>
  <h1>Home</h1>
  <RouterLink to="/pokedex">ir a Pokedex</RouterLink>

  <h3>{{ count }}</h3>
  <h4>{{ doubleCount }}</h4>

  <button @click="increment">incrementar</button>
</template>
