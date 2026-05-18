/**
 * Master Vocabulary Source
 *
 * This is the single source of truth for all platform vocabulary.
 * Activity systems (vocab-shooter, flashcards, dictation, writing, etc.)
 * should import from here rather than maintaining their own word lists.
 *
 * levelBand:
 *   1 — high-frequency, most learners at this level already know it
 *   2 — common academic vocabulary, core target range (1000–1500)
 *   3 — less frequent but important for university academic English
 *
 * IDs: v0001 – v9999  (add new entries at the end; never reuse an ID)
 */

export interface VocabEntry {
  id:          string;          // 'v0001'
  word:        string;          // 'structure'
  japanese:    string;          // '構造'
  pos:         string;          // 'noun' | 'verb' | 'adjective' | 'adverb' | 'noun / verb'
  levelBand:   1 | 2 | 3;
  coreMeaning: string;          // one-line definition in simple English
  examples:    [string, string]; // two example sentences; index [0] used by the shooter
  relatedWords: string[];        // inflections, derivatives, collocations
  tags:        string[];         // for filtering by activity, skill, or theme
}

// ─────────────────────────────────────────────────────────────────────────────
// Pilot set — 30 entries  (Week 1 theme: communication, structure, learning,
//                          meaning, context, academic preparation)
// ─────────────────────────────────────────────────────────────────────────────

