<script setup>
import { computed } from 'vue'
import {
  fieldNotes,
  formatFieldNoteDate,
  getNotePreview,
} from '../data/fieldNotes'

const notes = computed(() =>
  fieldNotes.map((note) => ({
    ...note,
    preview: getNotePreview(note),
  })),
)
</script>

<template>
  <article class="page">
    <header class="page-header">
      <h1>Field Notes</h1>
    </header>

    <div class="prose">
      <p>
        Observations, research, and unfinished thinking from our experiments
        in community-owned technology.
      </p>
    </div>

    <section class="section field-notes-list">
      <article
        v-for="note in notes"
        :key="note.slug"
        class="card field-note-card"
      >
        <h3>
          <RouterLink :to="`/field-notes/${note.slug}`">
            {{ note.title }}
          </RouterLink>
        </h3>
        <time
          v-if="note.date"
          class="field-note-card-date"
          :datetime="note.date"
        >
          {{ formatFieldNoteDate(note.date) }}
        </time>
        <p v-if="note.preview">
          {{ note.preview }}
          <RouterLink
            :to="`/field-notes/${note.slug}`"
            class="field-note-more"
          >
            ... more
          </RouterLink>
        </p>
        <p v-else><em>Coming soon.</em></p>
      </article>
    </section>
  </article>
</template>
