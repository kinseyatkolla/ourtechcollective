<script setup>
import { principles } from '../data/principles'
</script>

<template>
  <article class="page">
    <header class="page-header">
      <h1>Founding Principles</h1>
    </header>

    <div class="prose">
      <p>We believe technology should serve the people who depend on it.</p>
      <p>
        <span class="text-highlight"
          >Too much of modern technology is optimized for extraction: extracting
          attention, extracting data, extracting labor, and extracting wealth.
          We believe there is another path.</span
        >
      </p>
      <p>
        Our goal is to build technology that is accountable to the communities
        that use it and beneficial to the people who help create it.
      </p>
    </div>

    <section class="section">
      <article
        v-for="(principle, index) in principles"
        :key="index"
        class="principle"
      >
        <h3>{{ principle.title }}</h3>
        <p>{{ principle.body }}</p>
      </article>
    </section>
  </article>
</template>
