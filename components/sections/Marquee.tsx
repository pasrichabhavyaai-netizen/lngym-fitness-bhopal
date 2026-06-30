'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';

const WORDS = [
  'LN Gym',
  'Bhopal',
  'Strength',
  'Discipline',
  'Transformation',
  'Saket Nagar',
  'Programmed',
  'Coached',
];

// The marquee subtly reacts to scroll velocity. Quiet at rest, livelier on flick.
export function Marquee() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 60, damping: 30, mass: 0.4 });
  const skew = useTransform(smoothVelocity, [-1500, 0, 1500], [-2.5, 0, 2.5], { clamp: true });
  const loop = [...WORDS, ...WORDS];

  return (
    <section
      ref={ref}
      className="overflow-hidden border-y border-graphite bg-charcoal py-5 sm:py-7"
    >
      <motion.div
        style={reduce ? undefined : { skewX: skew }}
        className="flex animate-marquee whitespace-nowrap will-change-transform"
      >
        {loop.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className="impact mx-6 flex items-center text-xl text-ivory/85 sm:mx-8 sm:text-3xl md:text-4xl"
          >
            {w}
            <span className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-gold sm:mx-8" />
          </span>
        ))}
      </motion.div>
    </section>
  );
}
