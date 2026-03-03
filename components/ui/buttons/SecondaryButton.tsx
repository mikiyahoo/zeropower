import React from 'react';
import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';

interface SecondaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'small' | 'medium' | 'large';
  arrow?: boolean;
  fullWidth?: boolean;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  children,
  size = 'medium',
  arrow = false,
  fullWidth = false,
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'btn btn-secondary',
        {
          'btn-small': size === 'small',
          'btn-large': size === 'large',
          'btn-arrow': arrow,
          'btn-block': fullWidth,
        },
        className
      )}
      {...props}
    >
      {children}
      {arrow && <ArrowUpRight className="btn-arrow-icon" size={18} strokeWidth={2} aria-hidden="true" />}
    </button>
  );
};
