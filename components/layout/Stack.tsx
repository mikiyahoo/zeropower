import React from 'react';
import clsx from 'clsx';

interface StackProps {
  children: React.ReactNode;
  direction?: 'row' | 'column';
  gap?: 'sm' | 'md' | 'lg' | number;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  className?: string;
}

export const Stack: React.FC<StackProps> = ({
  children,
  direction = 'column',
  gap = 'md',
  align,
  justify,
  className,
}) => {
  const directionClass = direction === 'row' ? 'flex-row' : 'flex-col';
  const gapClass = typeof gap === 'string' ? `gap-${gap}` : '';
  const alignClass = align ? `items-${align}` : '';
  const justifyClass = justify ? `justify-${justify}` : '';

  return (
    <div
      className={clsx(
        'flex',
        directionClass,
        gapClass,
        alignClass,
        justifyClass,
        className
      )}
    >
      {children}
    </div>
  );
};