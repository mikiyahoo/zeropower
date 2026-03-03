import React from 'react';
import clsx from 'clsx';

interface TypographyProps {
  variant?: 'body' | 'caption' | 'overline' | 'lead';
  children: React.ReactNode;
  className?: string;
  component?: React.ElementType;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  children,
  className,
  component: Component = 'p',
}) => {
  const variantClasses = {
    body: 'text-body',
    caption: 'text-caption',
    overline: 'text-overline',
    lead: 'text-lead',
  };

  return (
    <Component className={clsx(variantClasses[variant], className)}>
      {children}
    </Component>
  );
};
