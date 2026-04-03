import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import {
  selectFilteredStudents,
  selectAllStudents,
  addStudent,
  deleteStudent,
  setSearchQuery,
  setSelectedClass,
} from '../../features/students/studentsSlice';
import { mockClasses } from '../../mock/students';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import { enrichStudentsWithRisk } from '../../utils/riskEngine';
import clsx from 'clsx';
import { MdSearch, MdPersonAddAlt1, MdPersonOff } from 'react-icons/md';

export default function TeacherStudents() {
  const dispatch = useDispatch();
  const students = useSelector(selectFilteredStudents);
  const allStudents = useSelector(selectAllStudents);
  const enriched = enrichStudentsWithRisk(allStudents);

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  function onAddStudent(data) {
    dispatch(addStudent(data));
    reset();
    setModalOpen(false);
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Students</h2>
          <p className="text-sm text-gray-500 mt-0.5">{allStudents.length} total students enrolled</p>
        </div>
        <button id="add-student-btn" onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2 shrink-0">
          <MdPersonAddAlt1 className="w-4 h-4" /> Add Student
        </button>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, roll number, or email..."
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="input-field pl-10"
            id="student-search"
          />
        </div>
        <select
          onChange={(e) => dispatch(setSelectedClass(e.target.value))}
          className="input-field w-full sm:w-44"
          id="class-filter"
        >
          <option value="all">All Classes</option>
          {mockClasses.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-th rounded-tl-2xl">Student</th>
                <th className="table-th">Roll No.</th>
                <th className="table-th">Class</th>
                <th className="table-th">Attendance</th>
                <th className="table-th">Marks</th>
                <th className="table-th">Risk</th>
                <th className="table-th rounded-tr-2xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const enrichedStudent = enriched.find(e => e.id === student.id) || student;
                return (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="table-td">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-primary-100 text-primary-700 font-semibold text-sm flex items-center justify-center flex-shrink-0">
                          {student.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{student.name}</p>
                          <p className="text-xs text-gray-400">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-td">
                      <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded-lg">{student.rollNo}</span>
                    </td>
                    <td className="table-td">
                      <span className="px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-semibold rounded-full">{student.class}</span>
                    </td>
                    <td className="table-td">
                      <span className={clsx('font-semibold text-sm',
                        student.attendance >= 85 ? 'text-accent-600' :
                        student.attendance >= 70 ? 'text-warning-600' : 'text-danger-600'
                      )}>
                        {student.attendance}%
                      </span>
                    </td>
                    <td className="table-td">
                      <span className={clsx('font-semibold text-sm',
                        student.marks >= 70 ? 'text-accent-600' :
                        student.marks >= 50 ? 'text-warning-600' : 'text-danger-600'
                      )}>
                        {student.marks}
                      </span>
                    </td>
                    <td className="table-td">
                      <Badge level={enrichedStudent.riskLevel} />
                    </td>
                    <td className="table-td">
                      <button
                        onClick={() => setDeleteConfirm(student.id)}
                        className="text-xs text-danger-500 hover:text-danger-700 font-medium hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
              {students.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-400">
                    <MdSearch className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                    <p>No students found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); reset(); }} title="Add New Student">
        <form onSubmit={handleSubmit(onAddStudent)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Full Name *</label>
              <input
                type="text"
                placeholder="e.g. Ravi Kumar"
                {...register('name', { required: 'Name is required' })}
                className={clsx('input-field', errors.name && 'border-danger-400')}
              />
              {errors.name && <p className="text-xs text-danger-600 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="label">Roll Number *</label>
              <input
                type="text"
                placeholder="e.g. CS113"
                {...register('rollNo', { required: 'Roll number is required' })}
                className={clsx('input-field', errors.rollNo && 'border-danger-400')}
              />
              {errors.rollNo && <p className="text-xs text-danger-600 mt-1">{errors.rollNo.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Email *</label>
              <input
                type="email"
                placeholder="student@school.edu"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' }
                })}
                className={clsx('input-field', errors.email && 'border-danger-400')}
              />
              {errors.email && <p className="text-xs text-danger-600 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="label">Phone</label>
              <input
                type="tel"
                placeholder="10-digit number"
                {...register('phone')}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="label">Class *</label>
            <select
              {...register('class', { required: 'Class is required' })}
              className={clsx('input-field', errors.class && 'border-danger-400')}
            >
              <option value="">Select class</option>
              {mockClasses.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.class && <p className="text-xs text-danger-600 mt-1">{errors.class.message}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => { setModalOpen(false); reset(); }} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">Add Student</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Remove Student" size="sm">
        <div className="flex flex-col items-center text-center mb-5">
          <MdPersonOff className="w-12 h-12 text-danger-400 mb-3" />
          <p className="text-gray-600">Are you sure you want to remove this student? This action cannot be undone.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">Cancel</button>
          <button onClick={() => { dispatch(deleteStudent(deleteConfirm)); setDeleteConfirm(null); }} className="btn-danger flex-1">
            Remove
          </button>
        </div>
      </Modal>
    </div>
  );
}
