<script setup>
const questions = [
  'What would a user-owned social network look like?',
  'How should creators participate in the value they help generate?',
  'What decisions should communities make for themselves?',
  'How can technology remain accountable to the people most affected by it?',
  'What alternatives exist to venture-backed growth and acquisition-driven business models?',
]
</script>

<template>
  <article class="page">
    <header class="page-header">
      <h1>About</h1>
    </header>

    <div class="prose">
      <p>Our Tech Collective is an experiment.</p>
      <p>It began with a simple question:</p>
      <p>
        <strong
          >What would technology look like if it were owned and governed by
          the people who use it?</strong
        >
      </p>
      <p>
        Many of the digital spaces we rely on every day are controlled by a small
        number of companies whose incentives are often disconnected from the
        needs of their communities. Platforms grow, investors demand returns,
        algorithms optimize for engagement, and users have little say in the
        systems that shape their lives.
      </p>
      <p>We believe there may be another path.</p>
      <p>
        Our Tech Collective is an exploration of community ownership,
        democratic governance, creator participation, and long-term
        stewardship. We are interested in building technology that serves
        people rather than extracting value from them.
      </p>
      <p>Today, this project is small.</p>
      <p>
        It is a collection of notes, conversations, experiments, and software
        projects being developed and tested in public. Some ideas may become
        products. Some may become cooperatives. Some may remain unfinished
        thought experiments. All of them are attempts to imagine healthier
        relationships between technology, labor, ownership, and community.
      </p>
      <p>We are particularly interested in questions such as:</p>
      <ul>
        <li v-for="(question, index) in questions" :key="index">
          {{ question }}
        </li>
      </ul>
      <p>We do not claim to have all the answers.</p>
      <p>In fact, the purpose of this project is to ask better questions.</p>
      <p>
        If you're interested in cooperative ownership, democratic governance,
        digital commons, creator economies, mutual aid, labor rights, community
        stewardship, or simply building technology differently, you're invited
        to follow along.
      </p>
      <p>This is the beginning of an ongoing conversation.</p>
      <p>And hopefully, over time, something we build together.</p>
    </div>
  </article>
</template>
