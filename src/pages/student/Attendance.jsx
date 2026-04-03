import ProgressBar from '../../components/common/ProgressBar';
import { mockWeeklyTrend, mockMonthlyTrend } from '../../mock/attendance';
import clsx from 'clsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MdWarning, MdCheckCircle, MdTrendingDown, MdCheck, MdClose } from 'react-icons/md';

const STUDENT_ATTENDANCE = 62;
const TARGET = 75;

export default function StudentAttendance() {
  const gap = TARGET - STUDENT_ATTENDANCE;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Attendance</h2>
        <p className="text-sm text-gray-500 mt-0.5">Track your attendance and stay on target</p>
      </div>

      {/* Main Attendance Card */}
      <div className={clsx('card', STUDENT_ATTENDANCE < TARGET ? 'border-2 border-danger-200' : 'border-2 border-accent-200')}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Big circle */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="10" fill="none" />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke={STUDENT_ATTENDANCE >= TARGET ? '#22c55e' : '#f43f5e'}
                strokeWidth="10"
                fill="none"
                strokeDasharray={`${(STUDENT_ATTENDANCE / 100) * 251.2} 251.2`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className={clsx('text-2xl font-black', STUDENT_ATTENDANCE >= TARGET ? 'text-accent-600' : 'text-danger-600')}>
                {STUDENT_ATTENDANCE}%
              </p>
              <p className="text-xs text-gray-400">Overall</p>
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-700">Current Attendance</span>
                <span className="text-sm font-bold text-gray-900">{STUDENT_ATTENDANCE}%</span>
              </div>
              <ProgressBar value={STUDENT_ATTENDANCE} color="auto" size="lg" showLabel={false} />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-700">Target (75%)</span>
                <span className="text-sm font-bold text-gray-900">75%</span>
              </div>
              <ProgressBar value={75} color="primary" size="md" showLabel={false} />
            </div>

            {STUDENT_ATTENDANCE < TARGET && (
              <div className="p-3 bg-danger-50 border border-danger-100 rounded-xl flex items-start gap-2">
                <MdWarning className="w-4 h-4 text-danger-500 mt-0.5 shrink-0" />
                <p className="text-sm text-danger-700 font-medium">
                  You're {gap}% below the required attendance. Attend consistently to improve.
                </p>
              </div>
            )}

            {STUDENT_ATTENDANCE >= TARGET && (
              <div className="p-3 bg-accent-50 border border-accent-100 rounded-xl flex items-start gap-2">
                <MdCheckCircle className="w-4 h-4 text-accent-500 mt-0.5 shrink-0" />
                <p className="text-sm text-accent-700 font-medium">
                  You're meeting the attendance requirement. Keep it up!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Weekly View */}
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">This Week</h3>
          <div className="flex gap-2 justify-between">
            {mockWeeklyTrend.map((day) => (
              <div key={day.day} className="flex flex-col items-center gap-2 flex-1">
                <div className={clsx(
                  'w-full aspect-square rounded-xl flex items-center justify-center max-w-[2.5rem]',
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

          <div className="flex justify-between mt-4 pt-4 border-t border-gray-50">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-accent-400"></span>
              <span className="text-xs text-gray-600">Present: {mockWeeklyTrend.filter(d => d.present).length}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-danger-400"></span>
              <span className="text-xs text-gray-600">Absent: {mockWeeklyTrend.filter(d => !d.present).length}</span>
            </div>
          </div>
        </div>

        {/* Monthly Trend Chart */}
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Monthly Trend</h3>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={mockMonthlyTrend} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip
                formatter={(v) => [`${v}%`, 'Attendance']}
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: 12 }}
              />
              <Bar dataKey="percentage" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          {/* Trend note */}
          <div className="mt-3 p-2.5 bg-warning-50 border border-warning-100 rounded-lg flex items-center gap-2">
            <MdTrendingDown className="w-4 h-4 text-warning-600 shrink-0" />
            <p className="text-xs text-warning-700">Attendance dropped in Week 2 &amp; 4. Check for patterns.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
