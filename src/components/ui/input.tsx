import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, ...props }, ref) => {
    const id = React.useId();
    const hasValue = props.value != null && props.value !== '';

    return (
      <div className="relative">
        <input
          id={id}
          type={type}
          ref={ref}
          className={cn(
            'peer h-14 w-full rounded-md border bg-transparent px-4 pb-2 pt-4 text-base ring-offset-background transition-all duration-300 placeholder-shown:pt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            'placeholder:text-transparent', // Hide placeholder by default
            error
              ? 'border-destructive focus-visible:border-destructive'
              : 'border-input focus-visible:border-primary',
            className
          )}
          placeholder={label} // Use label as placeholder for accessibility
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transform text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:text-xs',
            hasValue && 'top-3 -translate-y-0 text-xs',
            error ? 'text-destructive' : 'peer-focus:text-primary'
          )}
        >
          {label}
        </label>
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
