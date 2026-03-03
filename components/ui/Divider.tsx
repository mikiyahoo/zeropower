import React from 'react';
import clsx from 'clsx';

interface DividerProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  label?: string;
}

export const Divider: React.FC<DividerProps> = ({
  className,
  orientation = 'horizontal',
  label,
}) => {
  if (orientation === 'vertical') {
    return <div className={clsx('divider-vertical', className)} />;
  }

  if (label) {
    return (
      <div className={clsx('divider-with-label', className)}>
        <span className="line" />
        <span className="label">{label}</span>
        <span className="line" />
      </div>
    );
  }

  return <hr className={clsx('divider', className)} />;
};