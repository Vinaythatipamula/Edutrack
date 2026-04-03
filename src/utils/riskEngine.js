/**
 * Risk Engine - computes student risk level from performance metrics
 * High Risk:   attendance < 70 AND marks < 40
 * Medium Risk: attendance < 80 OR pendingAssignments > 2
 * Low Risk:    otherwise
 */
export function computeRisk({ attendance, marks, pendingAssignments }) {
  if (attendance < 70 && marks < 40) return 'High';
  if (attendance < 80 || pendingAssignments > 2) return 'Medium';
  return 'Low';
}

export function enrichStudentsWithRisk(students) {
  return students.map((student) => ({
    ...student,
    riskLevel: computeRisk({
      attendance: student.attendance,
      marks: student.marks,
      pendingAssignments: student.pendingAssignments,
    }),
  }));
}

export function groupByRisk(enrichedStudents) {
  return {
    high: enrichedStudents.filter((s) => s.riskLevel === 'High'),
    medium: enrichedStudents.filter((s) => s.riskLevel === 'Medium'),
    low: enrichedStudents.filter((s) => s.riskLevel === 'Low'),
  };
}
