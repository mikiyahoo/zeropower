import React from 'react';
import clsx from 'clsx';

interface GhostButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}

export const GhostButton: React.FC<GhostButtonProps> = ({
  children,
  size = 'medium',
  fullWidth = false,
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'btn btn-outline',
        {
          'btn-small': size === 'small',
          'btn-large': size === 'large',
          'btn-block': fullWidth,
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};