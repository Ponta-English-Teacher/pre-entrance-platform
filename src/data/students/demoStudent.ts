// Demo student profile used throughout the prototype.
// Replace with real authentication data in a later phase.

export const currentStudent = {
  id: 'student-001',
  name: 'Hitoshi Eguchi',
  email: 'hitoshi.eguchi@example.com',
  appId: 'ENG-2026-HE',
  recommendedLevel: 1,
  skillProfile: {
    grammar:    1,
    vocabulary: 1,
    listening:  1,
    writing:    1,
  },
  currentWeek: 1,
  totalWeeks:  16,
  joinedDate:  '2025-12-01',
};

// Demo class roster for the teacher dashboard.
// Replace with real student data in Phase 5.
export const classStudents = [
  { id: 's001', name: 'Hitoshi Eguchi',    level: 1, currentWeek: 1, weeklyCompletion: 75,  lastActive: '2025-12-24', portfolioItems: 12, certificates: 3, needsSupport: false },
  { id: 's002', name: 'Yuki Tanaka',       level: 1, currentWeek: 1, weeklyCompletion: 100, lastActive: '2025-12-23', portfolioItems: 18, certificates: 4, needsSupport: false },
  { id: 's003', name: 'Aiko Sato',         level: 1, currentWeek: 1, weeklyCompletion: 60,  lastActive: '2025-12-22', portfolioItems:  9, certificates: 3, needsSupport: false },
  { id: 's004', name: 'Kenji Watanabe',    level: 1, currentWeek: 1, weeklyCompletion: 20,  lastActive: '2025-12-18', portfolioItems:  5, certificates: 1, needsSupport: true  },
  { id: 's005', name: 'Mei Nakamura',      level: 1, currentWeek: 1, weeklyCompletion: 0,   lastActive: '2025-12-15', portfolioItems:  3, certificates: 1, needsSupport: true  },
  { id: 's006', name: 'Ryo Kimura',        level: 1, currentWeek: 1, weeklyCompletion: 80,  lastActive: '2025-12-24', portfolioItems: 14, certificates: 3, needsSupport: false },
  { id: 's007', name: 'Hana Inoue',        level: 1, currentWeek: 1, weeklyCompletion: 100, lastActive: '2025-12-24', portfolioItems: 22, certificates: 4, needsSupport: false },
  { id: 's008', name: 'Takeshi Yamamoto',  level: 1, currentWeek: 1, weeklyCompletion: 40,  lastActive: '2025-12-20', portfolioItems:  7, certificates: 2, needsSupport: true  },
];
