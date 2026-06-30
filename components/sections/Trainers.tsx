'use client';

import { motion } from 'motion/react';
import { InstagramLogo } from '@phosphor-icons/react';
import trainers from '@/content/trainers.json';
import { RevealText } from '@/components/animations/RevealText';
import { SectionLine } from '@/components/animations/SectionLine';
import { MouseParallaxImage } from '@/components/animations/MouseParallaxImage';

export function Trainers() {
  return (
    <section id="trainers" className="bg-charcoal py-20 md:py-32 lg:py-44">
      <div className="container-tight">
        <div className="grid grid-cols-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <SectionLine label="The coaches" />
            <RevealText
              as="h2"
              className="display mt-7 text-display-lg text-ivory text-balance"
              stagger={0.05}
            >
              Trained to coach. Trained to listen.
            </RevealText>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <p className="text-[15px] leading-relaxed text-ash sm:text-base">
              Each coach holds a recognised certification. Each one trains every day they coach.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-4 lg:gap-5">
          {trainers.map((t, i) => (
            <TrainerCard key={t.id} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainerCard({
  t,
  i,
}: {
  t: (typeof import('@/content/trainers.json'))[number];
  i: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div className="relative">
        <MouseParallaxImage
          src={t.image}
          alt={t.name}
          aspect="aspect-[3/4]"
          strength={8}
          grayscale
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent"
        />
        <a
          href={t.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.name} on Instagram`}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center border border-ivory/30 text-ivory opacity-0 transition-all duration-500 group-hover:opacity-100 hover:border-gold hover:text-gold"
        >
          <InstagramLogo size={16} weight="light" />
        </a>
      </div>
      <div className="mt-4 sm:mt-5">
        <h3 className="display text-xl text-ivory sm:text-2xl">{t.name}</h3>
        <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-gold sm:text-[11px] sm:tracking-[0.24em]">
          {t.role}
        </p>
      </div>
    </motion.article>
  );
}
