import React from 'react';
import clsx from 'clsx';

interface FormWrapperProps extends React.FormHTMLAttributes<HTMLFormElement> {
  title?: string;
  steps?: { label: string; active: boolean }[];
}

export const FormWrapper: React.FC<FormWrapperProps> = ({
  children,
  title,
  steps,
  className,
  ...props
}) => {
  return (
    <form className={clsx('form-wrapper', className)} {...props}>
      {title && <h2>{title}</h2>}
      {steps && (
        <div className="form-progress">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={clsx('form-progress-step', { active: step.active })}
            >
              {step.label}
            </div>
          ))}
        </div>
      )}
      {children}
    </form>
  );
};