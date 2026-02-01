import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import Homepage from './views/Homepage.vue'

const routes = [
  { path: '/', component: Homepage },
  { path: '/pokedex', component: () => import('./views/PokePage.vue') },
  { path: '/pokedex/:name', component: () => import('./views/PokeDetailPage.vue') },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})
