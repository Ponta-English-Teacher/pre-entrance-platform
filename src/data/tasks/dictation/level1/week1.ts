// Dictation · Level 1 · Week 1
// Edit this file to change the Week 1 Dictation task content.
//
// `items`     — required by UI; the correct sentences shown after Check is clicked.
// `itemNotes` — data-only parallel array; pedagogical note for each sentence (not yet rendered).

export const dictationL1W1 = {
  id: 'dictation-l1-w1-function-words',
  type: 'Dictation' as const,
  title: 'Listening to English Structure',
  level: 1,
  unit: 'Week 1 · Listening 1',
  estimatedMinutes: 25,
  status: 'not-started' as const,
  savedToPortfolio: false,
  description:
    'Train your ear to hear how English sentences are built — catch the small words and ' +
    'notice how meaning flows through structure.',
  instructions: [
    'Listen to each sentence and write exactly what you hear — do not skip small words.',
    'Click "Check" to see the correct sentence and compare it with what you wrote.',
    'Pay attention to what you missed: was it a function word, a contraction, or a connected sound?',
    'Listen again and try to identify the sentence pattern: subject + verb, or subject + verb + complement.',
  ],
  items: [
    'The students are working on their first assignment.',
    'She explained the meaning of the sentence very clearly.',
    'Could you explain what you mean by that?',
    'Understanding context helps you interpret language accurately.',
    'Good communication requires both confidence and clarity.',
    'The answer depends on the context of the sentence.',
    'Please read the passage again and focus on the structure.',
    'It is important to think about how words work together.',
    'Your goal this week is to develop your grammar awareness.',
    'Learning English well takes time and consistent practice.',
  ],
  itemNotes: [
    "Listen for the weak form of 'are' — in natural speech it often sounds like a short, unstressed 'uh'.",
    "'Of' is unstressed and often sounds like a quick 'ov' — it is one of the most commonly missed words.",
    "'Could you' often blends together in connected speech and can sound close to 'Couldja'.",
    "The subject is the whole phrase 'Understanding context' — a gerund phrase acting as a noun.",
    "'Both ... and ...' links two nouns as the object of 'requires' — listen for the rhythm between them.",
    "'Depends on' is a chunk — the 'on' is unstressed and connects directly to the next word.",
    "'And' links two commands — listen for where the first instruction ends and the second begins.",
    "'It is important to' is a very common pattern — each small word may be reduced in natural speech.",
    "'Is to' introduces the complement — this pattern means 'your goal = to develop ...'.",
    "'Well' modifies the whole phrase 'Learning English', not just 'English' — notice its position after the object.",
  ],
  keyVocabulary: [
    'context',
    'structure',
    'complement',
    'interpret',
    'confidence',
    'clarity',
    'accurately',
    'awareness',
    'consistent',
    'function word',
  ],
};
