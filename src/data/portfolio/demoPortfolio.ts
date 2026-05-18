// Demo portfolio items — shown as the initial state before the student saves anything.
// Once the student saves real items via localStorage, those appear alongside these.

export const portfolioItems = {
  vocabularyGlossary: [
    {
      word: 'facilitate',
      definition: 'make an action or process easier',
      example: 'The teacher facilitated our group discussion.',
      sourceTask: 'Vocabulary Week 1 Set 1',
      savedDate: '2025-12-15',
    },
    {
      word: 'collaborate',
      definition: 'work jointly on an activity',
      example: 'We collaborated on the research project.',
      sourceTask: 'Vocabulary Week 1 Set 1',
      savedDate: '2025-12-15',
    },
    {
      word: 'transition',
      definition: 'the process of changing from one state to another',
      example: 'University is a major transition in life.',
      sourceTask: 'Intensive Reading Week 1',
      savedDate: '2025-12-20',
    },
    {
      word: 'articulate',
      definition: 'express thoughts clearly in words',
      example: 'She articulated her argument very well.',
      sourceTask: 'Vocabulary Week 1 Set 1',
      savedDate: '2025-12-15',
    },
    {
      word: 'self-directed',
      definition: 'guided by one\'s own decisions rather than external instruction',
      example: 'University requires self-directed learning.',
      sourceTask: 'Intensive Reading Week 1',
      savedDate: '2025-12-20',
    },
  ],
  phrasalExpressions: [
    {
      phrase: 'take responsibility for',
      meaning: 'be accountable for something',
      example: 'Students must take responsibility for their own study.',
      savedDate: '2025-12-18',
    },
    {
      phrase: 'seek help',
      meaning: 'actively look for assistance',
      example: "Don't hesitate to seek help when you need it.",
      savedDate: '2025-12-20',
    },
    {
      phrase: 'manage time effectively',
      meaning: 'use time wisely and productively',
      example: "I'm learning to manage my time effectively.",
      savedDate: '2025-12-22',
    },
  ],
  relearningQueue: [
    { word: 'elaborate', difficulty: 'high',   lastSeen: '2025-12-15', nextReview: '2025-12-29' },
    { word: 'negotiate', difficulty: 'medium', lastSeen: '2025-12-16', nextReview: '2025-12-27' },
  ],
  writingSamples: [
    {
      title:   'My Learning Goals',
      week:    1,
      date:    '2025-12-08',
      preview: 'As I prepare for university, one of my main goals is to improve my academic writing skills. I want to learn how to...',
      level:   1,
    },
    {
      title:   'A Challenge I Face',
      week:    1,
      date:    '2025-12-22',
      preview: 'Managing time independently is one of the biggest challenges I expect to face. Unlike high school, university requires...',
      level:   1,
    },
  ],
  speakingSamples: [
    { title: 'Week 1 Radio Show: Why I Chose This University', week: 1, date: '2025-12-15', duration: '2:34', level: 1 },
    { title: 'Week 1 Radio Show: A Person I Admire',           week: 1, date: '2025-12-22', duration: '3:01', level: 1 },
  ],
};
