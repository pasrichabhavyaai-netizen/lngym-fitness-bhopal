'use client';

import { motion, useReducedMotion } from 'motion/react';

type Props = {
  label?: string;
  align?: 'left' | 'center';
  className?: string;
};

// Draws a gold hairline into view, optionally with a label.
// Replaces the always-rendered `gold-line` for a quieter, considered entrance.
export function SectionLine({ label, align = 'left', className = '' }: Props) {
  const reduce = useReducedMotion();
  return (
    <div
      className={[
        'flex items-center gap-4',
        align === 'center' ? 'justify-center' : '',
        className,
      ].join(' ')}
    >
      <motion.span
        aria-hidden
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.16, 1] }}
        style={{ transformOrigin: 'left' }}
        className="block h-[1px] w-12 bg-gold"
      />
      {label && (
        <motion.span
          initial={reduce ? false : { opacity: 0, x: -6 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="text-[11px] uppercase tracking-[0.32em] text-gold"
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}
