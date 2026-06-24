<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import logoUrl from '../assets/otc-logo.svg'
import PixelMenuToggle from './PixelMenuToggle.vue'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/founder-note', label: 'Founder' },
  { to: '/founding-principles', label: 'Principles' },
  { to: '/projects', label: 'Projects' },
  { to: '/field-notes', label: 'Field Notes' },
  { to: '/join', label: 'Join' },
]

const menuOpen = ref(false)
const route = useRoute()

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

watch(
  () => route.path,
  () => {
    closeMenu()
  },
)

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})
</script>

<template>
  <div class="site">
    <header class="site-header">
      <RouterLink to="/" class="site-logo" @click="closeMenu">
        Our Tech Collective
      </RouterLink>

      <PixelMenuToggle :open="menuOpen" @toggle="toggleMenu" />

      <nav class="site-nav" aria-label="Main">
        <ul>
          <li v-for="item in navItems" :key="item.to">
            <RouterLink :to="item.to">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </header>

    <nav
      id="site-mobile-nav"
      class="site-nav-mobile"
      :class="{ 'site-nav-mobile--open': menuOpen }"
      aria-label="Mobile"
    >
      <ul>
        <li v-for="item in navItems" :key="item.to">
          <RouterLink :to="item.to" @click="closeMenu">
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
      <RouterLink to="/" class="site-nav-mobile-logo" @click="closeMenu">
        <img
          :src="logoUrl"
          alt="Our Tech Collective"
          class="site-footer-logo"
          width="80"
          height="80"
        />
      </RouterLink>
    </nav>

    <main class="site-main">
      <RouterView />
    </main>

    <footer class="site-footer">
      <img
        :src="logoUrl"
        alt="Our Tech Collective"
        class="site-footer-logo"
        width="80"
        height="80"
      />
      <p>Building technology for people, not extraction.</p>
      <p class="site-footer-founded">Founded June 2026.</p>
    </footer>
  </div>
</template>
