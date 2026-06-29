import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, VariantProps } from 'class-variance-authority';
import { cn } from '@/src/utils/shadcn';

const disabledClasses = cn('pointer-events-none opacity-60');

const buttonVariants = cva(
  [
    'relative z-[2] inline-flex min-h-[3.5rem] items-center justify-center gap-3 overflow-hidden rounded-[10px] border border-brand-green bg-brand-green px-6 py-2 font-home-mono text-sm font-medium text-[#F4FAF6] transition-all duration-300 ease-in-out md:min-h-[3.75rem] md:px-7 md:py-3',
    'hover:border-brand-green-deep hover:bg-brand-green-deep',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2',
  ],

  // This variant is not configured.
  {
    variants: {
      colorScheme: {
        primary: '',
      },
      shape: {
        default: 'rounded-5',
        circle: 'rounded-full',
      },
    },
    defaultVariants: {
      colorScheme: 'primary',
      shape: 'default',
    },
  }
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, asChild = false, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(
          disabled && disabledClasses,
          buttonVariants({ className })
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
