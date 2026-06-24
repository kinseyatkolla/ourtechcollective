<script setup>
const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/founding-principles', label: 'Principles' },
  { to: '/projects', label: 'Projects' },
  { to: '/join', label: 'Join' },
]
</script>

<template>
  <div class="site">
    <header class="site-header">
      <RouterLink to="/" class="site-logo">Our Tech Collective</RouterLink>
      <nav class="site-nav" aria-label="Main">
        <ul>
          <li v-for="item in navItems" :key="item.to">
            <RouterLink :to="item.to">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </header>

    <main class="site-main">
      <RouterView />
    </main>

    <footer class="site-footer">
      <p>Building technology for people, not extraction.</p>
    </footer>
  </div>
</template>
