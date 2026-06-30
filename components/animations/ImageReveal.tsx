'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

type Props = {
  src: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

export function ImageReveal({
  src,
  alt,
  aspect = 'aspect-[4/5]',
  priority = false,
  className = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
}: Props) {
  const reduce = useReducedMotion();
  return (
    <div className={`relative overflow-hidden ${aspect} ${className}`}>
      <motion.div
        initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
        whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.2, ease: [0.7, 0, 0.16, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
