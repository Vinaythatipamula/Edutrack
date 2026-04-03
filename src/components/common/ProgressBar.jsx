import clsx from 'clsx';

export default function ProgressBar({ value, max = 100, color = 'primary', showLabel = true, size = 'md' }) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const colorMap = {
    primary: 'bg-primary-500',
    accent: 'bg-accent-500',
    warning: 'bg-warning-500',
    danger: 'bg-danger-500',
  };

  // Auto color based on percentage
  let autoColor = colorMap[color];
  if (color === 'auto') {
    if (percentage >= 85) autoColor = colorMap.accent;
    else if (percentage >= 70) autoColor = colorMap.warning;
    else autoColor = colorMap.danger;
  }

  const sizeMap = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className="w-full">
      <div className={clsx('w-full bg-gray-100 rounded-full overflow-hidden', sizeMap[size])}>
        <div
          className={clsx('rounded-full transition-all duration-700 ease-out', autoColor, sizeMap[size])}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-400">{percentage.toFixed(0)}%</span>
          {max !== 100 && <span className="text-xs text-gray-400">{value}/{max}</span>}
        </div>
      )}
    </div>
  );
}
