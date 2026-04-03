import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { selectAllAssignments, addAssignment, deleteAssignment } from '../../features/assignments/assignmentsSlice';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import { formatDate, getDaysUntilDue } from '../../utils/formatters';
import { mockClasses } from '../../mock/students';
import clsx from 'clsx';
import { MdAssignment, MdAddTask, MdAssignmentAdd } from 'react-icons/md';

export default function TeacherAssignments() {
  const dispatch = useDispatch();
  const assignments = useSelector(selectAllAssignments);
  const [modalOpen, setModalOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Literature', 'History', 'Computer Science'];

  function onAdd(data) {
    dispatch(addAssignment(data));
    reset();
    setModalOpen(false);
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Assignments</h2>
          <p className="text-sm text-gray-500 mt-0.5">{assignments.filter(a=>a.status==='active').length} active • {assignments.filter(a=>a.status==='overdue').length} overdue</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2 shrink-0" id="add-assignment-btn">
          <MdAddTask className="w-4 h-4" /> Create Assignment
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="card hover:shadow-soft transition-shadow duration-300 animate-slide-up">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-primary-600 mb-1">{assignment.subject}</p>
                <h4 className="font-bold text-gray-900 text-sm leading-tight">{assignment.title}</h4>
              </div>
              <Badge level={assignment.status} />
            </div>

            <p className="text-xs text-gray-500 mb-3 line-clamp-2">{assignment.description}</p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-50">
              <div>
                <p className="text-xs text-gray-400">Due date</p>
                <p className="text-xs font-semibold text-gray-700">{formatDate(assignment.dueDate)}</p>
              </div>
              <div className="text-right">
                <p className={clsx('text-xs font-medium',
                  assignment.status === 'overdue' ? 'text-danger-600' : 'text-warning-600'
                )}>
                  {getDaysUntilDue(assignment.dueDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3">
              <span className="px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-semibold rounded-full">
                Class {assignment.class}
              </span>
              <button
                onClick={() => dispatch(deleteAssignment(assignment.id))}
                className="text-xs text-danger-500 hover:text-danger-700 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {assignments.length === 0 && (
          <div className="col-span-full text-center py-16 text-gray-400">
            <MdAssignment className="w-14 h-14 mx-auto mb-3 text-gray-300" />
            <p className="text-lg font-medium">No assignments yet</p>
            <p className="text-sm">Create your first assignment to get started</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); reset(); }} title="Create Assignment">
        <form onSubmit={handleSubmit(onAdd)} className="space-y-4">
          <div>
            <label className="label">Title *</label>
            <input
              type="text"
              placeholder="Assignment title"
              {...register('title', { required: 'Title is required' })}
              className={clsx('input-field', errors.title && 'border-danger-400')}
            />
            {errors.title && <p className="text-xs text-danger-600 mt-1">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Subject *</label>
              <select {...register('subject', { required: 'Subject required' })} className="input-field">
                <option value="">Select</option>
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Class *</label>
              <select {...register('class', { required: 'Class required' })} className="input-field">
                <option value="">Select</option>
                {mockClasses.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              rows={3}
              placeholder="Describe the assignment..."
              {...register('description')}
              className="input-field resize-none"
            />
          </div>

          <div>
            <label className="label">Due Date *</label>
            <input
              type="date"
              {...register('dueDate', { required: 'Due date is required' })}
              className={clsx('input-field', errors.dueDate && 'border-danger-400')}
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.dueDate && <p className="text-xs text-danger-600 mt-1">{errors.dueDate.message}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => { setModalOpen(false); reset(); }} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">Create Assignment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
