'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { Parallax } from '@/components/animations/Parallax';
import { RevealText } from '@/components/animations/RevealText';
import { SectionLine } from '@/components/animations/SectionLine';
import { GoldButton } from '@/components/ui/GoldButton';
import { MagneticButton } from '@/components/ui/MagneticButton';
import site from '@/content/site.json';

export function CTABanner() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const sx = useSpring(x, { stiffness: 80, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 80, damping: 24, mass: 0.6 });
  const glow = useMotionTemplate`radial-gradient(520px circle at ${sx}% ${sy}%, rgba(201,169,97,0.10), transparent 65%)`;

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set(((e.clientX - rect.left) / rect.width) * 100);
      y.set(((e.clientY - rect.top) / rect.height) * 100);
    };
    const node = ref.current;
    node?.addEventListener('mousemove', onMove);
    return () => node?.removeEventListener('mousemove', onMove);
  }, [x, y, reduce]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-obsidian">
      <Parallax speed={0.15} className="absolute inset-0 -z-10">
        <div className="relative h-[120%] w-full">
          <Image
            src={site.imagery.ctaBanner}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-25 grayscale sm:opacity-30"
          />
        </div>
      </Parallax>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian via-obsidian/70 to-obsidian"
      />
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 -z-10"
        />
      )}

      <div className="container-tight relative grid min-h-[55vh] grid-cols-12 items-center py-20 md:min-h-[60vh] md:py-32 lg:py-44">
        <div className="col-span-12 lg:col-span-9">
          <SectionLine label="Your turn" />

          <RevealText
            as="h2"
            className="display mt-7 text-display-xl text-ivory text-balance"
            stagger={0.05}
          >
            Your transformation
          </RevealText>
          <RevealText
            as="p"
            className="display-italic mt-2 text-display-xl text-gold text-balance"
            stagger={0.05}
            delay={0.15}
          >
            begins here.
          </RevealText>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="mt-10 flex flex-col items-start gap-5 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <MagneticButton strength={0.25}>
              <GoldButton href="/contact" variant="solid">
                Book a free trial
              </GoldButton>
            </MagneticButton>
            <a
              href={`tel:${site.contact.phoneE164}`}
              className="display-italic text-lg text-ivory transition-colors hover:text-gold sm:text-2xl"
            >
              or call {site.contact.phoneDisplay}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
