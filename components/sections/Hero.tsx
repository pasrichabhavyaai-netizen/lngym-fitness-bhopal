'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion, useMotionTemplate } from 'motion/react';
import { Star } from '@phosphor-icons/react';
import dynamic from 'next/dynamic';
import site from '@/content/site.json';
import { RevealText } from '@/components/animations/RevealText';
import { GoldButton } from '@/components/ui/GoldButton';
import { MagneticButton } from '@/components/ui/MagneticButton';

const DumbbellScene = dynamic(
  () => import('@/components/3d/DumbbellScene').then((m) => m.DumbbellScene),
  { ssr: false }
);

export function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const sX = useSpring(spotX, { stiffness: 120, damping: 22 });
  const sY = useSpring(spotY, { stiffness: 120, damping: 22 });
  const spotlightBg = useMotionTemplate`radial-gradient(720px circle at ${sX}% ${sY}%, rgba(201,169,97,0.09), transparent 62%)`;

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      spotX.set(x);
      spotY.set(y);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [spotX, spotY, reduce]);

  return (
    <section
      ref={heroRef}
      className="relative isolate min-h-[100dvh] overflow-hidden bg-obsidian"
    >
      {/* Spotlight */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: spotlightBg }}
        />
      )}

      {/* 3D scene layer — persistent across the entire hero viewport */}
      <div className="absolute inset-0 -z-10">
        <DumbbellScene />
      </div>

      {/* Vignette */}
      <div aria-hidden className="vignette absolute inset-0 -z-10" />

      {/* Top-right rating badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-6 top-24 z-10 hidden items-center gap-3 border border-graphite/80 bg-obsidian/60 px-4 py-2.5 backdrop-blur-sm sm:right-10 sm:top-28 md:flex"
      >
        <Star size={14} weight="fill" className="text-gold" />
        <span className="impact text-sm text-ivory tab-nums">{site.rating.value}</span>
        <span className="text-[10px] uppercase tracking-[0.28em] text-ash">
          {site.rating.count} Reviews
        </span>
      </motion.div>

      {/* Content */}
      <div className="container-tight relative z-10 grid min-h-[100dvh] grid-cols-12 items-end pb-20 pt-32 md:pb-28 md:pt-36 lg:pt-40">
        <div className="col-span-12 lg:col-span-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-6 flex items-center gap-4"
          >
            <span className="gold-line" />
            <span className="text-[11px] uppercase tracking-[0.34em] text-gold">
              Saket Nagar · Bhopal
            </span>
          </motion.div>

          <h1 className="display text-display-xl text-ivory">
            <RevealText as="span" trigger="mount" className="block" stagger={0.07}>
              Heavier weeks.
            </RevealText>
            <RevealText
              as="span"
              trigger="mount"
              className="block"
              delay={0.15}
              stagger={0.07}
            >
              Stronger years.
            </RevealText>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-prose-tight text-[15px] leading-relaxed text-ash sm:mt-10 sm:text-lg"
          >
            A training room in Bhopal. Programmed, coached, quiet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
          >
            <MagneticButton strength={0.25}>
              <GoldButton href="/contact" variant="solid">
                Start training
              </GoldButton>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <GoldButton href="/programs" variant="outline" withArrow>
                Programs
              </GoldButton>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip — phone CTA stays on every screen size */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute inset-x-0 bottom-0 z-10 border-t border-graphite/60 bg-obsidian/40 backdrop-blur-sm"
      >
        <div className="container-tight flex items-center justify-between gap-6 py-3.5 text-[10px] uppercase tracking-[0.3em] text-ash sm:py-4">
          <span>Estd. {2026 - site.stats[1].value}</span>
          <span className="hidden lg:inline">Strength · Conditioning · Hyrox · Private</span>
          <a
            href={`tel:${site.contact.phoneE164}`}
            className="text-ivory transition-colors hover:text-gold"
          >
            {site.contact.phoneDisplay}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
