<script setup>
import { computed, onMounted, ref } from 'vue'
import {
  NEXT_PROJECT_POLL_ID,
  OTHER_OPTION_ID,
  castPollVote,
  fetchPollState,
  getPollLabel,
  getPollLeaders,
  pollOptions,
} from '../lib/poll'

const counts = ref({})
const selected = ref('')
const customIdea = ref('')
const userVote = ref(null)
const userCustomText = ref('')
const loading = ref(true)
const saving = ref(false)
const configured = ref(false)
const pollAvailable = ref(false)
const error = ref(null)

const leaders = computed(() => getPollLeaders(counts.value, pollOptions))

const leaderLabel = computed(() => {
  if (leaders.value.length === 0) return null
  if (leaders.value.length === 1) return getPollLabel(leaders.value[0])
  return leaders.value.map((id) => getPollLabel(id)).join(' · ')
})

const totalVotes = computed(() =>
  pollOptions.reduce((sum, option) => sum + (counts.value[option.id] ?? 0), 0),
)

const yourVoteLabel = computed(() =>
  getPollLabel(userVote.value, userCustomText.value),
)

const otherIdeaSubmitted = computed(
  () =>
    userVote.value === OTHER_OPTION_ID && Boolean(userCustomText.value.trim()),
)

const customIdeaPreview = computed(() => {
  const text = userCustomText.value.trim()
  if (!text) return ''
  if (text.length <= 20) return text
  return `${text.slice(0, 20)}…`
})

const showCustomIdeaForm = computed(
  () => selected.value === OTHER_OPTION_ID && !otherIdeaSubmitted.value,
)

async function loadPoll() {
  loading.value = true
  error.value = null

  const state = await fetchPollState(NEXT_PROJECT_POLL_ID)
  configured.value = state.configured
  counts.value = state.counts
  userVote.value = state.userVote
  userCustomText.value = state.userCustomText
  selected.value = state.userVote ?? ''
  customIdea.value = state.userCustomText ?? ''
  error.value = state.error
  if (state.configured && !state.error) {
    pollAvailable.value = true
  }
  loading.value = false
}

async function saveVote(optionId, customText = null) {
  saving.value = true
  error.value = null

  const result = await castPollVote(NEXT_PROJECT_POLL_ID, optionId, customText)

  if (result.error) {
    error.value = result.error
    selected.value = userVote.value ?? ''
    customIdea.value = userCustomText.value
    saving.value = false
    return false
  }

  userVote.value = optionId
  userCustomText.value =
    optionId === OTHER_OPTION_ID ? customText?.trim() || '' : ''
  await loadPoll()
  saving.value = false
  return true
}

async function onVoteChange(optionId) {
  if (saving.value) return

  selected.value = optionId
  error.value = null

  if (optionId === OTHER_OPTION_ID) {
    customIdea.value = userCustomText.value
    return
  }

  if (optionId === userVote.value) return

  await saveVote(optionId)
}

async function submitCustomIdea() {
  if (saving.value) return

  const idea = customIdea.value.trim()
  if (idea.length < 3) {
    error.value = 'Please share your idea in a few words.'
    return
  }

  if (userVote.value === OTHER_OPTION_ID && idea === userCustomText.value) return

  selected.value = OTHER_OPTION_ID
  await saveVote(OTHER_OPTION_ID, idea)
}

onMounted(loadPoll)
</script>

<template>
  <article class="page">
    <header class="page-header">
      <h1>Projects</h1>
    </header>

    <div class="prose">
      <p>
        Experiments in community-owned technology, developed and tested in
        public.
      </p>
    </div>

    <section class="section">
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

    <section v-if="pollAvailable" class="section">
      <h2>What should we build next?</h2>

      <p v-if="userVote && totalVotes > 0 && leaderLabel" class="poll-leader">
        Currently leading:
        <strong>{{ leaderLabel }}</strong>
      </p>

      <form class="poll" @submit.prevent="submitCustomIdea">
        <fieldset class="poll-options" :disabled="saving">
          <legend class="visually-hidden">What should we build next?</legend>
          <template v-for="option in pollOptions" :key="option.id">
            <div
              v-if="option.custom"
              class="poll-option-block"
              :class="{
                'poll-option-block--selected': selected === option.id,
                'poll-option-block--leading':
                  userVote && leaders.includes(option.id) && totalVotes > 0,
              }"
            >
              <label class="poll-option poll-option--in-block">
                <input
                  :checked="selected === option.id"
                  type="radio"
                  name="next-project"
                  :value="option.id"
                  @change="onVoteChange(option.id)"
                />
                <span class="poll-option-content">
                  <span class="poll-option-label">{{ option.label }}</span>
                  <span
                    v-if="otherIdeaSubmitted && selected === option.id"
                    class="poll-option-idea-preview"
                  >
                    {{ customIdeaPreview }}
                  </span>
                </span>
                <span v-if="userVote" class="poll-option-count">
                  {{ counts[option.id] ?? 0 }}
                  {{ (counts[option.id] ?? 0) === 1 ? 'vote' : 'votes' }}
                </span>
              </label>

              <div v-if="showCustomIdeaForm" class="poll-custom poll-custom--in-block">
                <label class="poll-custom-label" for="poll-custom-idea">
                  What's your idea?
                </label>
                <textarea
                  id="poll-custom-idea"
                  v-model="customIdea"
                  class="poll-custom-input"
                  rows="3"
                  placeholder="Tell us what you'd like to see us build…"
                  :disabled="saving"
                />
                <button
                  type="submit"
                  class="poll-custom-submit"
                  :disabled="saving || customIdea.trim().length < 3"
                >
                  Submit idea
                </button>
              </div>
            </div>

            <label
              v-else
              class="poll-option"
              :class="{
                'poll-option--selected': selected === option.id,
                'poll-option--leading':
                  userVote && leaders.includes(option.id) && totalVotes > 0,
              }"
            >
              <input
                :checked="selected === option.id"
                type="radio"
                name="next-project"
                :value="option.id"
                @change="onVoteChange(option.id)"
              />
              <span class="poll-option-label">{{ option.label }}</span>
              <span v-if="userVote" class="poll-option-count">
                {{ counts[option.id] ?? 0 }}
                {{ (counts[option.id] ?? 0) === 1 ? 'vote' : 'votes' }}
              </span>
            </label>
          </template>
        </fieldset>
      </form>

      <p v-if="userVote" class="poll-your-vote">
        Your vote: {{ yourVoteLabel }}
      </p>
      <p v-else class="poll-status">Select an option to vote.</p>

      <p v-if="saving" class="poll-status">Saving…</p>
      <p v-if="error" class="poll-error">{{ error }}</p>
    </section>
  </article>
</template>
