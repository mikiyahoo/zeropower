import React from 'react';
import clsx from 'clsx';

interface GradientBackgroundProps {
  children: React.ReactNode;
  /** Custom gradient colors (start, mid, end) – optional */
  colors?: [string, string, string];
  /** Animation speed */
  speed?: 'slow' | 'medium' | 'fast';
  /** Additional CSS classes */
  className?: string;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  colors,
  speed = 'medium',
  className,
}) => {
  // Set CSS custom properties if custom colors are provided
  const style = colors
    ? ({
        '--gradient-start': colors[0],
        '--gradient-mid': colors[1],
        '--gradient-end': colors[2],
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={clsx('gradient-bg', `gradient-speed-${speed}`, className)}
      style={style}
    >
      {children}
    </div>
  );
};