/**
 * Backward-compatible re-export shim.
 *
 * All pages still import from '@/data/mockData' — this file simply forwards
 * those imports to the real source files in the reorganised data structure.
 * No content lives here; edit the files below instead.
 *
 * Student data   → src/data/students/demoStudent.ts
 * Task content   → src/data/tasks/<type>/level1/week1.ts
 * Task registry  → src/data/tasks/index.ts
 * Week plans     → src/data/weeklyPlans/week1.ts
 * Diagnosis      → src/data/diagnosis/demoResults.ts
 * Portfolio      → src/data/portfolio/demoPortfolio.ts
 * Certificates   → src/data/certificates/demoCertificates.ts
 */

export { currentStudent, classStudents } from './students/demoStudent';
export { allTasks, weeklyTasks, recommendedTaskPool } from './tasks/index';
export { diagnosisResults } from './diagnosis/demoResults';
export { portfolioItems } from './portfolio/demoPortfolio';
export { certificates } from './certificates/demoCertificates';
