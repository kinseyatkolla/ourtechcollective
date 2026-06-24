export const fieldNotes = [
  {
    slug: 'worker-ownership',
    title: "Why I'm Interested in Worker Ownership",
    date: '2026-06-17',
    content: [
      'Most of my adult life has been spent building things with other people.',
      "I've worked at startups, agencies, small businesses, nonprofits, and community organizations. In almost every case, the success of a project depended on far more people than the ones whose names appeared on the paperwork.",
      'Designers shape products. Developers build them. Customer support workers keep them running. Moderators maintain communities. Fulfillment teams pack boxes. Creators attract audiences. Users contribute value simply by participating.',
      'And yet ownership is often concentrated in the hands of a very small number of people.',
      'The standard explanation is that founders take the risk, therefore founders receive the reward.',
      "There's some truth to that. Starting things is difficult. Taking financial risk matters.",
      "But I've become increasingly interested in a different question:",
      { strong: true, text: 'What happens after the risk?' },
      'What happens when a platform succeeds because thousands of people contribute to it over many years? What happens when workers become essential to its operation? What happens when entire communities help create its value?',
      'Should ownership remain concentrated forever?',
      "I don't know exactly where the line should be drawn, but I'm increasingly convinced that ownership should be more closely connected to contribution than our current systems allow.",
      "This doesn't necessarily mean everyone owns everything equally.",
      'It does mean I believe we should experiment with structures that allow workers, creators, and communities to participate more meaningfully in the systems they help build.',
      'The more important a piece of technology becomes to a community, the more interested I become in the question of who owns it.',
    ],
  },
  {
    slug: 'creator-royalties',
    title: 'Thinking Through Creator Royalties',
    date: '2026-06-21',
    content: [
      'One of the questions that led me to start building Fig was surprisingly simple:',
      {
        strong: true,
        text: 'Why do social platforms need creators more than creators need social platforms, yet creators rarely share in platform ownership or profits?',
      },
      'Most social platforms depend entirely on user-generated content.',
      'Without creators, there is no feed.',
      { highlight: true, text: 'Without photographers, writers, artists, musicians, educators, comedians, and hobbyists, there is nothing to consume.' },
      'And yet the relationship is often structured as a trade:',
      'You provide content.',
      'The platform provides distribution.',
      'Sometimes that trade is worthwhile.',
      "Sometimes it isn't.",
      'What interests me is whether there are alternatives.',
      'Could creators share directly in platform revenue?',
      'Could participation generate ownership?',
      'Could communities collectively decide how value should be distributed?',
      'These questions become even more complicated when you move beyond large influencers.',
      "I don't want a future where only the biggest creators are rewarded.",
      "But I also don't want a system that generates pennies for thousands of people while creating enormous administrative complexity.",
      'At the moment I have more questions than answers.',
      'How should contribution be measured?',
      'How should value be distributed?',
      'What role should audiences play?',
      'What role should workers play?',
      'What role should ownership play?',
      'Fig is, in part, an attempt to explore those questions in public.',
      "I'm less interested in optimizing creator monetization than I am in rethinking the relationship between platforms and the people who make them valuable.",
    ],
  },
  {
    slug: 'democratic-social-network',
    title: 'Can a Social Network Be Democratically Governed?',
    date: '2026-06-24',
    content: [
      'This might be the question that started everything.',
      { highlight: true, text: 'Social networks have become some of the most influential institutions in modern life.' },
      'They shape culture.',
      'They influence elections.',
      'They determine which voices are amplified and which are ignored.',
      'They affect how communities form, communicate, and organize.',
      'Yet most social networks are governed much like private kingdoms.',
      'A small group of executives makes decisions.',
      'Users adapt.',
      'When policies change, users have little recourse beyond leaving.',
      "I've started wondering whether that arrangement is inevitable.",
      'Could users vote on some decisions?',
      'Should they?',
      'Which decisions require expertise and which decisions belong to the community?',
      'How should moderation work?',
      'How should disagreements be resolved?',
      'How do you prevent democratic systems from being captured by the loudest voices?',
      'How do you balance participation with practicality?',
      'The more I think about these questions, the less I believe the choice is between complete centralization and direct democracy.',
      'There may be a middle ground.',
      "Cities don't ask citizens to vote on every operational decision. Cooperatives don't put every detail up for debate. Successful institutions often combine professional management with democratic accountability.",
      'Perhaps social networks could do the same.',
      "I don't know what a democratically governed social network looks like yet.",
      'But given how much influence these platforms have over our lives, it seems worth asking whether the people who depend on them deserve a greater voice in their future.',
    ],
  },
  // TODO: add soon
  // {
  //   slug: 'building-fig',
  //   title: 'What I learned building Fig',
  // },
  // {
  //   slug: 'cooperative-structures',
  //   title: 'Research on cooperative business structures',
  // },
  // {
  //   slug: 'acquisition-isnt-the-goal',
  //   title: "Why acquisition isn't the goal",
  // },
]

export function getFieldNote(slug) {
  return fieldNotes.find((note) => note.slug === slug)
}

function blockText(block) {
  return typeof block === 'string' ? block : block.text
}

export function getNotePreview(note, sentenceCount = 2) {
  if (!note.content?.length) return ''

  let text = ''
  for (const block of note.content) {
    text += (text ? ' ' : '') + blockText(block)
    const sentences =
      text.match(/[^.!?]+[.!?]+/g)?.map((sentence) => sentence.trim()) ?? []
    if (sentences.length >= sentenceCount) {
      return sentences.slice(0, sentenceCount).join(' ')
    }
  }

  return text.trim()
}

export function formatFieldNoteDate(iso) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(`${iso}T12:00:00`))
}
