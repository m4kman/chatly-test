import type { FC } from 'react';
import type { CircularProgressProps } from './circular-progress.types';

export const CircularProgress: FC<CircularProgressProps> = ({
  value,
  className,
}) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  const size = 24;
  const strokeWidth = 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedValue / 100) * circumference;

  return (
    <svg
      width="24"
      height="24"
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      className={className}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        opacity={0.2}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        className="origin-center -rotate-90 transition-all duration-300"
      />
    </svg>
  );
};
