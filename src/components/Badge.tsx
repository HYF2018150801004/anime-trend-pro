import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'indigo' | 'hot' | 'rising';
  className?: string;
}

const Badge = ({ children, variant = 'default', className }: BadgeProps) => {
  const variants = {
    default: 'bg-zinc-100 text-zinc-600',
    outline: 'border border-zinc-200 text-zinc-500',
    indigo: 'bg-indigo-50 text-indigo-600 border border-indigo-100',
    hot: 'bg-rose-50 text-rose-600 border border-rose-100',
    rising: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
  };

  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export default Badge;
