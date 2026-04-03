import { useState } from 'react';
import { mockTimetable, todayDay } from '../../mock/timetable';
import clsx from 'clsx';
import { MdMenuBook, MdScience, MdComputer, MdHistoryEdu, MdDirectionsRun, MdLocalCafe, MdLibraryBooks, MdBeachAccess } from 'react-icons/md';
import { TbMath } from 'react-icons/tb';
import { GiChemicalDrop, GiDna2 } from 'react-icons/gi';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const subjectColors = {
  primary: 'bg-primary-50 border-primary-200 text-primary-800',
  accent: 'bg-accent-50 border-accent-200 text-accent-800',
  warning: 'bg-warning-50 border-warning-200 text-warning-800',
  danger: 'bg-danger-50 border-danger-200 text-danger-800',
  gray: 'bg-gray-50 border-gray-200 text-gray-500',
};

const iconMap = {
  Mathematics: TbMath,
  Physics: MdScience,
  Chemistry: GiChemicalDrop,
  Biology: GiDna2,
  English: MdMenuBook,
  History: MdHistoryEdu,
  'Computer Science': MdComputer,
  'Physical Education': MdDirectionsRun,
  Break: MdLocalCafe,
  'English Literature': MdLibraryBooks,
};

export default function TeacherTimetable() {
  const [activeDay, setActiveDay] = useState(todayDay || 'Monday');

  const schedule = mockTimetable[activeDay] || [];
  const classes = schedule.filter(p => p.subject !== 'Break');

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Timetable</h2>
        <p className="text-sm text-gray-500 mt-0.5">Weekly class schedule</p>
      </div>

      {/* Day Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {DAYS.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={clsx(
              'whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shrink-0',
              activeDay === day
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50',
              day === todayDay && activeDay !== day && 'ring-2 ring-primary-300'
            )}
          >
            {day} {day === todayDay && '• Today'}
          </button>
        ))}
      </div>

      {/* Stats bar */}
      <div className="flex flex-wrap gap-3">
        <div className="px-4 py-2.5 bg-primary-50 rounded-xl">
          <span className="text-sm font-semibold text-primary-700">{classes.length} Classes</span>
        </div>
        {schedule.find(p => p.subject === 'Break') && (
          <div className="px-4 py-2.5 bg-gray-50 rounded-xl">
            <span className="text-sm font-semibold text-gray-600">1 Break</span>
          </div>
        )}
      </div>

      {/* Schedule Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {schedule.map((period) => {
          const SubjectIcon = iconMap[period.subject] || MdMenuBook;
          return (
            <div
              key={period.period}
              className={clsx(
                'relative rounded-2xl border-2 p-4 transition-all duration-200',
                period.subject === 'Break' ? 'opacity-60' : 'hover:shadow-soft hover:-translate-y-0.5',
                subjectColors[period.color] || subjectColors.primary
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <SubjectIcon className="w-6 h-6" />
                <span className="text-xs font-semibold opacity-60">P{period.period}</span>
              </div>
              <h4 className="font-bold text-sm leading-tight mb-1">{period.subject}</h4>
              {period.teacher && <p className="text-xs opacity-70">{period.teacher}</p>}
              <div className="mt-3 pt-3 border-t border-current/10 flex items-center justify-between">
                <span className="text-xs font-medium opacity-70">{period.time}</span>
                {period.room && <span className="text-xs font-medium opacity-70">{period.room}</span>}
              </div>
            </div>
          );
        })}
        {schedule.length === 0 && (
          <div className="col-span-full card text-center py-16 text-gray-400">
            <MdBeachAccess className="w-14 h-14 mx-auto mb-3 text-gray-300" />
            <p className="text-lg font-medium">No classes scheduled</p>
          </div>
        )}
      </div>
    </div>
  );
}
