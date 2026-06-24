import { supabase, supabaseConfigured, supabaseKeyInvalid, SUPABASE_KEY_ERROR } from './supabase'

const VOTER_KEY_STORAGE = 'otc-voter-key'

export const NEXT_PROJECT_POLL_ID = 'next-project'
export const OTHER_OPTION_ID = 'other'

export const pollOptions = [
  { id: 'music', label: 'A music listening/sharing app where musicians get a fair share' },
  { id: 'video', label: 'A short form video sharing app' },
  { id: 'marketplace', label: 'A communal marketplace' },
  { id: 'other', label: 'Something else', custom: true },
]

function getVoterKey() {
  let key = localStorage.getItem(VOTER_KEY_STORAGE)
  if (!key) {
    key = crypto.randomUUID()
    localStorage.setItem(VOTER_KEY_STORAGE, key)
  }
  return key
}

export async function fetchPollState(pollId) {
  if (supabaseKeyInvalid) {
    return {
      configured: false,
      counts: {},
      userVote: null,
      userCustomText: '',
      error: SUPABASE_KEY_ERROR,
    }
  }

  if (!supabaseConfigured || !supabase) {
    return {
      configured: false,
      counts: {},
      userVote: null,
      userCustomText: '',
      error: null,
    }
  }

  const voterKey = getVoterKey()

  const [resultsResponse, voteResponse] = await Promise.all([
    supabase.rpc('get_poll_results', { p_poll_id: pollId }),
    supabase
      .from('poll_votes')
      .select('option_id, custom_text')
      .eq('poll_id', pollId)
      .eq('voter_key', voterKey)
      .maybeSingle(),
  ])

  if (resultsResponse.error) {
    return {
      configured: true,
      counts: {},
      userVote: null,
      userCustomText: '',
      error: resultsResponse.error.message,
    }
  }

  if (voteResponse.error) {
    return {
      configured: true,
      counts: {},
      userVote: null,
      userCustomText: '',
      error: voteResponse.error.message,
    }
  }

  const counts = Object.fromEntries(
    (resultsResponse.data ?? []).map((row) => [row.option_id, Number(row.vote_count)]),
  )

  return {
    configured: true,
    counts,
    userVote: voteResponse.data?.option_id ?? null,
    userCustomText: voteResponse.data?.custom_text ?? '',
    error: null,
  }
}

export async function castPollVote(pollId, optionId, customText = null) {
  if (supabaseKeyInvalid) {
    return { error: SUPABASE_KEY_ERROR }
  }

  if (!supabaseConfigured || !supabase) {
    return { error: 'Supabase is not configured.' }
  }

  const voterKey = getVoterKey()

  const row = {
    poll_id: pollId,
    voter_key: voterKey,
    option_id: optionId,
    updated_at: new Date().toISOString(),
    custom_text: optionId === OTHER_OPTION_ID ? customText?.trim() || null : null,
  }

  const { error } = await supabase.from('poll_votes').upsert(row, {
    onConflict: 'poll_id,voter_key',
  })

  return { error: error?.message ?? null }
}

export function getPollLeaders(counts, options) {
  const totals = options.map((option) => ({
    id: option.id,
    count: counts[option.id] ?? 0,
  }))

  const maxCount = Math.max(0, ...totals.map((entry) => entry.count))
  if (maxCount === 0) return []

  return totals.filter((entry) => entry.count === maxCount).map((entry) => entry.id)
}

export function getPollLabel(optionId, customText = '') {
  if (optionId === OTHER_OPTION_ID) {
    return customText.trim()
      ? `Something else: ${customText.trim()}`
      : 'Something else'
  }

  return pollOptions.find((option) => option.id === optionId)?.label ?? optionId
}
