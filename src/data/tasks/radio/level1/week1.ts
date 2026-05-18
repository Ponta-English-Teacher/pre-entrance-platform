// Radio Show Recording · Level 1 · Week 1
// Edit this file to change the Week 1 Radio Show task content.
//
// Fields rendered by the UI:
//   weeklyTopic, suggestedVocabulary, scriptPrompts, reflectionPrompts
// Data-only fields (not yet rendered):
//   instructions, usefulExpressions, practiceChecklist, keyVocabulary

export const radioL1W1 = {
  id: 'radio-l1-w1-first-month',
  type: 'Radio Show Recording' as const,
  title: 'My English Learning Story',
  level: 1,
  unit: 'Week 1 · Show',
  estimatedMinutes: 45,
  status: 'not-started' as const,
  savedToPortfolio: false,
  description:
    'Plan, write, and practise a short radio-style introduction about your English learning ' +
    'experience. Aim to speak naturally for 1 to 2 minutes.',
  weeklyTopic: 'My English Learning Story',
  instructions: [
    'Read the five script prompts below and decide what you want to say in each part.',
    'Write a short script using the prompts as a guide — you do not need to read it word for word.',
    'Practise saying your script aloud at least twice before recording.',
    'Use the record button to make your mock recording, then write a short reflection.',
  ],
  usefulExpressions: [
    "Hello, and welcome. Today I'd like to talk about ...",
    'One thing I find challenging about English is ...',
    'I want to improve my ability to ...',
    'I hope to become more confident when ...',
    'The reason I find this difficult is ...',
    'By the end of this course, I hope to ...',
    'Thank you for listening.',
  ],
  scriptPrompts: [
    'Opening: Greet your listeners and introduce your topic. Try: "Hello, and welcome. Today I\'d like to talk about my English learning story."',
    'Self-introduction: Say something brief about yourself and how long you have been learning English.',
    'Challenge: Describe one thing you find difficult — grammar, speaking, listening, or understanding meaning in context — and explain why.',
    'Goal: Explain what you most want to improve during this course and what it would mean to you to achieve it.',
    'Closing: End with a short message for your listeners. Try: "Thank you for listening. I hope you enjoyed my story."',
  ],
  practiceChecklist: [
    'Did I include all five parts: opening, introduction, challenge, goal, and closing?',
    'Did I use at least three vocabulary words from this week?',
    'Did my opening sound clear and friendly?',
    'Did I speak at a natural pace — not too fast, not too slow?',
    'Does my closing feel complete?',
  ],
  suggestedVocabulary: [
    'communication',
    'confidence',
    'structure',
    'meaning',
    'context',
    'fluency',
    'accuracy',
    'challenge',
    'improve',
    'expression',
  ],
  reflectionPrompts: [
    'Which vocabulary words from this week appeared naturally in your script?',
    'What felt comfortable when you spoke? What felt awkward or difficult?',
    'What would you say differently if you recorded again?',
  ],
  keyVocabulary: [
    'communication',
    'confidence',
    'structure',
    'meaning',
    'context',
    'fluency',
    'accuracy',
    'challenge',
    'improve',
    'expression',
    'reflect',
    'develop',
  ],
};
