// Intensive Reading · Level 1 · Week 1
// Edit this file to change the Week 1 Reading task content.

export const readingL1W1 = {
  id: 'reading-l1-w1-learning-environment',
  type: 'Intensive Reading' as const,
  title: 'Why English Structure Matters',
  level: 1,
  unit: 'Week 1 · Reading 1',
  estimatedMinutes: 40,
  status: 'not-started' as const,
  savedToPortfolio: false,
  description:
    'Read a short passage about how English sentence structure creates meaning, with vocabulary support and comprehension questions.',
  passage:
    'When you read or listen to English, your brain does not process one word at a time. ' +
    'It looks for patterns — groups of words that work together to create meaning. ' +
    'Understanding these patterns is what grammar awareness is about.\n\n' +
    'Every English sentence has a basic structure. At minimum, there is a subject (who or what ' +
    'does something) and a verb (what happens). Many sentences also include an object (what ' +
    'receives the action) or a complement (a word that completes the meaning of the subject). ' +
    'When you can identify these parts, reading becomes clearer and faster.\n\n' +
    'Words in English can change their role depending on where they appear. For example, the ' +
    'word "light" can be a noun ("The light is bright."), an adjective ("She carried a light bag."), ' +
    'or a verb ("Please light the candle."). Context and position — not the word itself — ' +
    'determine its meaning and function.\n\n' +
    'This is why structure matters. If you focus only on individual words, you will often misread ' +
    'a sentence. But if you train yourself to see how words connect and what role each one plays, ' +
    'your understanding of written English will improve significantly — and so will your confidence ' +
    'in using it.',
  difficultSentence:
    'Context and position — not the word itself — determine its meaning and function.',
  vocabularySupport: [
    { word: 'process',      definition: 'to handle or interpret information step by step' },
    { word: 'pattern',      definition: 'a recognizable arrangement of words or elements' },
    { word: 'complement',   definition: 'a word or phrase that completes the meaning of another' },
    { word: 'identify',     definition: 'to recognize and name something correctly' },
    { word: 'function',     definition: 'the role a word or phrase plays in a sentence' },
    { word: 'individual',   definition: 'single; considered separately from others' },
    { word: 'significantly', definition: 'by a large or meaningful amount' },
  ],
  comprehensionQuestions: [
    {
      q: 'According to the passage, what does your brain look for when reading English?',
      options: [
        'Individual words, one at a time',
        'Patterns of words working together',
        'Formal grammar rules',
        'The longest sentences in the text',
      ],
      answer: 'Patterns of words working together',
    },
    {
      q: 'What does the passage say is the minimum structure of an English sentence?',
      options: [
        'A subject and a complement',
        'A verb and an object',
        'A subject and a verb',
        'A noun and an adjective',
      ],
      answer: 'A subject and a verb',
    },
    {
      q: 'Why does the passage use the word "light" as an example?',
      options: [
        'To explain that short words are easier to learn',
        'To show that a word\'s role depends on its context and position',
        'To teach vocabulary about everyday objects',
        'To explain the difference between countable and uncountable nouns',
      ],
      answer: 'To show that a word\'s role depends on its context and position',
    },
    {
      q: 'According to the passage, what happens when you focus only on individual words?',
      options: [
        'You read more slowly but accurately',
        'You will often misread a sentence',
        'You understand grammar rules better',
        'You improve your vocabulary faster',
      ],
      answer: 'You will often misread a sentence',
    },
    {
      q: 'What is the main idea of this passage?',
      options: [
        'English vocabulary is more important than sentence structure',
        'Grammar rules are the same in every language',
        'Understanding sentence structure helps you read more accurately and confidently',
        'University students do not need to study grammar formally',
      ],
      answer: 'Understanding sentence structure helps you read more accurately and confidently',
    },
  ],
  keyVocabulary: [
    'structure',
    'subject',
    'verb',
    'object',
    'complement',
    'pattern',
    'function',
    'context',
  ],
};
