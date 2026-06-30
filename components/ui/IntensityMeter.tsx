'use client';

import { motion, useReducedMotion } from 'motion/react';

type Props = {
  value: number;
  label?: string;
};

export function IntensityMeter({ value, label = 'Intensity' }: Props) {
  const reduce = useReducedMotion();
  const max = 5;
  return (
    <div className="flex items-center gap-4">
      <span className="text-[10px] uppercase tracking-[0.3em] text-ash">{label}</span>
      <div className="flex gap-1.5">
        {Array.from({ length: max }).map((_, i) => {
          const active = i < value;
          return (
            <motion.span
              key={i}
              aria-hidden
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={[
                'block h-[2px] w-8 origin-left',
                active ? 'bg-gold' : 'bg-graphite',
              ].join(' ')}
            />
          );
        })}
      </div>
      <span className="impact text-xs text-gold">
        {value}/{max}
      </span>
    </div>
  );
}
