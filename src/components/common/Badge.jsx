import clsx from 'clsx';
import {
  MdWarning, MdRadioButtonChecked, MdCheckCircle,
  MdTaskAlt, MdAlarm, MdHourglassTop, MdCheck, MdClose,
} from 'react-icons/md';

const BASE = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold';

const config = {
  High:      { className: 'badge-high',                                                    Icon: MdWarning,           label: 'High Risk' },
  Medium:    { className: 'badge-medium',                                                  Icon: MdRadioButtonChecked, label: 'Medium Risk' },
  Low:       { className: 'badge-low',                                                     Icon: MdCheckCircle,       label: 'Safe' },
  active:    { className: `${BASE} bg-accent-100 text-accent-600`,                         Icon: MdTaskAlt,           label: 'Active' },
  overdue:   { className: `${BASE} bg-danger-100 text-danger-600`,                         Icon: MdAlarm,             label: 'Overdue' },
  submitted: { className: `${BASE} bg-accent-100 text-accent-600`,                         Icon: MdCheckCircle,       label: 'Submitted' },
  pending:   { className: `${BASE} bg-warning-100 text-warning-600`,                       Icon: MdHourglassTop,      label: 'Pending' },
  present:   { className: `${BASE} bg-accent-100 text-accent-600`,                         Icon: MdCheck,             label: 'Present' },
  absent:    { className: `${BASE} bg-danger-100 text-danger-600`,                         Icon: MdClose,             label: 'Absent' },
};

export default function Badge({ level }) {
  const cfg = config[level] || config.pending;
  const { Icon } = cfg;

  return (
    <span className={cfg.className}>
      <Icon className="w-3 h-3 shrink-0" />
      {cfg.label}
    </span>
  );
}
