import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', href, external, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-colors duration-200 rounded-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 whitespace-nowrap';

    const variants = {
      primary: 'bg-brand-red text-white hover:bg-brand-red-hover',
      secondary: 'bg-text-near-black text-white hover:bg-text-charcoal',
      outline: 'border border-border-primary bg-transparent text-text-near-black hover:border-text-near-black',
      ghost: 'bg-transparent text-text-near-black hover:bg-surface-light',
    };

    const sizes = {
      sm: 'h-[36px] px-[14px] text-[13px]',
      md: 'h-[44px] px-[18px] text-[15px]',
      lg: 'h-[52px] px-[24px] text-[16px]',
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      // External or mailto / tel links
      const isExternal = external || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('https://wa');
      if (isExternal) {
        return (
          <a
            href={href}
            className={classes}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
          >
            {props.children}
          </a>
        );
      }
      return (
        <Link to={href} className={classes} {...(props as any)}>
          {props.children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {props.children}
      </button>
    );
  }
);

Button.displayName = 'Button';
