'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';

type Variant = 'solid' | 'outline';
type Size = 'sm' | 'md';
type Props = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  type?: 'button' | 'submit';
};

export function GoldButton({
  href,
  onClick,
  children,
  variant = 'solid',
  size = 'md',
  withArrow = true,
  className = '',
  type = 'button',
}: Props) {
  // Responsive size: mobile gets a tighter button by default.
  const sizing =
    size === 'sm'
      ? 'px-5 py-2.5 text-[11px] tracking-[0.22em]'
      : 'px-5 py-3 text-[11px] tracking-[0.22em] sm:px-7 sm:py-3.5 sm:text-[12px] sm:tracking-[0.24em]';

  const base = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full ${sizing} font-medium uppercase transition-colors duration-500`;

  const skin =
    variant === 'solid'
      ? 'border border-gold bg-gold text-obsidian hover:bg-gold-bright hover:border-gold-bright'
      : 'border border-ivory/30 bg-transparent text-ivory hover:text-obsidian';

  const arrowSize = size === 'sm' ? 12 : 14;

  const content = (
    <>
      <span className="relative z-10 transition-transform duration-500 ease-reveal group-hover:-translate-x-0.5">
        {children}
      </span>
      {withArrow && (
        <ArrowUpRight
          size={arrowSize}
          weight="bold"
          className="relative z-10 transition-transform duration-500 ease-reveal group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
      {variant === 'outline' && (
        <span className="absolute inset-0 -z-0 -translate-x-full bg-ivory transition-transform duration-500 ease-reveal group-hover:translate-x-0" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} ${skin} ${className}`} data-cursor="hover">
        {content}
      </Link>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${skin} ${className}`}
      data-cursor="hover"
    >
      {content}
    </button>
  );
}
