'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ModernButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  as?: 'button' | 'div';
}

export default function ModernButton({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconPosition = 'right',
  className = '',
  as = 'button',
  ...props
}: ModernButtonProps) {
  const baseClasses = 'font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-tiffany-blue to-tiffany-light text-white hover:shadow-lg hover:shadow-tiffany-blue/25 hover:scale-105 active:scale-98',
    secondary: 'bg-white border-2 border-gray-200 text-gray-700 hover:border-tiffany-blue/50 hover:text-tiffany-blue hover:scale-105 active:scale-98',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-50',
    outline: 'border-2 border-tiffany-blue text-tiffany-blue bg-transparent hover:bg-tiffany-blue hover:text-white hover:scale-105 active:scale-98',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-10 py-5 text-lg',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  // When used inside a Link, render as span to avoid button/link conflicts
  // Don't add any click handlers - let the Link handle navigation
  if (as === 'div') {
    return (
      <span className={`${classes} cursor-pointer block`}>
        {icon && iconPosition === 'left' && <span>{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span>{icon}</span>}
      </span>
    );
  }

  return (
    <button
      className={classes}
      {...props}
    >
      {icon && iconPosition === 'left' && <span>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span>{icon}</span>}
    </button>
  );
}

