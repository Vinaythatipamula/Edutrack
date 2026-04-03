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

export default function StudentTimetable() {
  const [activeDay, setActiveDay] = useState(todayDay || 'Monday');
  const schedule = mockTimetable[activeDay] || [];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Timetable</h2>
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

      {/* Period Timeline */}
      <div className="space-y-3">
        {schedule.map((period) => {
          const SubjectIcon = iconMap[period.subject] || MdMenuBook;
          return (
            <div
              key={period.period}
              className={clsx(
                'flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200',
                period.subject === 'Break'
                  ? 'opacity-50 cursor-default'
                  : 'hover:shadow-soft hover:-translate-x-0.5',
                subjectColors[period.color] || subjectColors.primary
              )}
            >
              {/* Time */}
              <div className="text-center w-20 shrink-0">
                <p className="text-xs font-bold opacity-60">
                  {period.time.split(' - ')[0]}
                </p>
                <p className="text-xs opacity-40 mt-0.5">
                  {period.time.split(' - ')[1]}
                </p>
              </div>

              {/* Divider */}
              <div className="w-0.5 h-10 bg-current opacity-20 shrink-0" />

              {/* Icon + Subject */}
              <SubjectIcon className="w-5 h-5 shrink-0" />

              <div className="flex-1">
                <p className="font-bold text-sm">{period.subject}</p>
                {period.teacher && <p className="text-xs opacity-60">{period.teacher}</p>}
              </div>

              {period.room && (
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold opacity-70">{period.room}</p>
                </div>
              )}
            </div>
          );
        })}

        {schedule.length === 0 && (
          <div className="card text-center py-16 text-gray-400">
            <MdBeachAccess className="w-14 h-14 mx-auto mb-3 text-gray-300" />
            <p className="text-lg font-medium">No classes today</p>
          </div>
        )}
      </div>
    </div>
  );
}
