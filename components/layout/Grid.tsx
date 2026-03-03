import React from 'react';
import clsx from 'clsx';

interface GridProps {
  children: React.ReactNode;
  className?: string;
  cols?: number | { default?: number; md?: number; lg?: number };
  gap?: 'sm' | 'md' | 'lg' | number;
}

export const Grid: React.FC<GridProps> = ({
  children,
  className,
  cols,
  gap = 'md',
}) => {
  const gapClass = typeof gap === 'string' ? `gap-${gap}` : '';
  const colsClass = cols ? `grid-cols-${cols}` : '';

  return (
    <div
      className={clsx(
        'grid',
        gapClass,
        colsClass,
        className
      )}
    >
      {children}
    </div>
  );
};