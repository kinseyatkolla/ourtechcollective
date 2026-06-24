<script setup>
const questions = [
  "What would a user-owned social network look like?",
  "How should creators share in the value they help generate?",
  "What decisions should communities make for themselves?",
  "Can technology be designed for people rather than engagement metrics?",
  "What happens when acquisition is not the goal?",
];

const readMore = [
  { to: "/about", label: "About" },
  { to: "/founder-note", label: "A Note from the Founder" },
  { to: "/founding-principles", label: "Founding Principles" },
  { to: "/projects", label: "Projects" },
  { to: "/field-notes", label: "Field Notes" },
  { to: "/join", label: "Join the Conversation" },
];
</script>

<template>
  <article class="page">
    <header class="page-header">
      <h1>our tech collective</h1>
      <h2 class="lede">
        What would technology look like if the people who used it actually owned
        it?
      </h2>
    </header>

    <div class="prose">
      <p>
        Most digital platforms are governed by founders, executives, and
        investors.
      </p>
      <p>
        The communities that create the value — users, creators, moderators,
        developers, and workers — rarely have meaningful influence over the
        systems they help sustain.
      </p>
      <p>We think there may be another way.</p>
      <p>
        <span class="text-highlight"
          >Our Tech Collective is an exploration of community-owned technology:
          software that is accountable to the people who depend on it.</span
        >
      </p>
      <p>
        We're interested in questions of ownership, governance, creator
        participation, labor, transparency, and long-term stewardship.
      </p>
      <p>Some of our questions include:</p>
      <ul>
        <li v-for="(question, index) in questions" :key="index">
          {{ question }}
        </li>
      </ul>
      <p>We don't have all the answers.</p>
      <p>We're building experiments to help find them.</p>
    </div>

    <section class="section">
      <h2>Current Experiments</h2>
      <a
        href="https://figzine.app"
        class="card card-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <h3>Fig</h3>
        <p>
          A social publishing platform that turns your feed into a printed
          zine. Exploring creator participation, community ownership, and
          alternatives to engagement-driven social media.
        </p>
      </a>
      <p class="text-warm"><em>(More projects coming soon.)</em></p>
    </section>

    <section class="section">
      <h2>Read More</h2>
      <ul class="link-list">
        <li v-for="link in readMore" :key="link.to">
          <RouterLink :to="link.to">{{ link.label }}</RouterLink>
        </li>
      </ul>
    </section>
  </article>
</template>
