import ProgressBar from '../common/ProgressBar';
import clsx from 'clsx';
import { MdWarning, MdCheckCircle, MdRadioButtonChecked } from 'react-icons/md';

const riskConfig = {
  High: {
    border: 'border-danger-200',
    bg: 'bg-danger-50',
    headerBg: 'bg-danger-500',
    badge: 'badge-high',
    Icon: MdWarning,
    iconColor: 'text-danger-500',
    glow: 'shadow-danger-100',
    label: 'High Risk',
  },
  Medium: {
    border: 'border-warning-200',
    bg: 'bg-warning-50',
    headerBg: 'bg-warning-500',
    badge: 'badge-medium',
    Icon: MdRadioButtonChecked,
    iconColor: 'text-warning-500',
    glow: 'shadow-warning-100',
    label: 'Medium Risk',
  },
  Low: {
    border: 'border-accent-200',
    bg: 'bg-accent-50',
    headerBg: 'bg-accent-500',
    badge: 'badge-low',
    Icon: MdCheckCircle,
    iconColor: 'text-accent-500',
    glow: 'shadow-accent-100',
    label: 'Safe',
  },
};

export default function InsightCard({ student }) {
  const { riskLevel, name, avatar, class: cls, attendance, marks, pendingAssignments, latestTestScore } = student;
  const config = riskConfig[riskLevel] || riskConfig.Low;
  const { Icon } = config;

  return (
    <div
      className={clsx(
        'relative rounded-2xl border-2 bg-white overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg',
        config.border
      )}
    >
      {/* Top accent bar */}
      <div className={clsx('h-1.5', config.headerBg)} />

      <div className="p-4">
        {/* Header: Avatar + Name + Badge */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={clsx('w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm text-white shadow-sm', config.headerBg)}>
              {avatar}
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm leading-tight">{name}</p>
              <p className="text-xs text-gray-400 mt-0.5">Class {cls}</p>
            </div>
          </div>
          <span className={clsx('inline-flex items-center gap-1', config.badge)}>
            <Icon className={clsx('w-3.5 h-3.5', config.iconColor)} />
            {config.label}
          </span>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="text-center p-2 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-400 mb-0.5">Attendance</p>
            <p className={clsx('text-sm font-bold',
              attendance >= 85 ? 'text-accent-600' :
              attendance >= 70 ? 'text-warning-600' : 'text-danger-600'
            )}>
              {attendance}%
            </p>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-400 mb-0.5">Pending</p>
            <p className={clsx('text-sm font-bold',
              pendingAssignments === 0 ? 'text-accent-600' :
              pendingAssignments <= 2 ? 'text-warning-600' : 'text-danger-600'
            )}>
              {pendingAssignments}
            </p>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-400 mb-0.5">Test Score</p>
            <p className={clsx('text-sm font-bold',
              latestTestScore >= 40 ? 'text-accent-600' :
              latestTestScore >= 25 ? 'text-warning-600' : 'text-danger-600'
            )}>
              {latestTestScore}/50
            </p>
          </div>
        </div>

        {/* Attendance Progress */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-gray-500">Attendance</span>
            <span className="text-xs font-medium text-gray-600">{attendance}%</span>
          </div>
          <ProgressBar value={attendance} color="auto" showLabel={false} size="sm" />
        </div>
      </div>
    </div>
  );
}
