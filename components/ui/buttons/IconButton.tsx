import React from 'react';
import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'square' | 'circle';
  size?: 'small' | 'medium';
  icon?: React.ReactNode;
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  variant = 'square',
  size = 'medium',
  icon,
  className,
  ...props
}) => {
  const resolvedIcon = icon ?? <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />;

  if (variant === 'circle') {
    return (
      <button className={clsx('btn-icon-circle', className)} {...props}>
        <span className="circle">{resolvedIcon}</span>
        {children && <span>{children}</span>}
      </button>
    );
  }

  return (
    <button
      className={clsx(
        'btn-icon-square',
        {
          'btn-small': size === 'small',
        },
        className
      )}
      {...props}
    >
      {resolvedIcon}
      {children && <span>{children}</span>}
    </button>
  );
};