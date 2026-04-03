import { useSelector } from 'react-redux';
import { selectAllAssignments } from '../../features/assignments/assignmentsSlice';
import { mockStudentAssignments } from '../../mock/assignments';
import Badge from '../../components/common/Badge';
import { formatDate, getDaysUntilDue } from '../../utils/formatters';
import clsx from 'clsx';
import { MdAssignment } from 'react-icons/md';

export default function StudentAssignments() {
  const assignments = useSelector(selectAllAssignments);

  const enriched = assignments.map((a) => {
    const submission = mockStudentAssignments.find(sa => sa.assignmentId === a.id);
    return { ...a, submissionStatus: submission?.status || 'pending' };
  });

  const pending = enriched.filter(a => a.submissionStatus === 'pending');
  const submitted = enriched.filter(a => a.submissionStatus === 'submitted');

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Assignments</h2>
        <p className="text-sm text-gray-500 mt-0.5">{pending.length} pending • {submitted.length} submitted</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card bg-warning-50 border-warning-100 border-2">
          <p className="text-xs font-semibold text-warning-600 uppercase tracking-wider">Pending</p>
          <p className="text-4xl font-black text-warning-700 mt-1">{pending.length}</p>
        </div>
        <div className="card bg-accent-50 border-accent-100 border-2">
          <p className="text-xs font-semibold text-accent-600 uppercase tracking-wider">Submitted</p>
          <p className="text-4xl font-black text-accent-700 mt-1">{submitted.length}</p>
        </div>
      </div>

      {/* Pending Assignments */}
      {pending.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-warning-500 rounded-full"></span>
            Pending ({pending.length})
          </h3>
          <div className="space-y-3">
            {pending.map((a) => (
              <div key={a.id} className="card hover:shadow-soft transition-shadow border-l-4 border-l-warning-400">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-semibold text-primary-600">{a.subject}</p>
                      <Badge level={a.submissionStatus} />
                    </div>
                    <h4 className="font-bold text-gray-900">{a.title}</h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">{a.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-gray-400">Due</p>
                    <p className="text-sm font-bold text-gray-700">{formatDate(a.dueDate)}</p>
                    <p className={clsx('text-xs font-medium mt-0.5',
                      a.status === 'overdue' ? 'text-danger-600' : 'text-warning-600'
                    )}>
                      {getDaysUntilDue(a.dueDate)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submitted Assignments */}
      {submitted.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-accent-500 rounded-full"></span>
            Submitted ({submitted.length})
          </h3>
          <div className="space-y-3">
            {submitted.map((a) => (
              <div key={a.id} className="card opacity-75 border-l-4 border-l-accent-400">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-semibold text-primary-600">{a.subject}</p>
                      <Badge level={a.submissionStatus} />
                    </div>
                    <h4 className="font-bold text-gray-900">{a.title}</h4>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{formatDate(a.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {enriched.length === 0 && (
        <div className="card text-center py-16 text-gray-400">
          <MdAssignment className="w-14 h-14 mx-auto mb-3 text-gray-300" />
          <p className="text-lg font-medium">No assignments yet</p>
        </div>
      )}
    </div>
  );
}
