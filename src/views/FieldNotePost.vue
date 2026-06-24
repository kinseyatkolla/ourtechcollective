<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getFieldNote, formatFieldNoteDate } from '../data/fieldNotes'

const route = useRoute()
const figUrl = 'https://figzine.app'

const note = computed(() => getFieldNote(route.params.slug))

function splitFigLinks(text) {
  const parts = []
  const regex = /\bFig\b/gi
  let lastIndex = 0
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, match.index) })
    }
    parts.push({ type: 'link', value: match[0] })
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) })
  }

  return parts.length ? parts : [{ type: 'text', value: text }]
}
</script>

<template>
  <article v-if="note" class="page">
    <header class="page-header">
      <p class="post-kicker">
        <RouterLink to="/field-notes">Field Notes</RouterLink>
      </p>
      <h1>{{ note.title }}</h1>
      <time v-if="note.date" class="post-date" :datetime="note.date">
        {{ formatFieldNoteDate(note.date) }}
      </time>
    </header>

    <div class="prose">
      <template v-if="note.content">
        <template v-for="(block, index) in note.content" :key="index">
          <p v-if="typeof block === 'string'">
            <template
              v-for="(part, partIndex) in splitFigLinks(block)"
              :key="partIndex"
            >
              <a
                v-if="part.type === 'link'"
                :href="figUrl"
                target="_blank"
                rel="noopener noreferrer"
                >{{ part.value }}</a
              >
              <template v-else>{{ part.value }}</template>
            </template>
          </p>
          <p v-else-if="block.highlight">
            <span class="text-highlight">
              <template
                v-for="(part, partIndex) in splitFigLinks(block.text)"
                :key="partIndex"
              >
                <a
                  v-if="part.type === 'link'"
                  :href="figUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  >{{ part.value }}</a
                >
                <template v-else>{{ part.value }}</template>
              </template>
            </span>
          </p>
          <p v-else>
            <strong>
              <template
                v-for="(part, partIndex) in splitFigLinks(block.text)"
                :key="partIndex"
              >
                <a
                  v-if="part.type === 'link'"
                  :href="figUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  >{{ part.value }}</a
                >
                <template v-else>{{ part.value }}</template>
              </template>
            </strong>
          </p>
        </template>
      </template>
      <p v-else><em>This note is coming soon.</em></p>
    </div>
  </article>

  <article v-else class="page">
    <header class="page-header">
      <h1>Not found</h1>
    </header>

    <div class="prose">
      <p>This field note doesn't exist yet.</p>
      <p><RouterLink to="/field-notes">Back to Field Notes</RouterLink></p>
    </div>
  </article>
</template>
