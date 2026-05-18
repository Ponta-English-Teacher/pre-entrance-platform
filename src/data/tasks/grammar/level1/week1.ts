// Grammar · Level 1 · Week 1
// Edit this file to change the Week 1 Grammar task content.

export const grammarL1W1 = {
  id: 'grammar-l1-w1-articles',
  type: 'Grammar' as const,
  title: 'Grammar Awareness: Words, Roles, and Sentence Structure',
  level: 1,
  unit: 'Week 1 · Unit 1',
  estimatedMinutes: 30,
  status: 'not-started' as const,
  savedToPortfolio: false,
  description:
    'Develop your ability to see how English sentences are built — how words take on different roles and work together to create meaning.',
  instructions: [
    'Read each sentence carefully before choosing your answer.',
    'Work through all 15 questions, focusing on the role each word or phrase plays.',
    'Check your answers and note any question types you found difficult.',
    'Add unfamiliar grammar terms to your Vocabulary Glossary.',
  ],
  questions: [
    // Part of speech by function
    {
      q: 'In "The nervous student opened her notes.", what role does "nervous" play?',
      options: [
        'It names a person',
        'It describes what the student is like',
        'It shows what the student did',
        'It tells us when the action happened',
      ],
      answer: 'It describes what the student is like',
    },
    {
      q: 'In "She reads articles online every day.", which word shows the action?',
      options: ['She', 'reads', 'articles', 'every'],
      answer: 'reads',
    },
    {
      q: 'In "The lecture started late.", which word names the thing that performed the action?',
      options: ['The', 'lecture', 'started', 'late'],
      answer: 'lecture',
    },

    // Subject / object / complement
    {
      q: '"University life is challenging." What is the role of "challenging" in this sentence?',
      options: [
        'It describes an action',
        'It names the subject',
        'It completes the meaning of the subject',
        'It is the object of the verb',
      ],
      answer: 'It completes the meaning of the subject',
    },
    {
      q: 'In "The tutor gave the students feedback.", what is "the students"?',
      options: [
        'The subject',
        'The direct object',
        'The indirect object',
        'A modifier',
      ],
      answer: 'The indirect object',
    },
    {
      q: 'In "Students find the workload heavy.", what is "heavy"?',
      options: [
        'An adverb modifying the verb',
        'The subject complement',
        'An object complement',
        'The direct object',
      ],
      answer: 'An object complement',
    },

    // Sentence pattern awareness
    {
      q: 'Which sentence follows the pattern Subject + Verb (no object or complement)?',
      options: [
        'He submitted the assignment.',
        'The results seemed unexpected.',
        'The alarm rang.',
        'She gave him her notes.',
      ],
      answer: 'The alarm rang.',
    },
    {
      q: '"The results seemed unexpected." Which sentence pattern does this follow?',
      options: [
        'Subject + Verb',
        'Subject + Verb + Object',
        'Subject + Verb + Complement',
        'Subject + Verb + Indirect Object + Direct Object',
      ],
      answer: 'Subject + Verb + Complement',
    },
    {
      q: 'In "They sent her the report.", which is the direct object?',
      options: ['They', 'her', 'the report', 'sent'],
      answer: 'the report',
    },

    // Modifier awareness
    {
      q: 'In "She submitted a carefully written report.", what does "carefully" modify?',
      options: ['She', 'submitted', 'written', 'report'],
      answer: 'written',
    },
    {
      q: 'In "He spoke extremely clearly.", what does "extremely" modify?',
      options: ['He', 'spoke', 'clearly', 'the whole action'],
      answer: 'clearly',
    },
    {
      q: '"The student who sits in the front row always asks questions." What does "who sits in the front row" do?',
      options: [
        'It acts as the main verb',
        'It modifies "the student"',
        'It modifies "always"',
        'It tells us when the student asks questions',
      ],
      answer: 'It modifies "the student"',
    },

    // Structure and meaning
    {
      q: '"Although she studied hard, she didn\'t pass the exam." What is the relationship between the two parts?',
      options: ['Cause and effect', 'Contrast', 'Addition', 'Time sequence'],
      answer: 'Contrast',
    },
    {
      q: 'Which sentence has a different grammatical structure from the other three?',
      options: [
        'She studies linguistics.',
        'He writes essays.',
        'They read the textbook.',
        'The class was interesting.',
      ],
      answer: 'The class was interesting.',
    },
    {
      q: '"To succeed at university, students must manage their time carefully." What is the purpose of "To succeed at university"?',
      options: [
        'It names who will succeed',
        'It describes the students',
        'It tells us when students manage their time',
        'It explains the goal or reason for the action',
      ],
      answer: 'It explains the goal or reason for the action',
    },
  ],
  keyVocabulary: [
    'subject',
    'verb',
    'object',
    'complement',
    'modifier',
    'noun',
    'adjective',
    'adverb',
    'direct object',
    'indirect object',
    'sentence pattern',
    'clause',
    'part of speech',
  ],
};
