import { createRouter, createWebHistory } from 'vue-router'
import Home from './Home.vue'
import Game from './components/Game.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: Home },
    { path: '/game/:matchId', name: 'Game', component: Game, props: true },
  ],
})
