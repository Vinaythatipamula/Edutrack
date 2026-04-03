import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import StatCard from '../../components/common/StatCard';
import ProgressBar from '../../components/common/ProgressBar';
import Badge from '../../components/common/Badge';
import { selectAllAssignments } from '../../features/assignments/assignmentsSlice';
import { mockStudentAssignments } from '../../mock/assignments';
import { mockStudentTests } from '../../mock/tests';
import { getTodaySchedule, todayDay } from '../../mock/timetable';
import { formatDate, getDaysUntilDue } from '../../utils/formatters';
import { mockWeeklyTrend } from '../../mock/attendance';
import clsx from 'clsx';
import {
  MdFactCheck, MdAssignment, MdQuiz, MdGpsFixed,
  MdWarning, MdEventNote, MdCelebration, MdTrendingUp,
  MdNotifications, MdCheck, MdClose, MdWavingHand,
} from 'react-icons/md';

// Current student mock data (s1 - Aarav Sharma)
const STUDENT = {
  attendance: 62,
  class: '10-A',
  rollNo: 'CS101',
};

const notifications = [
  { id: 1, type: 'assignment', message: 'Assignment "Algebraic Expressions" is due in 2 days', time: '2h ago', urgent: true },
  { id: 2, type: 'test', message: 'Slip Test: English Literature — tomorrow at 10am', time: '5h ago', urgent: true },
  { id: 3, type: 'attendance', message: 'Your attendance dropped below 70%. Please attend regularly.', time: '1d ago', urgent: false },
  { id: 4, type: 'grade', message: 'New marks added: Mathematics Slip Test — 32/50', time: '2d ago', urgent: false },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const assignments = useSelector(selectAllAssignments);
  const todaySchedule = getTodaySchedule();

  const pendingAssignments = mockStudentAssignments.filter(a => a.status === 'pending').length;
  const submittedCount = mockStudentAssignments.filter(a => a.status === 'submitted').length;
  const upcomingTests = mockStudentTests.filter(t => new Date(t.date) >= new Date() || true).slice(0, 3);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-primary-200 text-sm font-medium">{greeting()},</p>
            <h2 className="text-2xl font-bold mt-0.5 flex items-center gap-2">
              {user?.name}
              <MdWavingHand className="w-6 h-6 text-yellow-300" />
            </h2>
            <p className="text-primary-200 text-sm mt-1">Class {STUDENT.class} • Roll No. {STUDENT.rollNo}</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-primary-200 text-xs mb-1">Attendance</p>
            <p className={clsx('text-3xl font-black', STUDENT.attendance >= 75 ? 'text-accent-300' : 'text-danger-300')}>
              {STUDENT.attendance}%
            </p>
          </div>
        </div>

        {/* Attendance Warning */}
        {STUDENT.attendance < 75 && (
          <div className="mt-4 p-3 bg-danger-500/30 border border-danger-400/40 rounded-xl text-sm flex items-start gap-2">
            <MdWarning className="w-4 h-4 mt-0.5 shrink-0" />
            Your attendance is low! Minimum 75% required. Please attend regularly.
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance" value={`${STUDENT.attendance}%`} icon={<MdFactCheck className="w-6 h-6" />} color={STUDENT.attendance >= 75 ? 'accent' : 'danger'} subtitle="Overall" />
        <StatCard title="Pending Tasks" value={pendingAssignments} icon={<MdAssignment className="w-6 h-6" />} color="warning" subtitle="Need submission" />
        <StatCard title="Tests Given" value={mockStudentTests.length} icon={<MdQuiz className="w-6 h-6" />} color="primary" subtitle="This month" />
        <StatCard title="Submitted" value={submittedCount} icon={<MdGpsFixed className="w-6 h-6" />} color="accent" subtitle="Assignments done" />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Daily Focus Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Today's Classes */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MdEventNote className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-gray-900">Today's Classes</h3>
                <span className="px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">{todayDay}</span>
              </div>
              <Link to="/student/timetable" className="text-sm text-primary-600 font-medium hover:underline">Full schedule →</Link>
            </div>
            <div className="space-y-2">
              {todaySchedule.filter(p => p.subject !== 'Break').slice(0, 4).map((period) => (
                <div key={period.period} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-16 text-center">
                    <p className="text-xs font-bold text-gray-500">{period.time.split(' - ')[0]}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{period.subject}</p>
                    <p className="text-xs text-gray-400">{period.room}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Assignments */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MdAssignment className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-gray-900">Pending Assignments</h3>
              </div>
              <Link to="/student/assignments" className="text-sm text-primary-600 font-medium hover:underline">View all →</Link>
            </div>
            <div className="space-y-2.5">
              {mockStudentAssignments
                .filter(sa => sa.status === 'pending')
                .slice(0, 3)
                .map((sa) => {
                  const a = assignments.find(x => x.id === sa.assignmentId);
                  if (!a) return null;
                  return (
                    <div key={sa.assignmentId} className="flex items-center justify-between p-3 bg-warning-50 border border-warning-100 rounded-xl">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{a.title}</p>
                        <p className="text-xs text-gray-500">{a.subject}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-warning-600">{getDaysUntilDue(a.dueDate)}</p>
                      </div>
                    </div>
                  );
                })}
              {pendingAssignments === 0 && (
                <div className="flex items-center justify-center gap-2 text-gray-400 text-sm py-4">
                  <MdCelebration className="w-5 h-5 text-accent-400" />
                  <p>All assignments submitted!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Attendance Progress */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <MdTrendingUp className="w-5 h-5 text-primary-600" />
              <h3 className="font-bold text-gray-900">Attendance</h3>
            </div>
            <div className="text-center mb-4">
              <p className={clsx('text-5xl font-black', STUDENT.attendance >= 75 ? 'text-accent-600' : 'text-danger-600')}>
                {STUDENT.attendance}%
              </p>
              <p className="text-xs text-gray-400 mt-1">Min required: 75%</p>
            </div>
            <ProgressBar value={STUDENT.attendance} color="auto" size="lg" />

            {/* Weekly mini chart */}
            <div className="mt-4 pt-4 border-t border-gray-50">
              <p className="text-xs text-gray-500 font-medium mb-3">Last 7 Days</p>
              <div className="flex gap-1.5 justify-center">
                {mockWeeklyTrend.map((day) => (
                  <div key={day.day} className="flex flex-col items-center gap-1">
                    <div className={clsx('w-8 h-8 rounded-lg flex items-center justify-center',
                      day.present ? 'bg-accent-100 text-accent-700' : 'bg-danger-100 text-danger-600'
                    )}>
                      {day.present
                        ? <MdCheck className="w-4 h-4" />
                        : <MdClose className="w-4 h-4" />}
                    </div>
                    <span className="text-xs text-gray-400">{day.day.slice(0,3)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <MdNotifications className="w-5 h-5 text-primary-600" />
              <h3 className="font-bold text-gray-900">Notifications</h3>
              <span className="w-5 h-5 bg-danger-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {notifications.filter(n => n.urgent).length}
              </span>
            </div>
            <div className="space-y-2.5">
              {notifications.slice(0, 4).map((n) => (
                <div key={n.id} className={clsx(
                  'p-3 rounded-xl text-xs',
                  n.urgent ? 'bg-danger-50 border border-danger-100' : 'bg-gray-50'
                )}>
                  <p className="text-gray-700 font-medium leading-relaxed">{n.message}</p>
                  <p className="text-gray-400 mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
