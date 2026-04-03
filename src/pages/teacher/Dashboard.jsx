import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import StatCard from '../../components/common/StatCard';
import InsightCard from '../../components/teacher/InsightCard';
import { selectAllStudents } from '../../features/students/studentsSlice';
import { selectAllAssignments } from '../../features/assignments/assignmentsSlice';
import { selectAllTests } from '../../features/tests/testsSlice';
import { selectGroupedInsights, selectFilteredInsights, setInsightsFilter } from '../../features/insights/insightsSlice';
import { getTodaySchedule, todayDay } from '../../mock/timetable';
import { useDispatch } from 'react-redux';
import clsx from 'clsx';
import {
  HiUsers,
} from 'react-icons/hi2';
import {
  MdAssignment, MdQuiz, MdFactCheck, MdPsychology, MdWarning,
  MdRadioButtonChecked, MdCheckCircle, MdError, MdCelebration,
  MdEventNote, MdWavingHand,
} from 'react-icons/md';

const subjectColors = {
  primary: 'bg-primary-50 text-primary-700 border-primary-100',
  accent: 'bg-accent-50 text-accent-700 border-accent-100',
  warning: 'bg-warning-50 text-warning-700 border-warning-100',
  danger: 'bg-danger-50 text-danger-700 border-danger-100',
  gray: 'bg-gray-50 text-gray-500 border-gray-100',
};

export default function TeacherDashboard() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const students = useSelector(selectAllStudents);
  const assignments = useSelector(selectAllAssignments);
  const tests = useSelector(selectAllTests);
  const grouped = useSelector(selectGroupedInsights);
  const filteredInsights = useSelector(selectFilteredInsights);
  const todaySchedule = getTodaySchedule();
  const [insightFilter, setFilter] = useState('all');

  function applyFilter(f) {
    setFilter(f);
    dispatch(setInsightsFilter(f));
  }

  const attendanceSummary = `${students.filter(s => s.attendance >= 75).length}/${students.length} on track`;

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
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-200 text-sm font-medium">{greeting()},</p>
            <h2 className="text-2xl font-bold mt-0.5 flex items-center gap-2">
              {user?.name}
              <MdWavingHand className="w-6 h-6 text-yellow-300" />
            </h2>
            <p className="text-primary-200 text-sm mt-1">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="hidden sm:flex flex-col items-end gap-1">
            <p className="text-primary-200 text-xs">Today's Classes</p>
            <p className="text-3xl font-black">{todaySchedule.filter(c => c.subject !== 'Break').length}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={students.length} icon={<HiUsers className="w-6 h-6" />} color="primary" subtitle="Enrolled" />
        <StatCard title="Assignments" value={assignments.length} icon={<MdAssignment className="w-6 h-6" />} color="warning" subtitle={`${assignments.filter(a => a.status === 'active').length} active`} />
        <StatCard title="Slip Tests" value={tests.length} icon={<MdQuiz className="w-6 h-6" />} color="danger" subtitle="This month" />
        <StatCard title="Attendance" value={`${Math.round(students.reduce((a,s) => a + s.attendance, 0) / students.length)}%`} icon={<MdFactCheck className="w-6 h-6" />} color="accent" subtitle={attendanceSummary} />
      </div>

      {/* Student Insights Panel */}
      <div className="card">
        {/* Panel Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <MdPsychology className="w-6 h-6 text-primary-600" />
              <h3 className="text-lg font-bold text-gray-900">Student Insights Panel</h3>
            </div>
            <p className="text-sm text-gray-500">AI-powered risk analysis based on attendance, assignments &amp; test scores</p>
          </div>
          <Link to="/teacher/students" className="btn-secondary text-xs shrink-0">View All Students →</Link>
        </div>

        {/* Risk Summary Chips */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-danger-50 border border-danger-100">
            <span className="w-2.5 h-2.5 rounded-full bg-danger-500 animate-pulse-soft"></span>
            <span className="text-sm font-semibold text-danger-700">{grouped.high.length} High Risk</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-warning-50 border border-warning-100">
            <span className="w-2.5 h-2.5 rounded-full bg-warning-500"></span>
            <span className="text-sm font-semibold text-warning-700">{grouped.medium.length} Medium Risk</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-50 border border-accent-100">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-500"></span>
            <span className="text-sm font-semibold text-accent-700">{grouped.low.length} Safe</span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {[
            { key: 'all', label: 'All Students', Icon: null },
            { key: 'High', label: 'Needs Attention', Icon: MdWarning, iconColor: 'text-danger-400' },
            { key: 'Medium', label: 'Average', Icon: MdRadioButtonChecked, iconColor: 'text-warning-400' },
            { key: 'Low', label: 'Top Performers', Icon: MdCheckCircle, iconColor: 'text-accent-500' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => applyFilter(tab.key)}
              className={clsx(
                'whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                insightFilter === tab.key
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {tab.Icon && (
                <tab.Icon className={clsx('w-4 h-4', insightFilter === tab.key ? 'text-white' : tab.iconColor)} />
              )}
              {tab.label}
            </button>
          ))}
        </div>

        {/* High Risk Alert Banner */}
        {insightFilter === 'High' && grouped.high.length > 0 && (
          <div className="mb-3 p-3 bg-danger-50 border border-danger-100 rounded-xl flex items-center gap-2">
            <MdError className="w-5 h-5 text-danger-500 shrink-0" />
            <p className="text-sm text-danger-700 font-medium">
              {grouped.high.length} student{grouped.high.length !== 1 ? 's' : ''} need immediate attention!
            </p>
          </div>
        )}

        {/* Insight Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredInsights.map((student) => (
            <InsightCard key={student.id} student={student} />
          ))}
        </div>

        {filteredInsights.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <MdCelebration className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p className="mt-2 font-medium">No students in this category</p>
          </div>
        )}
      </div>

      {/* Today's Timetable */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MdEventNote className="w-6 h-6 text-primary-600" />
            <h3 className="text-lg font-bold text-gray-900">Today's Classes</h3>
            <span className="px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">{todayDay}</span>
          </div>
          <Link to="/teacher/timetable" className="btn-secondary text-xs shrink-0">View Full Timetable →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {todaySchedule.filter(c => c.subject !== 'Break').map((period) => (
            <div
              key={period.period}
              className={clsx(
                'flex items-center gap-3 p-3.5 rounded-xl border',
                subjectColors[period.color] || subjectColors.primary
              )}
            >
              <div className="text-center min-w-[2.5rem]">
                <p className="text-xs font-semibold opacity-60">P{period.period}</p>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{period.subject}</p>
                <p className="text-xs opacity-60 truncate">{period.time} • {period.room}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
