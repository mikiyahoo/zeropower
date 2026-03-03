import React from 'react';
import clsx from 'clsx';

interface ServiceCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  className,
}) => {
  return (
    <div className={clsx('card service-card', className)}>
      {icon && <div className="icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};