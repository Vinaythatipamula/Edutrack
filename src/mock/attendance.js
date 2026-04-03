// Attendance data for teacher's marking view
// keyed by date -> studentId -> status
export const mockAttendanceRecords = {
  '2026-04-01': {
    s1: 'absent',
    s2: 'present',
    s3: 'present',
    s4: 'absent',
    s5: 'present',
    s6: 'present',
    s7: 'present',
    s8: 'present',
    s9: 'present',
    s10: 'absent',
    s11: 'present',
    s12: 'absent',
  },
  '2026-03-31': {
    s1: 'absent',
    s2: 'present',
    s3: 'present',
    s4: 'present',
    s5: 'present',
    s6: 'present',
    s7: 'absent',
    s8: 'absent',
    s9: 'present',
    s10: 'present',
    s11: 'present',
    s12: 'absent',
  },
  '2026-03-30': {
    s1: 'present',
    s2: 'absent',
    s3: 'present',
    s4: 'absent',
    s5: 'present',
    s6: 'present',
    s7: 'present',
    s8: 'absent',
    s9: 'present',
    s10: 'present',
    s11: 'present',
    s12: 'present',
  },
};

// Weekly attendance trend for student view (last 7 days)
export const mockWeeklyTrend = [
  { day: 'Mon', present: true },
  { day: 'Tue', present: false },
  { day: 'Wed', present: true },
  { day: 'Thu', present: true },
  { day: 'Fri', present: false },
  { day: 'Sat', present: true },
  { day: 'Today', present: true },
];

// Monthly trend data
export const mockMonthlyTrend = [
  { week: 'Week 1', percentage: 80 },
  { week: 'Week 2', percentage: 60 },
  { week: 'Week 3', percentage: 70 },
  { week: 'Week 4', percentage: 65 },
];
