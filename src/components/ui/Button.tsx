import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center font-medium tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer uppercase select-none relative overflow-hidden group',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-[#E7C477] via-[#C99A43] to-[#9B7428] text-[#080808] font-semibold hover:shadow-[0_0_24px_rgba(201,154,67,0.45)] hover:brightness-110 active:scale-[0.98] focus-visible:ring-[#C99A43]',
        outline:
          'border border-[#C99A43] text-[#F8F4EC] hover:bg-[#C99A43]/15 hover:border-[#E7C477] hover:text-[#E7C477] hover:shadow-[0_0_20px_rgba(201,154,67,0.25)] active:scale-[0.98] focus-visible:ring-[#C99A43]',
        goldBorder:
          'border border-[#C99A43]/40 bg-[#17130E]/80 backdrop-blur-sm text-[#F8F4EC] hover:border-[#C99A43] hover:text-[#E7C477] hover:bg-[#17130E] active:scale-[0.98]',
        ghost:
          'text-[#F8F4EC] hover:text-[#C99A43] hover:bg-white/5 active:scale-[0.98]',
        subtle:
          'bg-[#17130E] text-[#F8F4EC] hover:bg-[#17130E]/80 border border-[#C99A43]/20 hover:border-[#C99A43]/50',
      },
      size: {
        sm: 'h-9 px-4 text-[11px] tracking-widest',
        md: 'h-11 px-6 text-xs tracking-widest',
        lg: 'h-13 px-8 text-xs tracking-[0.2em] md:text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
