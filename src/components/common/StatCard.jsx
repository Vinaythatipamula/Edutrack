import clsx from 'clsx';

export default function StatCard({ title, value, subtitle, icon, color = 'primary', trend }) {
  const colorMap = {
    primary: { bg: 'bg-primary-50', text: 'text-primary-600', icon: 'bg-primary-100' },
    accent: { bg: 'bg-accent-50', text: 'text-accent-600', icon: 'bg-accent-100' },
    warning: { bg: 'bg-warning-50', text: 'text-warning-600', icon: 'bg-warning-100' },
    danger: { bg: 'bg-danger-50', text: 'text-danger-600', icon: 'bg-danger-100' },
  };
  const c = colorMap[color] || colorMap.primary;

  return (
    <div className="stat-card group animate-slide-up">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</p>
          <p className={clsx('text-3xl font-bold mt-2 mb-1', c.text)}>{value}</p>
          {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span className={clsx('text-xs font-medium', trend.up ? 'text-accent-600' : 'text-danger-600')}>
                {trend.up ? '↑' : '↓'} {trend.value}
              </span>
              <span className="text-xs text-gray-400">{trend.label}</span>
            </div>
          )}
        </div>
        <div className={clsx('w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110', c.icon)}>
          {icon}
        </div>
      </div>
    </div>
  );
}
