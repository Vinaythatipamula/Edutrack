import { mockStudentTests } from '../../mock/tests';
import { formatDate, getScoreGrade } from '../../utils/formatters';
import ProgressBar from '../../components/common/ProgressBar';
import clsx from 'clsx';
import { MdStar, MdThumbUp, MdMenuBook, MdCalendarToday, MdBarChart } from 'react-icons/md';

export default function StudentSlipTests() {
  const tests = mockStudentTests;
  const avg = tests.length > 0
    ? Math.round(tests.reduce((acc, t) => acc + (t.marks / t.totalMarks) * 100, 0) / tests.length)
    : 0;

  const performanceInfo = avg >= 80
    ? { Icon: MdStar, color: 'text-accent-600', label: 'Excellent performance! Keep it up.' }
    : avg >= 60
    ? { Icon: MdThumbUp, color: 'text-warning-600', label: 'Good effort. Work on weak areas.' }
    : { Icon: MdMenuBook, color: 'text-danger-600', label: 'Need improvement. Focus on studies.' };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Slip Tests</h2>
        <p className="text-sm text-gray-500 mt-0.5">{tests.length} tests • Average: {avg}%</p>
      </div>

      {/* Average card */}
      <div className="card bg-gradient-to-r from-primary-50 to-primary-100 border-primary-100">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-5xl font-black text-primary-700">{avg}%</p>
            <p className="text-xs text-primary-500 mt-1">Average Score</p>
          </div>
          <div className="flex-1">
            <div className="flex justify-between mb-1.5">
              <span className="text-sm font-medium text-primary-700">Overall Performance</span>
            </div>
            <ProgressBar value={avg} color="primary" size="lg" showLabel={false} />
            <div className={clsx('flex items-center gap-1.5 mt-2', performanceInfo.color)}>
              <performanceInfo.Icon className="w-4 h-4 shrink-0" />
              <p className="text-xs font-medium">{performanceInfo.label}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Test Cards */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Test Results</h3>
        {tests.map((test) => {
          const pct = Math.round((test.marks / test.totalMarks) * 100);
          const grade = getScoreGrade(test.marks, test.totalMarks);

          return (
            <div key={test.id} className="card hover:shadow-soft transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={clsx(
                    'w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-white font-black shrink-0',
                    pct >= 80 ? 'bg-accent-500' :
                    pct >= 60 ? 'bg-warning-500' : 'bg-danger-500'
                  )}>
                    <span className="text-xl leading-none">{grade}</span>
                    <span className="text-xs opacity-80">{pct}%</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{test.title}</h4>
                    <p className="text-xs text-primary-600 font-medium mt-0.5">{test.subject}</p>
                    <div className="flex items-center gap-1 mt-1 text-gray-400">
                      <MdCalendarToday className="w-3 h-3" />
                      <span className="text-xs">{formatDate(test.date)}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-2xl font-black text-gray-900">{test.marks}</p>
                  <p className="text-xs text-gray-400">out of {test.totalMarks}</p>
                </div>
              </div>

              <div className="mt-3">
                <ProgressBar value={test.marks} max={test.totalMarks} color="auto" size="sm" showLabel={false} />
              </div>
            </div>
          );
        })}
      </div>

      {tests.length === 0 && (
        <div className="card text-center py-16 text-gray-400">
          <MdBarChart className="w-14 h-14 mx-auto mb-3 text-gray-300" />
          <p className="text-lg font-medium">No test results yet</p>
        </div>
      )}
    </div>
  );
}
