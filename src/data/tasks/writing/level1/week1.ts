// Guided Writing · Level 1 · Week 1
// Edit this file to change the Week 1 Writing task content.
//
// Note: the UI renders `modelSentences` as the sentence-starter section.
// `sentenceStarters` holds the same content for future UI refactoring.
// `instructions` and `suggestedStructure` are data-only — not yet rendered.

export const writingL1W1 = {
  id: 'writing-l1-w1-paragraph',
  type: 'Guided Writing' as const,
  title: 'My English Learning Experience',
  level: 1,
  unit: 'Week 1 · Writing',
  estimatedMinutes: 35,
  status: 'not-started' as const,
  savedToPortfolio: false,
  description:
    'Reflect on your experience learning English — what you find challenging, what you feel ' +
    'confident about, and what you hope to develop during this course.',
  instructions: [
    'Read the prompt carefully and think before you start writing.',
    'There is no right or wrong answer — write honestly about your own experience.',
    'Use the sentence starters below if you are not sure how to begin.',
    'Aim for 80 to 120 words.',
  ],
  writingPrompt:
    'Think about your experience learning English so far. What have you found most ' +
    'challenging — grammar, speaking, listening, or understanding meaning in context? ' +
    'Describe one difficulty you have faced and explain what kind of English ability ' +
    'you most want to develop during this course. Aim for 80 to 120 words.',
  sentenceStarters: [
    'One aspect of English I have always found challenging is ...',
    'When I try to communicate in English, I sometimes ...',
    'I feel most confident when ...',
    'I think the reason I struggle with [grammar / speaking / listening] is ...',
    'By the end of this course, I hope to ...',
  ],
  modelSentences: [
    'One aspect of English I have always found challenging is ...',
    'When I try to communicate in English, I sometimes ...',
    'I feel most confident when ...',
    'I think the reason I struggle with [grammar / speaking / listening] is ...',
    'By the end of this course, I hope to ...',
  ],
  suggestedStructure: [
    'Sentence 1–2: Introduce your general feeling about learning English.',
    'Sentence 3–4: Describe one specific challenge you have faced.',
    'Sentence 5–6: Mention something you feel more confident about.',
    'Sentence 7–8: State what you most want to improve in this course.',
  ],
  targetWordCount: 100,
  keyVocabulary: [
    'communicate',
    'structure',
    'confident',
    'express',
    'interpret',
    'context',
    'meaning',
    'challenge',
    'improve',
    'fluency',
    'accuracy',
    'reflect',
    'develop',
  ],
};
