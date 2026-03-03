import React from 'react';
import clsx from 'clsx';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;
    return (
      <div className="form-group">
        <div className={clsx('checkbox', { error: !!error })}>
          <input
            type="checkbox"
            ref={ref}
            id={checkboxId}
            className={className}
            {...props}
          />
          <label htmlFor={checkboxId}>{label}</label>
        </div>
        {error && <div className="error-message">{error}</div>}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
