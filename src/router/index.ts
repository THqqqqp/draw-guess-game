import { createRouter, createWebHistory } from "vue-router"
import Home from "../views/Home.vue"
import Game from "../views/Game.vue"
import WordBanks from "../views/WordBanks.vue"

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/game/:roomId?",
    name: "Game",
    component: Game,
  },
  {
    path: "/wordbanks",
    name: "WordBanks",
    component: WordBanks,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
