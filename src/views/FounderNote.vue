<script setup>
import { ref } from 'vue'
import { formatFieldNoteDate } from '../data/fieldNotes'

const publishedDate = '2026-06-24'
const email = 'kinsey@our-tech-collective.com'
const copied = ref(false)
let copiedTimer

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    window.prompt('Copy this email address:', email)
  }
}
</script>

<template>
  <article class="page">
    <header class="page-header">
      <h1>A Note from the Founder</h1>
      <time class="post-date" :datetime="publishedDate">
        {{ formatFieldNoteDate(publishedDate) }}
      </time>
    </header>

    <div class="prose">
      <p>
        Hi, I'm
        <a href="https://kinsey.info" target="_blank" rel="noopener noreferrer"
          >Kinsey</a
        >.
      </p>
      <p>I'm a software developer, designer, artist, and perpetual maker.</p>
      <p>
        Over the last decade I've helped build software for organizations large
        and small, from enterprise applications to community projects. Along the
        way I've watched the internet become increasingly centralized, optimized
        for growth, and disconnected from the people who depend on it.
      </p>
      <p>
        At the same time, I've spent much of my life in creative communities:
        artists, writers, makers, musicians, organizers, and small business
        owners. These communities create enormous value, but often have little
        influence over the platforms they help sustain.
      </p>
      <p>
        <span class="text-highlight"
          >The question that eventually led to Our Tech Collective was
          simple:</span
        >
      </p>
      <p>
        <span class="text-highlight"
          >What would technology look like if the people who used it actually
          owned it?</span
        >
      </p>
      <p>I don't have a complete answer.</p>
      <p>In fact, I suspect no single person does.</p>
      <p>That's why this project exists.</p>
      <p>
        Our Tech Collective began as a place to gather ideas, research,
        experiments, and conversations around community ownership, democratic
        governance, creator participation, labor, and stewardship. Some of those
        ideas may become software projects. Some may become cooperatives. Some
        may remain unfinished thought experiments.
      </p>
      <p>The goal isn't to build a personal brand.</p>
      <p>The goal is to help explore alternatives.</p>
      <p>
        I believe technology can be more accountable, more democratic, and more
        human than many of the systems we've inherited.
      </p>
      <p>This project is my contribution to that conversation.</p>
      <p>
        If these questions resonate with you, I'd love for you to follow along,
        challenge assumptions, share ideas, and help imagine what comes next.
      </p>
      <p class="founder-signoff">
        — Kinsey<br />
        <button
          type="button"
          class="copy-email"
          :aria-label="copied ? 'Email copied' : `Copy ${email} to clipboard`"
          @click="copyEmail"
        >
          {{ copied ? 'Copied!' : email }}
        </button>
      </p>
    </div>
  </article>
</template>

<style scoped>
.founder-signoff {
  margin-top: var(--space-lg);
}

.copy-email {
  margin-top: var(--space-xs);
  padding: 0;
  font: inherit;
  color: var(--color-olive);
  background: none;
  border: none;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.15em;
  cursor: pointer;
}

.copy-email:hover {
  color: var(--color-olive-soft);
  text-decoration-color: var(--color-primary);
}
</style>
