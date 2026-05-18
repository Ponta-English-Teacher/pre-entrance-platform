// Translation Studio · Level 1 · Week 1
// Edit this file to change the Week 1 Translation task content.
//
// Direction: Japanese → English (student reads Japanese, types English).
//
// Field mapping (UI limitation — labels will mismatch until UI is updated):
//   phrase.english  → Japanese source sentence (displayed in the source panel)
//   phrase.japanese → Sample English translation (data-only; not rendered by UI)
//   phrase.note     → Translation point explanation (data-only; not rendered by UI)
//
// The UI currently shows the source panel labeled "English" and the input
// labeled "Your Japanese Translation" — both labels are inverted for J→E use.
// A future UI pass should update the labels and render the sample answer and note.

export const translationL1W1 = {
  id: 'translation-l1-w1-simple-sentences',
  type: 'Translation Studio' as const,
  title: 'Japanese to English: Making Meaning Explicit',
  level: 1,
  unit: 'Week 1 · Studio',
  estimatedMinutes: 30,
  status: 'not-started' as const,
  savedToPortfolio: false,
  description:
    'Translate Japanese sentences into natural English — not word for word, but meaning for meaning. ' +
    'Think about what English needs that Japanese can leave unsaid.',
  phrases: [
    {
      english:  '英語の文の構造を理解することが大切です。',
      japanese: 'It is important to understand the structure of an English sentence.',
      note:     'Japanese omits the subject here. English requires a formal subject — "It is important to ..." is the natural pattern.',
    },
    {
      english:  '分からないときは、先生に聞いてみましょう。',
      japanese: 'When you don\'t understand something, try asking your teacher.',
      note:     'Japanese uses the volitional 〜ましょう without a subject. English needs "you" or an imperative such as "try asking ...".',
    },
    {
      english:  '英語では、単語の順番がとても重要です。',
      japanese: 'In English, word order is very important.',
      note:     'Japanese puts the topic first naturally (英語では). English mirrors this with an adverbial opener: "In English, ...".',
    },
    {
      english:  '自信を持って英語を話せるようになりたい。',
      japanese: 'I want to be able to speak English with confidence.',
      note:     '自信を持つ literally means "to hold confidence". In English, "with confidence" or "confidently" is the natural expression.',
    },
    {
      english:  '文脈によって、単語の意味が変わることがある。',
      japanese: 'The meaning of a word can change depending on the context.',
      note:     '文脈によって ("depending on the context") is a circumstantial phrase. English uses "depending on" to express the same relationship.',
    },
    {
      english:  '自分の考えを英語でうまく伝えるのが難しい。',
      japanese: 'It is difficult to express my ideas clearly in English.',
      note:     '自分 ("oneself") becomes "my" in English. "It is difficult to ..." is again the natural formal structure for this type of sentence.',
    },
    {
      english:  '大学では、英語で授業が行われることもある。',
      japanese: 'At university, some classes are conducted in English.',
      note:     '授業が行われる uses the passive naturally in both languages. "Conducted" or "taught" sounds more natural than a literal translation.',
    },
    {
      english:  '少しずつ練習すれば、必ず英語が上手になります。',
      japanese: 'If you practise little by little, your English will definitely improve.',
      note:     '必ず ("definitely / certainly") is an adverb of certainty. Place it before the main verb in English for natural emphasis.',
    },
  ],
  keyVocabulary: [
    'structure',
    'context',
    'confidence',
    'express',
    'explicit',
    'word order',
    'formal subject',
    'passive voice',
    'literal',
    'implicit',
  ],
};
