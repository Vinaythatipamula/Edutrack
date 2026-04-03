import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { selectAllTests, addTest, addResult } from '../../features/tests/testsSlice';
import { selectAllStudents } from '../../features/students/studentsSlice';
import Modal from '../../components/common/Modal';
import { formatDate } from '../../utils/formatters';
import { mockClasses } from '../../mock/students';
import clsx from 'clsx';
import { MdQuiz, MdAddChart, MdBarChart } from 'react-icons/md';

const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Literature', 'History', 'Computer Science'];

export default function TeacherSlipTests() {
  const dispatch = useDispatch();
  const tests = useSelector(selectAllTests);
  const students = useSelector(selectAllStudents);
  const [createModal, setCreateModal] = useState(false);
  const [marksModal, setMarksModal] = useState(null);
  const [marksData, setMarksData] = useState({});

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();
  const selectedClass = watch('class');

  function onCreateTest(data) {
    dispatch(addTest(data));
    reset();
    setCreateModal(false);
  }

  function openMarksModal(test) {
    const initial = {};
    (test.results || {}) && Object.entries(test.results || {}).forEach(([sid, m]) => { initial[sid] = m; });
    setMarksData(initial);
    setMarksModal(test);
  }

  function saveMarks() {
    if (!marksModal) return;
    Object.entries(marksData).forEach(([studentId, marks]) => {
      dispatch(addResult({ testId: marksModal.id, studentId, marks: Number(marks) }));
    });
    setMarksModal(null);
  }

  const classStudents = selectedClass ? students.filter(s => s.class === selectedClass) : [];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Slip Tests</h2>
          <p className="text-sm text-gray-500 mt-0.5">{tests.length} tests conducted</p>
        </div>
        <button onClick={() => setCreateModal(true)} className="btn-primary flex items-center gap-2 shrink-0" id="create-test-btn">
          <MdAddChart className="w-4 h-4" /> Create Test
        </button>
      </div>

      {/* Tests List */}
      <div className="space-y-4">
        {tests.map((test) => {
          const resultsCount = Object.keys(test.results || {}).length;
          const avg = resultsCount > 0
            ? Math.round(Object.values(test.results).reduce((a, b) => a + b, 0) / resultsCount)
            : null;

          return (
            <div key={test.id} className="card hover:shadow-soft transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <MdQuiz className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{test.title}</h4>
                    <p className="text-sm text-gray-500">{test.subject} • Class {test.class}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(test.date)} • Total: {test.totalMarks} marks</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {avg !== null && (
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Avg Score</p>
                      <p className={clsx('text-lg font-bold',
                        avg >= test.totalMarks * 0.8 ? 'text-accent-600' :
                        avg >= test.totalMarks * 0.5 ? 'text-warning-600' : 'text-danger-600'
                      )}>
                        {avg}/{test.totalMarks}
                      </p>
                    </div>
                  )}
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Students</p>
                    <p className="text-lg font-bold text-gray-700">{resultsCount}</p>
                  </div>
                  <button
                    onClick={() => openMarksModal(test)}
                    className="btn-secondary text-sm"
                  >
                    {resultsCount > 0 ? 'View/Edit Marks' : 'Add Marks'}
                  </button>
                </div>
              </div>

              {/* Results Summary */}
              {resultsCount > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-50">
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(test.results).map(([sid, marks]) => {
                      const s = students.find(st => st.id === sid);
                      if (!s) return null;
                      const pct = (marks / test.totalMarks) * 100;
                      return (
                        <div key={sid} className={clsx(
                          'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs',
                          pct >= 80 ? 'bg-accent-50 text-accent-700' :
                          pct >= 50 ? 'bg-warning-50 text-warning-700' : 'bg-danger-50 text-danger-700'
                        )}>
                          <span className="font-medium">{s.name.split(' ')[0]}</span>
                          <span className="font-bold">{marks}/{test.totalMarks}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {tests.length === 0 && (
          <div className="card text-center py-16 text-gray-400">
            <MdBarChart className="w-14 h-14 mx-auto mb-3 text-gray-300" />
            <p className="text-lg font-medium">No tests yet</p>
          </div>
        )}
      </div>

      {/* Create Test Modal */}
      <Modal isOpen={createModal} onClose={() => { setCreateModal(false); reset(); }} title="Create Slip Test">
        <form onSubmit={handleSubmit(onCreateTest)} className="space-y-4">
          <div>
            <label className="label">Test Title *</label>
            <input type="text" placeholder="e.g. Chapter 4 Slip Test" {...register('title', { required: true })} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Subject *</label>
              <select {...register('subject', { required: true })} className="input-field">
                <option value="">Select</option>
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Class *</label>
              <select {...register('class', { required: true })} className="input-field">
                <option value="">Select</option>
                {mockClasses.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Date *</label>
              <input type="date" {...register('date', { required: true })} className="input-field" />
            </div>
            <div>
              <label className="label">Total Marks *</label>
              <input type="number" placeholder="50" min="1" {...register('totalMarks', { required: true, min: 1 })} className="input-field" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => { setCreateModal(false); reset(); }} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">Create Test</button>
          </div>
        </form>
      </Modal>

      {/* Marks Modal */}
      <Modal isOpen={!!marksModal} onClose={() => setMarksModal(null)} title={`Marks — ${marksModal?.title || ''}`} size="lg">
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {students
            .filter(s => s.class === marksModal?.class)
            .map((student) => (
              <div key={student.id} className="flex items-center justify-between gap-4 p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-9 h-9 rounded-xl bg-primary-100 text-primary-700 font-semibold text-sm flex items-center justify-center">
                    {student.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{student.name}</p>
                    <p className="text-xs text-gray-400">{student.rollNo}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="–"
                    min={0}
                    max={marksModal?.totalMarks}
                    value={marksData[student.id] ?? ''}
                    onChange={(e) => setMarksData(prev => ({ ...prev, [student.id]: e.target.value }))}
                    className="w-20 input-field text-center text-sm py-1.5"
                  />
                  <span className="text-xs text-gray-400">/ {marksModal?.totalMarks}</span>
                </div>
              </div>
            ))}
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={() => setMarksModal(null)} className="btn-secondary flex-1">Cancel</button>
          <button onClick={saveMarks} className="btn-primary flex-1">Save Marks</button>
        </div>
      </Modal>
    </div>
  );
}