export const MASTER_VOCABULARY: VocabEntry[] = [

  // ── v0001–v0006  Shooter Week 1 subset ───────────────────────────────────

  {
    id: 'v0001', word: 'structure', japanese: '構造', pos: 'noun', levelBand: 2,
    coreMeaning: 'the way parts are organized to form a whole',
    examples: [
      'Sentence structure determines how meaning flows.',
      'Understanding the structure of a paragraph helps you read faster.',
    ],
    relatedWords: ['structured', 'restructure', 'structural', 'unstructured'],
    tags: ['structure', 'grammar', 'writing', 'academic'],
  },

  {
    id: 'v0002', word: 'context', japanese: '文脈', pos: 'noun', levelBand: 2,
    coreMeaning: 'the surrounding words or situation that help explain meaning',
    examples: [
      'Without context, a word can have more than one meaning.',
      'Always read the context before guessing an unfamiliar word.',
    ],
    relatedWords: ['contextual', 'contextually', 'out of context'],
    tags: ['context', 'meaning', 'reading', 'academic'],
  },

  {
    id: 'v0003', word: 'improve', japanese: '上達する', pos: 'verb', levelBand: 1,
    coreMeaning: 'to become better, or to make something better',
    examples: [
      'I want to improve my English skills this semester.',
      'Reading every day is one of the best ways to improve vocabulary.',
    ],
    relatedWords: ['improvement', 'improved', 'improving'],
    tags: ['learning', 'academic', 'development'],
  },

  {
    id: 'v0004', word: 'confidence', japanese: '自信', pos: 'noun', levelBand: 1,
    coreMeaning: 'a feeling of trust in your own ability',
    examples: [
      'She spoke with confidence even when she made small mistakes.',
      'Building confidence in English takes time and consistent practice.',
    ],
    relatedWords: ['confident', 'confidently', 'self-confidence'],
    tags: ['learning', 'speaking', 'communication'],
  },

  {
    id: 'v0005', word: 'communicate', japanese: '伝え合う', pos: 'verb', levelBand: 1,
    coreMeaning: 'to share information, ideas, or feelings with others',
    examples: [
      'Try to communicate your ideas clearly in English.',
      'Students communicate more effectively when they know the right vocabulary.',
    ],
    relatedWords: ['communication', 'communicative', 'communicator'],
    tags: ['communication', 'speaking', 'academic'],
  },

  {
    id: 'v0006', word: 'meaning', japanese: '意味', pos: 'noun', levelBand: 1,
    coreMeaning: 'what something expresses or represents',
    examples: [
      'The meaning of a word depends on how it is used.',
      'She asked about the meaning of the difficult sentence.',
    ],
    relatedWords: ['meaningful', 'meaningless', 'mean', 'meaningfully'],
    tags: ['meaning', 'vocabulary', 'communication', 'academic'],
  },

  // ── v0007–v0030  Extended pilot vocabulary ────────────────────────────────

  {
    id: 'v0007', word: 'express', japanese: '表現する', pos: 'verb', levelBand: 2,
    coreMeaning: 'to show thoughts or feelings through words or actions',
    examples: [
      'She found it difficult to express her ideas clearly in English.',
      'Good writers can express complex ideas in simple language.',
    ],
    relatedWords: ['expression', 'expressive', 'expressly'],
    tags: ['communication', 'writing', 'speaking'],
  },

  {
    id: 'v0008', word: 'identify', japanese: '特定する', pos: 'verb', levelBand: 2,
    coreMeaning: 'to recognize and name something correctly',
    examples: [
      'Can you identify the subject and verb in this sentence?',
      'Students learn to identify the key idea in each paragraph.',
    ],
    relatedWords: ['identification', 'identifiable', 'identity'],
    tags: ['grammar', 'reading', 'academic', 'analysis'],
  },

  {
    id: 'v0009', word: 'pattern', japanese: 'パターン', pos: 'noun', levelBand: 2,
    coreMeaning: 'a regular or recognizable arrangement',
    examples: [
      'Once you learn the grammar pattern, many sentences become clearer.',
      'Reading widely helps you recognize common vocabulary patterns.',
    ],
    relatedWords: ['patterned', 'sentence pattern', 'pattern recognition'],
    tags: ['grammar', 'structure', 'learning', 'academic'],
  },

  {
    id: 'v0010', word: 'function', japanese: '役割', pos: 'noun', levelBand: 2,
    coreMeaning: 'the role or purpose that something plays',
    examples: [
      'The function of an adverb is to modify a verb or adjective.',
      'Understanding the function of each word helps your writing improve.',
    ],
    relatedWords: ['functional', 'function word', 'multi-functional'],
    tags: ['grammar', 'structure', 'academic'],
  },

  {
    id: 'v0011', word: 'purpose', japanese: '目的', pos: 'noun', levelBand: 1,
    coreMeaning: 'the reason something exists or is done',
    examples: [
      'Each sentence in an essay should have a clear purpose.',
      'What is the purpose of this paragraph — to inform or to persuade?',
    ],
    relatedWords: ['purposeful', 'purposefully', 'on purpose'],
    tags: ['writing', 'academic', 'learning'],
  },

  {
    id: 'v0012', word: 'develop', japanese: '伸ばす', pos: 'verb', levelBand: 1,
    coreMeaning: 'to grow, improve, or build something over time',
    examples: [
      'Reading every day helps develop your language skills.',
      'University life gives you the chance to develop independence.',
    ],
    relatedWords: ['development', 'developed', 'underdeveloped'],
    tags: ['learning', 'academic', 'development'],
  },

  {
    id: 'v0013', word: 'focus', japanese: '集中する', pos: 'verb', levelBand: 1,
    coreMeaning: 'to direct your attention toward something specific',
    examples: [
      'Focus on the structure of each sentence before translating.',
      'It is important to focus on meaning, not just individual words.',
    ],
    relatedWords: ['focused', 'in focus', 'out of focus'],
    tags: ['learning', 'academic', 'attention'],
  },

  {
    id: 'v0014', word: 'organize', japanese: '整理する', pos: 'verb', levelBand: 1,
    coreMeaning: 'to arrange ideas or information in a clear, logical way',
    examples: [
      'A well-organized paragraph is much easier for the reader to follow.',
      'Before you write, organize your ideas into a simple outline.',
    ],
    relatedWords: ['organization', 'organized', 'disorganized'],
    tags: ['writing', 'structure', 'academic'],
  },

  {
    id: 'v0015', word: 'reflect', japanese: '振り返る', pos: 'verb', levelBand: 2,
    coreMeaning: 'to think carefully about past experience or new ideas',
    examples: [
      'Take a moment to reflect on what you learned today.',
      'Good learners reflect on their mistakes and use them to improve.',
    ],
    relatedWords: ['reflection', 'reflective', 'self-reflection'],
    tags: ['learning', 'reflection', 'academic', 'development'],
  },

  {
    id: 'v0016', word: 'compare', japanese: '比較する', pos: 'verb', levelBand: 1,
    coreMeaning: 'to examine the similarities and differences between two things',
    examples: [
      'Compare the structure of these two sentences — what is different?',
      'When you compare English and Japanese, you notice different word orders.',
    ],
    relatedWords: ['comparison', 'comparable', 'in comparison'],
    tags: ['analysis', 'academic', 'grammar'],
  },

  {
    id: 'v0017', word: 'summarize', japanese: '要約する', pos: 'verb', levelBand: 2,
    coreMeaning: 'to briefly state the main points of something',
    examples: [
      'Can you summarize the main idea of the passage in one sentence?',
      'Learning to summarize is an essential academic reading skill.',
    ],
    relatedWords: ['summary', 'in summary', 'to sum up'],
    tags: ['writing', 'reading', 'academic', 'analysis'],
  },

  {
    id: 'v0018', word: 'suggest', japanese: '示す', pos: 'verb', levelBand: 1,
    coreMeaning: 'to put forward an idea, or to indicate something indirectly',
    examples: [
      'The tone of the passage suggests the writer is concerned about the issue.',
      'He suggested reviewing the vocabulary list before the test.',
    ],
    relatedWords: ['suggestion', 'suggestive', 'I suggest that'],
    tags: ['communication', 'academic', 'analysis', 'reading'],
  },

  {
    id: 'v0019', word: 'demonstrate', japanese: '実証する', pos: 'verb', levelBand: 2,
    coreMeaning: 'to show clearly how something works or that something is true',
    examples: [
      'The teacher demonstrated how to analyze a sentence step by step.',
      'Your essay should demonstrate a clear understanding of the topic.',
    ],
    relatedWords: ['demonstration', 'demonstrative', 'demonstrably'],
    tags: ['academic', 'writing', 'analysis'],
  },

  {
    id: 'v0020', word: 'recognize', japanese: '認識する', pos: 'verb', levelBand: 2,
    coreMeaning: 'to identify something you have encountered before',
    examples: [
      'Can you recognize this grammar pattern from last week?',
      'Over time, you will start to recognize common sentence structures.',
    ],
    relatedWords: ['recognition', 'recognizable', 'unrecognized'],
    tags: ['learning', 'grammar', 'academic'],
  },

  {
    id: 'v0021', word: 'approach', japanese: '方法', pos: 'noun', levelBand: 2,
    coreMeaning: 'a way of thinking about or doing something',
    examples: [
      'There are many different approaches to learning vocabulary.',
      'Try a different approach if your current method is not working.',
    ],
    relatedWords: ['approach to', 'approachable', 'a new approach'],
    tags: ['learning', 'academic', 'development'],
  },

  {
    id: 'v0022', word: 'challenge', japanese: '課題', pos: 'noun', levelBand: 1,
    coreMeaning: 'something difficult that requires effort and skill',
    examples: [
      'Grammar is one of the biggest challenges for new language learners.',
      'Accepting challenges is an important part of growing as a learner.',
    ],
    relatedWords: ['challenging', 'challenged', 'rise to a challenge'],
    tags: ['learning', 'academic', 'development'],
  },

  {
    id: 'v0023', word: 'sequence', japanese: '順序', pos: 'noun', levelBand: 2,
    coreMeaning: 'the order in which things appear or happen',
    examples: [
      'The sequence of words in a sentence can change its meaning entirely.',
      'Follow the sequence of steps when constructing your argument.',
    ],
    relatedWords: ['sequential', 'in sequence', 'sequencing'],
    tags: ['grammar', 'structure', 'writing', 'academic'],
  },

  {
    id: 'v0024', word: 'precise', japanese: '正確な', pos: 'adjective', levelBand: 2,
    coreMeaning: 'exact and clearly expressed, leaving no room for misunderstanding',
    examples: [
      'Academic writing requires precise use of language.',
      'Be precise about what you mean — vague sentences confuse readers.',
    ],
    relatedWords: ['precisely', 'precision', 'imprecise'],
    tags: ['writing', 'academic', 'communication'],
  },

  {
    id: 'v0025', word: 'coherent', japanese: '一貫した', pos: 'adjective', levelBand: 3,
    coreMeaning: 'logically organized and easy to follow',
    examples: [
      'A coherent paragraph develops one clear idea from start to finish.',
      'Your argument needs to be more coherent — some points do not connect.',
    ],
    relatedWords: ['coherence', 'coherently', 'incoherent'],
    tags: ['writing', 'structure', 'academic'],
  },

  {
    id: 'v0026', word: 'interpret', japanese: '解釈する', pos: 'verb', levelBand: 3,
    coreMeaning: 'to explain or understand the meaning of something',
    examples: [
      'How you interpret a sentence depends on its context.',
      'The same passage can be interpreted in more than one way.',
    ],
    relatedWords: ['interpretation', 'interpreter', 'misinterpret'],
    tags: ['meaning', 'reading', 'academic', 'analysis'],
  },

  {
    id: 'v0027', word: 'convey', japanese: '（意味を）伝える', pos: 'verb', levelBand: 3,
    coreMeaning: 'to communicate an idea or feeling to others',
    examples: [
      'Word order conveys who is doing what to whom.',
      'A good writer conveys complex ideas in simple, clear language.',
    ],
    relatedWords: ['conveyed', 'hard to convey', 'convey meaning'],
    tags: ['communication', 'writing', 'meaning', 'academic'],
  },

  {
    id: 'v0028', word: 'clarify', japanese: '明確にする', pos: 'verb', levelBand: 2,
    coreMeaning: 'to make something easier to understand',
    examples: [
      'Could you clarify what you mean by that?',
      'Read the sentence again to clarify its meaning before moving on.',
    ],
    relatedWords: ['clarification', 'clarity', 'unclear'],
    tags: ['communication', 'writing', 'academic'],
  },

  {
    id: 'v0029', word: 'analyze', japanese: '分析する', pos: 'verb', levelBand: 3,
    coreMeaning: 'to examine something carefully and in detail',
    examples: [
      'Analyze the structure of the sentence before you translate it.',
      'University students are expected to analyze texts critically.',
    ],
    relatedWords: ['analysis', 'analytical', 'analyst'],
    tags: ['analysis', 'academic', 'reading', 'writing'],
  },

  {
    id: 'v0030', word: 'establish', japanese: '確立する', pos: 'verb', levelBand: 3,
    coreMeaning: 'to set up or create something intended to last',
    examples: [
      'University life helps you establish good study habits.',
      'The opening sentence should establish the main topic clearly.',
    ],
    relatedWords: ['establishment', 'established', 're-establish'],
    tags: ['academic', 'writing', 'development'],
  },

];

// ─────────────────────────────────────────────────────────────────────────────
// Helper functions
// ─────────────────────────────────────────────────────────────────────────────

/** Return one entry by ID, or undefined if not found. */
export function getVocabById(id: string): VocabEntry | undefined {
  return MASTER_VOCABULARY.find(e => e.id === id);
}

/**
 * Return a subset of entries in the order specified by `ids`.
 * Entries whose IDs are not found are silently omitted.
 */
export function getVocabSubset(ids: string[]): VocabEntry[] {
  return ids
    .map(id => MASTER_VOCABULARY.find(e => e.id === id))
    .filter((e): e is VocabEntry => e !== undefined);
}

/** Return all entries that carry a given tag. */
export function getVocabByTag(tag: string): VocabEntry[] {
  return MASTER_VOCABULARY.filter(e => e.tags.includes(tag));
}
