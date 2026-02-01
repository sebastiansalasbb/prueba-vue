import { defineStore } from 'pinia'

export type PokemonListItem = {
  name: string
  url: string
}

export const usePokedexStore = defineStore('pokedex', {
  state: () => ({
    list: [] as PokemonListItem[],
  }),
  actions: {
    async fetchPokemon() {
      const result = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100')

      const data = await result.json()

      this.list = data.results
    },
  },
})
