import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  ...props
}: SectionHeadingProps) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }[align];

  return (
    <div className={cn('max-w-2xl mb-12', alignClass, className)} {...props}>
      {eyebrow && (
        <span className="block text-xs uppercase tracking-widest text-[#C99A43] mb-2 font-medium">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-[#F8F4EC] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm md:text-base text-[#B9AA91] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
