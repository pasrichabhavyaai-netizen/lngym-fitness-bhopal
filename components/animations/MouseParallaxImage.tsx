'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';

type Props = {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  strength?: number;
  sizes?: string;
  priority?: boolean;
  grayscale?: boolean;
};

// Image shifts up to ~12px against the cursor inside its frame. Subtle.
export function MouseParallaxImage({
  src,
  alt,
  className = '',
  aspect = 'aspect-[3/4]',
  strength = 12,
  sizes = '(min-width: 1024px) 40vw, 100vw',
  priority = false,
  grayscale = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 110, damping: 22, mass: 0.6 });
  const x = useTransform(sx, [-0.5, 0.5], [strength, -strength]);
  const y = useTransform(sy, [-0.5, 0.5], [strength, -strength]);
  const scale = 1 + strength / 200; // small over-scale so the parallax never reveals edges

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden ${aspect} ${className}`}
    >
      <motion.div style={{ x, y, scale }} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${grayscale ? 'grayscale' : ''}`}
        />
      </motion.div>
    </div>
  );
}
