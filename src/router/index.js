import { createRouter, createWebHistory } from 'vue-router'
import About from '../views/About.vue'
import FieldNotePost from '../views/FieldNotePost.vue'
import FieldNotes from '../views/FieldNotes.vue'
import FounderNote from '../views/FounderNote.vue'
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
    path: '/founder-note',
    name: 'founder-note',
    component: FounderNote,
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
    path: '/field-notes',
    name: 'field-notes',
    component: FieldNotes,
  },
  {
    path: '/field-notes/:slug',
    name: 'field-note',
    component: FieldNotePost,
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
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
