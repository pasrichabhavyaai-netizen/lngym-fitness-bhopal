'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import type { ReactNode } from 'react';

type Props = {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  trigger?: 'mount' | 'view';
  once?: boolean;
};

export function RevealText({
  children,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.06,
  duration = 0.85,
  trigger = 'view',
  once = true,
}: Props) {
  const reduce = useReducedMotion();
  const words = children.split(' ');

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay },
    },
  };
  const child: Variants = {
    hidden: { y: '110%' },
    visible: {
      y: '0%',
      transition: { duration: reduce ? 0 : duration, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const Wrapper = motion[as] as any;
  const animateProp =
    trigger === 'mount'
      ? { animate: 'visible' }
      : { whileInView: 'visible', viewport: { once, amount: 0.4 } };

  return (
    <Wrapper className={className} initial="hidden" variants={container} {...animateProp}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="relative inline-block overflow-hidden align-baseline pb-[0.15em]">
          <motion.span variants={child} className="inline-block will-change-transform">
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Wrapper>
  );
}

export function RevealLines({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
