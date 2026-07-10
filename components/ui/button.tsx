import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'ghost';
}

const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  default:
    'bg-slate-950 text-white hover:bg-slate-800 focus-visible:ring-slate-500',
  secondary:
    'bg-white text-slate-950 border border-slate-200 shadow-sm hover:bg-slate-50 focus-visible:ring-slate-500',
  ghost:
    'bg-transparent text-slate-950 hover:bg-slate-100 focus-visible:ring-slate-500',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
          variantStyles[variant],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
