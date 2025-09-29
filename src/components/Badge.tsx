import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'sm' 
}) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full',
        size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm',
        {
          'bg-primary-500/20 text-primary-400 border border-primary-500/30': variant === 'primary',
          'bg-slate-700 text-slate-300': variant === 'secondary',
          'bg-green-500/20 text-green-400 border border-green-500/30': variant === 'success',
          'bg-orange-500/20 text-orange-400 border border-orange-500/30': variant === 'warning',
          'bg-red-500/20 text-red-400 border border-red-500/30': variant === 'danger',
          'border border-slate-600 text-slate-400': variant === 'outline',
        }
      )}
    >
      {children}
    </span>
  );
};
