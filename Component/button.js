'use client';

import React from 'react';

const VARIANTS = {
  primary: 'bg-blue-700 hover:bg-blue-600 text-white shadow-sm',
  danger: 'bg-red-600 hover:bg-red-500 text-white shadow-sm',
  outline: 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-50',
  secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-700'
};

const SIZES = {
  sm: 'px-2.5 py-1.5 text-xs',
  md: 'px-3.5 py-2 text-xs font-semibold',
  lg: 'px-5 py-2.5 text-sm font-bold'
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  icon = null,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
