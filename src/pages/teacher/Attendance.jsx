import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectAttendanceForDate,
  markAttendance,
  setSelectedDate,
  selectSelectedDate,
} from '../../features/attendance/attendanceSlice';
import { selectAllStudents } from '../../features/students/studentsSlice';
import clsx from 'clsx';
import { MdCheckCircle, MdCancel, MdCheck, MdClose } from 'react-icons/md';

export default function TeacherAttendance() {
  const dispatch = useDispatch();
  const students = useSelector(selectAllStudents);
  const selectedDate = useSelector(selectSelectedDate);
  const todayRecords = useSelector(selectAttendanceForDate(selectedDate));
  const [filterClass, setFilterClass] = useState('all');

  const classes = ['all', '10-A', '10-B', '10-C'];
  const filteredStudents = filterClass === 'all'
    ? students
    : students.filter(s => s.class === filterClass);

  const presentCount = filteredStudents.filter(s => todayRecords[s.id] === 'present').length;
  const absentCount = filteredStudents.filter(s => todayRecords[s.id] === 'absent').length;
  const unmarkedCount = filteredStudents.filter(s => !todayRecords[s.id]).length;

  function markAll(status) {
    filteredStudents.forEach(s => {
      dispatch(markAttendance({ date: selectedDate, studentId: s.id, status }));
    });
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Attendance</h2>
        <p className="text-sm text-gray-500 mt-0.5">Mark and track daily attendance</p>
      </div>

      {/* Controls */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-3">
            <div>
              <label className="label text-xs">Date</label>
              <input
                type="date"
                value={selectedDate}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => dispatch(setSelectedDate(e.target.value))}
                className="input-field"
                id="attendance-date"
              />
            </div>
            <div>
              <label className="label text-xs">Class</label>
              <select
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
                className="input-field"
              >
                {classes.map(c => <option key={c} value={c}>{c === 'all' ? 'All Classes' : c}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => markAll('present')} className="btn-secondary text-sm flex items-center gap-1.5">
              <MdCheckCircle className="w-4 h-4 text-accent-500" /> All Present
            </button>
            <button onClick={() => markAll('absent')} className="btn-secondary text-sm flex items-center gap-1.5 text-danger-600">
              <MdCancel className="w-4 h-4" /> All Absent
            </button>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-4">
          <p className="text-2xl font-black text-accent-600">{presentCount}</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Present</p>
        </div>
        <div className="card text-center py-4">
          <p className="text-2xl font-black text-danger-600">{absentCount}</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Absent</p>
        </div>
        <div className="card text-center py-4">
          <p className="text-2xl font-black text-warning-600">{unmarkedCount}</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Unmarked</p>
        </div>
      </div>

      {/* Attendance Grid */}
      <div className="card p-0 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Mark Attendance for {selectedDate}</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {filteredStudents.map((student) => {
            const status = todayRecords[student.id];
            return (
              <div key={student.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-100 text-primary-700 font-semibold text-sm flex items-center justify-center">
                    {student.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{student.name}</p>
                    <p className="text-xs text-gray-400">{student.class} • {student.rollNo}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch(markAttendance({ date: selectedDate, studentId: student.id, status: 'present' }))}
                    className={clsx(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200',
                      status === 'present'
                        ? 'bg-accent-500 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-500 hover:bg-accent-50 hover:text-accent-600'
                    )}
                  >
                    <MdCheck className="w-3.5 h-3.5" /> Present
                  </button>
                  <button
                    onClick={() => dispatch(markAttendance({ date: selectedDate, studentId: student.id, status: 'absent' }))}
                    className={clsx(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200',
                      status === 'absent'
                        ? 'bg-danger-500 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-500 hover:bg-danger-50 hover:text-danger-600'
                    )}
                  >
                    <MdClose className="w-3.5 h-3.5" /> Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
