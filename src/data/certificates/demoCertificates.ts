// Demo certificates — shown as initial state in the prototype.
// Real certificates are issued automatically via localStorage (src/lib/store.ts).

export const certificates = [
  {
    id:             'demo-cert-w1',
    type:           'weekly' as const,
    title:          'Week 1 Assignment Complete',
    week:           1,
    date:           '2025-12-08',
    tasksCompleted: 5,
    level:          1,
  },
];
