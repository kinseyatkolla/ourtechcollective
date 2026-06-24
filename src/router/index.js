import { createRouter, createWebHistory } from 'vue-router'
import About from '../views/About.vue'
import FoundingPrinciples from '../views/FoundingPrinciples.vue'
import Home from '../views/Home.vue'
import Join from '../views/Join.vue'
import Projects from '../views/Projects.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
  },
  {
    path: '/about',
    name: 'about',
    component: About,
  },
  {
    path: '/founding-principles',
    name: 'founding-principles',
    component: FoundingPrinciples,
  },
  {
    path: '/projects',
    name: 'projects',
    component: Projects,
  },
  {
    path: '/join',
    name: 'join',
    component: Join,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
