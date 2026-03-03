import React from 'react';
import clsx from 'clsx';

interface GlowWrapperProps {
  children: React.ReactNode;
  /** Glow color variant */
  color?: 'lime' | 'blue' | 'teal' | 'green';
  /** Glow intensity (affects blur radius) */
  intensity?: 'subtle' | 'medium' | 'strong';
  /** Additional CSS classes */
  className?: string;
}

export const GlowWrapper: React.FC<GlowWrapperProps> = ({
  children,
  color = 'lime',
  intensity = 'medium',
  className,
}) => {
  const colorClass = `glow-${color}`;
  const intensityClass = `glow-${intensity}`;

  return (
    <div className={clsx('glow-wrapper', colorClass, intensityClass, className)}>
      {children}
    </div>
  );
};