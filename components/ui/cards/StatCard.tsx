import React from 'react';
import clsx from 'clsx';

interface StatCardProps {
  number: React.ReactNode;
  label: string;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  number,
  label,
  className,
}) => {
  return (
    <div className={clsx('card stat-card', className)}>
      <div className="number">{number}</div>
      <div className="label">{label}</div>
    </div>
  );
};
