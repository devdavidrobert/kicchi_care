import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'donate' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

interface ButtonAsButton extends BaseProps, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  to?: never;
  href?: never;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  href?: never;
  onClick?: () => void;
  ariaLabel?: string;
}

interface ButtonAsAnchor extends BaseProps {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm',
  secondary: 'border border-brand-700 text-brand-900 bg-transparent hover:bg-brand-50',
  donate: 'bg-sun-500 text-ink-900 font-semibold hover:bg-sun-400 shadow-sm',
  ghost: 'text-ink-700 hover:text-brand-700 hover:bg-brand-50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm min-h-[40px]',
  md: 'px-6 py-2.5 text-sm md:text-base min-h-[44px]',
  lg: 'px-7 py-3.5 text-base min-h-[48px]',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer',
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick} aria-label={props.ariaLabel}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes} target={props.target} rel={props.rel} onClick={props.onClick}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
